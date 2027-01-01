import hashlib
import json
import os
import re
import time
import urllib.error
import urllib.request
import secrets
from collections import defaultdict
from contextlib import asynccontextmanager, contextmanager
from datetime import date, datetime, timedelta, timezone
from functools import lru_cache
from typing import Annotated, Literal

import jwt
import oracledb
from dotenv import load_dotenv
from fastapi import BackgroundTasks, Depends, FastAPI, File, Form, Header, HTTPException, Response, UploadFile
from google.auth.exceptions import GoogleAuthError
from google.auth.transport import requests as google_requests
from google.oauth2 import id_token as google_id_token
from pwdlib import PasswordHash
from pwdlib.exceptions import UnknownHashError
from pydantic import BaseModel, Field, field_validator
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.gzip import GZipMiddleware

load_dotenv()

# Quran text is static: let browsers and proxies keep it for a day
STATIC_CACHE = "public, max-age=86400"


@asynccontextmanager
async def lifespan(_app):
    # Warm the /api/all cache at startup so the first visitor after a
    # cold start (e.g. Render waking up) doesn't also pay for the queries.
    try:
        load_all_quran()
    except oracledb.Error as e:
        print(f"Quran cache warm-up failed: {e}")
    yield


app = FastAPI(lifespan=lifespan)

# Compress JSON responses (/api/all is ~1.4 MB raw, ~4x smaller gzipped)
app.add_middleware(GZipMiddleware, minimum_size=1000)

# Allow your React app's origin (Vite defaults to 5173, Create React App to 3000)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000", "https://mudabbir.onrender.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Database connection (see backend/.env.example):
# - WALLET_DIR empty/unset -> local Oracle 26ai Free, plain host:port/service DSN
#   (default localhost:1521/FREEPDB1)
# - WALLET_DIR set         -> Oracle Autonomous Database (cloud) through the wallet;
#   DB_DSN is then a TNS alias from the wallet's tnsnames.ora
WALLET_DIR = (os.getenv("WALLET_DIR") or "").strip()

pool_params = {
    "user": os.getenv("DB_USER", "mudabbir"),
    "password": os.getenv("DB_PASSWORD"),
    "dsn": os.getenv("DB_DSN") or "localhost:1521/FREEPDB1",
    "min": 1,
    "max": 4,
    "increment": 1,
    # Check idle connections before handing them out; Oracle Cloud drops
    # idle sessions, and this replaces them instead of failing the request.
    "ping_interval": 60,
}
if WALLET_DIR:
    pool_params.update(
        config_dir=WALLET_DIR,
        wallet_location=WALLET_DIR,
        wallet_password=os.getenv("WALLET_PASSWORD"),
    )

pool = oracledb.create_pool(**pool_params)


# --- EMAIL ---
# One helper for every email the app sends (auth today, MCC/khutbaat later):
# call send_email(to, subject, text[, html]). It uses Brevo's HTTPS API, which
# also works on Render (its free plan can block mail-server ports). Without
# BREVO_API_KEY nothing is sent and callers print codes/links to the console.
# To change provider later, change only this section.
BREVO_URL = "https://api.brevo.com/v3/smtp/email"


def email_configured() -> bool:
    return bool((os.getenv("BREVO_API_KEY") or "").strip() and (os.getenv("EMAIL_FROM") or "").strip())


def send_email(to: str, subject: str, text: str, html: str | None = None) -> bool:
    """Send an email through Brevo. Never raises: returns False (and logs
    why) on failure. Call it from BackgroundTasks so requests stay fast."""
    if not email_configured():
        print(f"[email] BREVO_API_KEY / EMAIL_FROM not set, not sent to {to}: {subject}")
        return False
    payload = {
        "sender": {
            "email": os.getenv("EMAIL_FROM").strip(),
            "name": (os.getenv("EMAIL_FROM_NAME") or "Mudabbir").strip(),
        },
        "to": [{"email": to}],
        "subject": subject,
        "textContent": text,
    }
    if html:
        payload["htmlContent"] = html
    request = urllib.request.Request(
        BREVO_URL,
        data=json.dumps(payload).encode(),
        headers={
            "api-key": os.getenv("BREVO_API_KEY").strip(),
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(request, timeout=15):
            pass
    except urllib.error.HTTPError as e:  # Brevo explains the problem in the body
        print(f"[email] Brevo refused the email to {to} ({e.code}): {e.read().decode(errors='replace')[:300]}")
        return False
    except OSError as e:  # network problem or timeout
        print(f"[email] Could not reach Brevo for {to}: {e}")
        return False
    print(f"[email] Sent via Brevo to {to}: {subject.split(':')[0]}")
    return True


# --- QURAN ROUTES ---
# The reader itself reads static copies of /api/all and the translations from
# frontend/public/quran/ (generated by export_quran_static.py), so it never
# waits for this server to wake up. These routes stay for other clients.

@app.get("/api/health")
def health():
    # No DB access: cheap target for an uptime pinger
    return {"ok": True}


@lru_cache(maxsize=1)
def load_all_quran():
    """All surahs, all Arabic ayat grouped by surah, and the bismillah."""
    with pool.acquire() as connection, connection.cursor() as cursor:
        # Fetch up to 7,000 rows in a single network round-trip from Oracle Cloud
        cursor.arraysize = 7000

        # 1. Get all Surah names. New columns are appended so positions 0-2
        #    ([number, arabicName, englishName]) never move.
        cursor.execute(
            "SELECT surahNumber, surahName, surahNameEng, "
            "revelationPeriod, totalAyaat, totalRukuhaat "
            "FROM sur ORDER BY surahNumber"
        )
        surahs = [list(row) for row in cursor.fetchall()]

        # 2. Get all Ayats in one query
        cursor.execute(
            "SELECT surahNumber, ayatNumber, arabicText FROM ayaat "
            "WHERE ayatId <> 1001 ORDER BY surahNumber, ayatNumber"
        )
        grouped_ayats = defaultdict(list)
        for surah_id, ayat_number, arabic_text in cursor.fetchall():
            grouped_ayats[surah_id].append([ayat_number, arabic_text])

        cursor.execute("SELECT arabicText FROM ayaat WHERE ayatId = 1001")
        bismillah = cursor.fetchone()[0]

    return {
        "surahs": surahs,
        "ayats": dict(grouped_ayats),
        "bismillah": bismillah,
    }


def load_surah_translations(surahNo: int):
    """Urdu and English translation of every ayah of one surah."""
    with pool.acquire() as connection, connection.cursor() as cursor:
        cursor.execute(
            "select ayatNumber, translation, translationEng from ayaat "
            "where surahNumber = :id and ayatId <> 1001 order by ayatNumber",
            id=surahNo,
        )
        rows = cursor.fetchall()
    return {"translations": {n: {"ur": ur, "en": en} for n, ur, en in rows}}


@app.get("/api/sur")
def fetch_sur_data(response: Response):
    try:
        surahs = load_all_quran()["surahs"]
        response.headers["Cache-Control"] = STATIC_CACHE
        return {"surah_name": [row[:3] for row in surahs]}
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/sur/{surahNo}")
def fetch_surah_content(surahNo: int, response: Response):
    if not (1 <= surahNo <= 114):
        raise HTTPException(status_code=404, detail="Invalid Surah number. Must be between 1 and 114.")
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "select arabicText from ayaat where surahNumber = :id order by ayatNumber",
                id=surahNo,
            )
            ayats = cursor.fetchall()
        response.headers["Cache-Control"] = STATIC_CACHE
        return {"arabic_text": ayats}
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/all")
def fetch_all_quran(response: Response):
    try:
        data = load_all_quran()
        response.headers["Cache-Control"] = STATIC_CACHE
        return data
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/api/sur/{surahNo}/translations")
def fetch_surah_translations(surahNo: int, response: Response):
    if not (1 <= surahNo <= 114):
        raise HTTPException(status_code=404, detail="Invalid Surah number. Must be between 1 and 114.")
    try:
        data = load_surah_translations(surahNo)
        response.headers["Cache-Control"] = STATIC_CACHE
        return data
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- AUTH ROUTES ---
# Signup, login, Google sign-in and email verification (issues #7, #8).
# Use the USERS table; keep every auth route in this section.
# Passwords and verification codes are stored as argon2 hashes only and are
# never logged. Tokens are HS256 JWTs signed with JWT_SECRET (7 days, sub = userId).

password_hash = PasswordHash.recommended()  # argon2id
# Verified against when the email is unknown, so both failures take as long.
DUMMY_HASH = password_hash.hash(secrets.token_urlsafe(16))

TOKEN_DAYS = 7
CODE_MINUTES = 15
EMAIL_RE = re.compile(r"^[^\s@]+@[^\s@]+\.[^\s@]+$")  # same rule as the frontend
INVALID_LOGIN = "Invalid email or password"

# Columns sent to the frontend as `user`, in this order.
USER_COLUMNS = "userId, userName, email, role, prefferedLanguage, accountStatus"


def check_email(v: str) -> str:
    v = v.strip().lower()
    if not EMAIL_RE.match(v) or len(v) > 150:
        raise ValueError("Please enter a valid email address.")
    return v


class SignupIn(BaseModel):
    userName: str
    email: str
    password: str
    prefferedLanguage: Literal["URDU", "ENGLISH"] = "URDU"
    role: Literal["LEARNER", "SCHOLAR"] = "LEARNER"  # ADMIN is never accepted

    @field_validator("userName")
    @classmethod
    def _name(cls, v: str) -> str:
        v = v.strip()
        if not v or len(v) > 100:
            raise ValueError("Please enter your full name (up to 100 characters).")
        return v

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        return check_email(v)

    @field_validator("password")
    @classmethod
    def _password(cls, v: str) -> str:
        if len(v) < 8 or not re.search(r"[A-Za-z]", v) or not re.search(r"\d", v):
            raise ValueError("Use at least 8 characters with a letter and a number.")
        return v


class LoginIn(BaseModel):
    email: str
    password: str

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        return v.strip().lower()


class GoogleIn(BaseModel):
    credential: str
    role: Literal["LEARNER", "SCHOLAR"] = "LEARNER"  # used only for a new account


def user_body(row) -> dict:
    user_id, user_name, email, role, language, status = row[:6]
    return {"userId": user_id, "userName": user_name, "email": email, "role": role,
            "prefferedLanguage": language, "accountStatus": status}


def jwt_secret() -> str:
    secret = os.getenv("JWT_SECRET")
    if not secret:
        raise HTTPException(status_code=500, detail="JWT_SECRET is not set on the server.")
    return secret


def make_token(user_id: int) -> str:
    now = datetime.now(timezone.utc)
    claims = {"sub": str(user_id), "iat": now, "exp": now + timedelta(days=TOKEN_DAYS)}
    return jwt.encode(claims, jwt_secret(), algorithm="HS256")


def login_body(row) -> dict:
    user = user_body(row)
    return {"token": make_token(user["userId"]), "user": user}


def limited_scholar(role: str, status: str) -> bool:
    """A scholar who isn't approved yet may log in, but only for the application."""
    return role == "SCHOLAR" and status in ("PENDING", "REJECTED")


def email_pending(cursor, user_id: int) -> bool:
    """True while the sign-up code has not been entered."""
    cursor.execute("SELECT COUNT(*) FROM email_verification WHERE userId = :userId", userId=user_id)
    return cursor.fetchone()[0] > 0


def check_login(cursor, row):
    """403 unless this USER_COLUMNS row may log in."""
    user_id, role, status = row[0], row[3], row[5]
    if limited_scholar(role, status) and not email_pending(cursor, user_id):
        return
    check_status(status)


def check_status(status: str):
    """Why an account that isn't ACTIVE can't log in."""
    if status == "PENDING":
        raise HTTPException(status_code=403, detail="EMAIL_NOT_VERIFIED")
    if status == "BLOCKED":
        raise HTTPException(status_code=403, detail="This account has been blocked. Please contact support.")
    if status == "REJECTED":
        raise HTTPException(status_code=403, detail="This account was not approved. Please contact support.")


def issue_code(cursor, user_id: int) -> str:
    """Create or replace the user's 6-digit code (one row per user)."""
    code = f"{secrets.randbelow(1_000_000):06d}"
    cursor.execute(
        "MERGE INTO email_verification v "
        "USING (SELECT :userId AS userId FROM dual) s ON (v.userId = s.userId) "
        "WHEN MATCHED THEN UPDATE SET v.codeHash = :codeHash, "
        f"  v.expiresAt = SYSTIMESTAMP + INTERVAL '{CODE_MINUTES}' MINUTE, "
        "  v.attempts = 0, v.lastSentAt = SYSTIMESTAMP "
        "WHEN NOT MATCHED THEN INSERT (userId, codeHash, expiresAt, attempts, lastSentAt) "
        f"  VALUES (s.userId, :codeHash, SYSTIMESTAMP + INTERVAL '{CODE_MINUTES}' MINUTE, 0, SYSTIMESTAMP)",
        userId=user_id,
        codeHash=password_hash.hash(code),
    )
    return code


def send_code(email: str, user_name: str, code: str):
    """Email the verification code; without email set up, print it to the console (local dev)."""
    if not email_configured():
        print(f"[auth] Email not set up, verification code for {email}: {code}")
        return
    sent = send_email(
        email,
        f"Your Mudabbir verification code: {code}",
        f"Assalamu alaikum {user_name},\n\n"
        f"Your Mudabbir verification code is {code}.\n"
        f"It expires in {CODE_MINUTES} minutes.\n\n"
        "If you did not sign up, you can ignore this email.",
    )
    if not sent:  # keep local testing possible when email fails
        print(f"[auth] Email failed, verification code for {email}: {code}")


def verify_password(password: str, hashed: str | None) -> bool:
    try:
        return password_hash.verify(password, hashed or DUMMY_HASH)
    except UnknownHashError:
        return False


@app.post("/api/auth/signup", status_code=201)
def auth_signup(body: SignupIn, background: BackgroundTasks):
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            new_id = cursor.var(int)
            cursor.execute(
                "INSERT INTO users (userName, email, password, prefferedLanguage, role, accountStatus, authProvider) "
                "VALUES (:userName, :email, :password, :lang, :userRole, 'PENDING', 'LOCAL') "
                "RETURNING userId INTO :newId",
                userName=body.userName,
                email=body.email,
                password=password_hash.hash(body.password),
                lang=body.prefferedLanguage,
                userRole=body.role,
                newId=new_id,
            )
            user_id = new_id.getvalue()[0]
            code = issue_code(cursor, user_id)
            connection.commit()
    except oracledb.IntegrityError as e:
        if e.args[0].code == 1:  # ORA-00001: unique constraint (email)
            raise HTTPException(status_code=409, detail="An account with this email already exists. Please log in.")
        raise HTTPException(status_code=500, detail="Could not create the account.")
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not create the account.")

    background.add_task(send_code, body.email, body.userName, code)
    return {"email": body.email, "accountStatus": "PENDING"}


@app.post("/api/auth/login")
def auth_login(body: LoginIn):
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                f"SELECT {USER_COLUMNS}, password FROM users WHERE email = :email",
                email=body.email,
            )
            row = cursor.fetchone()
            # Same answer (and about the same time) for an unknown email and a wrong password.
            password_ok = verify_password(body.password, row[6] if row else None)
            if not row or not password_ok:
                raise HTTPException(status_code=401, detail=INVALID_LOGIN)
            check_login(cursor, row)
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not log in. Please try again.")
    return login_body(row)


@app.post("/api/auth/google")
def auth_google(body: GoogleIn):
    client_id = os.getenv("GOOGLE_CLIENT_ID")
    if not client_id:
        raise HTTPException(status_code=503, detail="Google sign-in isn't configured on the server.")
    try:
        # A few seconds of leeway: a PC clock slightly behind Google's otherwise
        # rejects fresh tokens as "used too early".
        claims = google_id_token.verify_oauth2_token(
            body.credential, google_requests.Request(), audience=client_id, clock_skew_in_seconds=10
        )
    except ValueError as e:  # bad, expired or wrong-audience token (incl. MalformedError)
        print(f"[auth] Google ID token rejected: {e}")
        raise HTTPException(status_code=401, detail="Google sign-in failed. Please try again.")
    except GoogleAuthError as e:  # e.g. couldn't download Google's certificates
        print(f"[auth] Could not reach Google to verify the sign-in: {e}")
        raise HTTPException(status_code=503, detail="Couldn't reach Google. Please try again.")
    if not claims.get("email_verified") or not claims.get("email"):
        raise HTTPException(status_code=401, detail="Your Google account's email is not verified.")

    sub = claims["sub"]
    email = claims["email"].strip().lower()
    select = f"SELECT {USER_COLUMNS} FROM users WHERE "
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(select + "googleSub = :sub", sub=sub)
            row = cursor.fetchone()
            if not row:
                cursor.execute(select + "email = :email", email=email)
                row = cursor.fetchone()
                if row:
                    # Link Google to the existing account. Google has verified the
                    # email, so no code is needed. Only a learner becomes ACTIVE;
                    # a scholar still waits for an admin.
                    # If the code was never entered, someone else may have made this
                    # account with this email, so their password must stop working.
                    if email_pending(cursor, row[0]):
                        cursor.execute(
                            "UPDATE users SET password = :password, authProvider = 'GOOGLE', googleSub = :sub "
                            "WHERE userId = :userId",
                            password=password_hash.hash(secrets.token_urlsafe(32)),
                            sub=sub,
                            userId=row[0],
                        )
                    cursor.execute(
                        "UPDATE users SET googleSub = :sub, accountStatus = CASE "
                        "WHEN accountStatus = 'PENDING' AND role = 'LEARNER' THEN 'ACTIVE' ELSE accountStatus END "
                        "WHERE userId = :userId",
                        sub=sub,
                        userId=row[0],
                    )
                    cursor.execute("DELETE FROM email_verification WHERE userId = :userId", userId=row[0])
                    cursor.execute(select + "userId = :userId", userId=row[0])
                    row = cursor.fetchone()
                else:
                    name = (claims.get("name") or email.split("@")[0]).strip()[:100]
                    status = "PENDING" if body.role == "SCHOLAR" else "ACTIVE"
                    new_id = cursor.var(int)
                    cursor.execute(
                        "INSERT INTO users (userName, email, password, photoURL, role, accountStatus, authProvider, googleSub) "
                        "VALUES (:userName, :email, :password, :photo, :userRole, :status, 'GOOGLE', :sub) "
                        "RETURNING userId INTO :newId",
                        userName=name,
                        email=email,
                        password=password_hash.hash(secrets.token_urlsafe(32)),
                        photo=(claims.get("picture") or "")[:500] or None,
                        sub=sub,
                        userRole=body.role,
                        status=status,
                        newId=new_id,
                    )
                    row = (new_id.getvalue()[0], name, email, body.role, "URDU", status)
            connection.commit()
            check_login(cursor, row)
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Google sign-in failed. Please try again.")
    return login_body(row)


def current_user_id(authorization: str | None) -> int:
    """userId from an `Authorization: Bearer <login token>` header, or 401."""
    unauthorized = HTTPException(
        status_code=401, detail="Not logged in", headers={"WWW-Authenticate": "Bearer"}
    )
    scheme, _, token = (authorization or "").partition(" ")
    if scheme.lower() != "bearer" or not token:
        raise unauthorized
    try:
        claims = jwt.decode(token, jwt_secret(), algorithms=["HS256"], options={"require": ["exp", "sub"]})
        if claims.get("purpose"):  # a password-reset token is not a login
            raise unauthorized
        return int(claims["sub"])
    except (jwt.InvalidTokenError, ValueError):
        raise unauthorized


@app.get("/api/auth/me")
def auth_me(authorization: str | None = Header(default=None)):
    user_id = current_user_id(authorization)
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                f"SELECT {USER_COLUMNS} FROM users WHERE userId = :userId",
                userId=user_id,
            )
            row = cursor.fetchone()
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not load the account.")
    if not row or not (row[5] == "ACTIVE" or limited_scholar(row[3], row[5])):
        raise HTTPException(status_code=401, detail="Not logged in", headers={"WWW-Authenticate": "Bearer"})
    return user_body(row)


# Email verification (issue #8). The code itself is made by issue_code() above.
MAX_CODE_TRIES = 5
RESEND_SECONDS = 60
# The DB server's local time as a plain TIMESTAMP, the same clock that
# SYSTIMESTAMP wrote into expiresAt / lastSentAt (independent of session time zone).
DB_NOW = "CAST(SYSTIMESTAMP AS TIMESTAMP)"
NO_PENDING_CODE = "There is no code waiting for this email. Request a new code or log in."


class VerifyEmailIn(BaseModel):
    email: str
    code: str

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        return v.strip().lower()

    @field_validator("code")
    @classmethod
    def _code(cls, v: str) -> str:
        v = v.strip()
        if not re.fullmatch(r"\d{6}", v):
            raise ValueError("The code is 6 digits.")
        return v


class ResendCodeIn(BaseModel):
    email: str

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        return v.strip().lower()


@app.post("/api/auth/verify-email")
def auth_verify_email(body: VerifyEmailIn):
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            # Lock the code row so two quick guesses can't both use the same try.
            cursor.execute(
                f"SELECT u.userId, u.userName, u.email, u.role, u.prefferedLanguage, u.accountStatus, "
                f"v.codeHash, v.attempts, CASE WHEN v.expiresAt < {DB_NOW} THEN 1 ELSE 0 END "
                "FROM users u JOIN email_verification v ON v.userId = u.userId "
                "WHERE u.email = :email FOR UPDATE OF v.attempts",
                email=body.email,
            )
            row = cursor.fetchone()
            # Unknown email, or nothing pending (already verified): same answer.
            if not row:
                raise HTTPException(status_code=400, detail=NO_PENDING_CODE)
            user_id, code_hash, attempts, expired = row[0], row[6], row[7], row[8]

            if attempts >= MAX_CODE_TRIES:
                raise HTTPException(status_code=429, detail="Too many wrong tries. Please request a new code.")
            if expired:
                raise HTTPException(status_code=410, detail="This code has expired. Please request a new code.")

            if not verify_password(body.code, code_hash):  # argon2 verify: constant time
                cursor.execute(
                    "UPDATE email_verification SET attempts = attempts + 1 WHERE userId = :userId",
                    userId=user_id,
                )
                connection.commit()
                left = MAX_CODE_TRIES - attempts - 1
                if left <= 0:
                    raise HTTPException(status_code=429, detail="Too many wrong tries. Please request a new code.")
                tries = "try" if left == 1 else "tries"
                raise HTTPException(status_code=400, detail=f"That code isn't right. {left} {tries} left.")

            # Correct: activate PENDING learners (scholars still wait for an
            # admin) and remove the code, in one transaction.
            cursor.execute(
                "UPDATE users SET accountStatus = 'ACTIVE' "
                "WHERE userId = :userId AND accountStatus = 'PENDING' AND role = 'LEARNER'",
                userId=user_id,
            )
            cursor.execute("DELETE FROM email_verification WHERE userId = :userId", userId=user_id)
            connection.commit()
            cursor.execute(
                f"SELECT {USER_COLUMNS} FROM users WHERE userId = :userId",
                userId=user_id,
            )
            user = cursor.fetchone()
            check_login(cursor, user)
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not verify the code. Please try again.")
    return login_body(user)


@app.post("/api/auth/resend-code")
def auth_resend_code(body: ResendCodeIn, background: BackgroundTasks):
    # Always 200 for unknown or already-verified emails, so this can't be
    # used to find out who has an account.
    sent = {"detail": "If this email is waiting for verification, a new code is on its way."}
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                f"SELECT u.userId, u.userName, v.lastSentAt, {DB_NOW} "
                "FROM users u JOIN email_verification v ON v.userId = u.userId "
                "WHERE u.email = :email AND u.accountStatus = 'PENDING' "
                "FOR UPDATE OF u.accountStatus",
                email=body.email,
            )
            row = cursor.fetchone()
            if not row:
                return sent
            user_id, user_name, last_sent, now = row
            if last_sent is not None:
                wait = RESEND_SECONDS - int((now - last_sent).total_seconds())
                if wait > 0:
                    raise HTTPException(
                        status_code=429,
                        detail={"message": f"Please wait {wait} seconds before asking for a new code.", "retryAfter": wait},
                    )
            code = issue_code(cursor, user_id)
            connection.commit()
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not send a new code. Please try again.")

    background.add_task(send_code, body.email, user_name, code)
    return sent


# Forgot password: an emailed link carrying a signed reset token (no extra
# table). The token holds a fingerprint of the current password hash, so it
# stops working as soon as the password changes, i.e. it can be used once.
RESET_MINUTES = 30
FRONTEND_URL = (os.getenv("FRONTEND_URL") or "http://localhost:5173").strip().rstrip("/")
_reset_last_sent: dict[str, float] = {}  # email -> time.monotonic() of the last link
BAD_RESET_LINK = "This reset link has expired or was already used. Please ask for a new one."


def password_fingerprint(hashed: str | None) -> str:
    return hashlib.sha256((hashed or "").encode()).hexdigest()[:16]


def check_new_password(v: str) -> str:
    if len(v) < 8 or not re.search(r"[A-Za-z]", v) or not re.search(r"\d", v):
        raise ValueError("Use at least 8 characters with a letter and a number.")
    if len(v) > 128:
        raise ValueError("Use at most 128 characters.")
    return v


class ForgotPasswordIn(BaseModel):
    email: str

    @field_validator("email")
    @classmethod
    def _email(cls, v: str) -> str:
        return v.strip().lower()


class ResetPasswordIn(BaseModel):
    token: str
    password: str

    @field_validator("password")
    @classmethod
    def _password(cls, v: str) -> str:
        return check_new_password(v)


def send_reset_link(email: str, user_name: str, link: str):
    if not email_configured():
        print(f"[auth] Email not set up, password reset link for {email}: {link}")
        return
    sent = send_email(
        email,
        "Reset your Mudabbir password",
        f"Assalamu alaikum {user_name},\n\n"
        "Someone (hopefully you) asked to reset the password of your Mudabbir account.\n"
        f"Open this link to choose a new password. It works once, for {RESET_MINUTES} minutes:\n\n"
        f"{link}\n\n"
        "If you didn't ask for this, ignore this email; your password stays the same.",
    )
    if not sent:
        print(f"[auth] Email failed, password reset link for {email}: {link}")


@app.post("/api/auth/forgot-password")
def auth_forgot_password(body: ForgotPasswordIn, background: BackgroundTasks):
    # Always the same 200, so this can't be used to find out who has an account.
    sent = {"detail": "If an account uses this email, a reset link is on its way."}
    last = _reset_last_sent.get(body.email)
    if last is not None and time.monotonic() - last < RESEND_SECONDS:
        wait = int(RESEND_SECONDS - (time.monotonic() - last)) + 1
        raise HTTPException(
            status_code=429,
            detail={"message": f"Please wait {wait} seconds before asking for another link.", "retryAfter": wait},
        )
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "SELECT userId, userName, password, accountStatus, role FROM users WHERE email = :email",
                email=body.email,
            )
            row = cursor.fetchone()
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not send the reset link. Please try again.")
    _reset_last_sent[body.email] = time.monotonic()
    if not row or shut_out(row[4], row[3]):
        return sent

    user_id, user_name, hashed = row[:3]
    now = datetime.now(timezone.utc)
    token = jwt.encode(
        {
            "sub": str(user_id),
            "purpose": "reset",
            "fp": password_fingerprint(hashed),
            "iat": now,
            "exp": now + timedelta(minutes=RESET_MINUTES),
        },
        jwt_secret(),
        algorithm="HS256",
    )
    background.add_task(send_reset_link, body.email, user_name, f"{FRONTEND_URL}/reset-password?token={token}")
    return sent


@app.post("/api/auth/reset-password")
def auth_reset_password(body: ResetPasswordIn):
    try:
        claims = jwt.decode(body.token, jwt_secret(), algorithms=["HS256"], options={"require": ["exp", "sub"]})
        if claims.get("purpose") != "reset":
            raise ValueError
        user_id = int(claims["sub"])
    except (jwt.InvalidTokenError, ValueError):
        raise HTTPException(status_code=400, detail=BAD_RESET_LINK)

    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "SELECT password, accountStatus, role FROM users WHERE userId = :userId FOR UPDATE",
                userId=user_id,
            )
            row = cursor.fetchone()
            if not row or claims.get("fp") != password_fingerprint(row[0]):
                raise HTTPException(status_code=400, detail=BAD_RESET_LINK)
            if shut_out(row[2], row[1]):
                check_status(row[1])
            # The link proves the user owns the email, so a PENDING learner is verified too.
            cursor.execute(
                "UPDATE users SET password = :password, "
                "accountStatus = CASE WHEN accountStatus = 'PENDING' AND role = 'LEARNER' "
                "THEN 'ACTIVE' ELSE accountStatus END "
                "WHERE userId = :userId",
                password=password_hash.hash(body.password),
                userId=user_id,
            )
            cursor.execute("DELETE FROM email_verification WHERE userId = :userId", userId=user_id)
            connection.commit()
            cursor.execute(f"SELECT {USER_COLUMNS} FROM users WHERE userId = :userId", userId=user_id)
            user = cursor.fetchone()
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not reset the password. Please try again.")

    if user[5] != "ACTIVE" and not limited_scholar(user[3], user[5]):
        return {"detail": "Your password has been changed."}
    return login_body(user)


def shut_out(role: str, status: str) -> bool:
    """Blocked accounts, and rejected ones that can't resubmit."""
    return status == "BLOCKED" or (status == "REJECTED" and role != "SCHOLAR")


# Account settings for a logged-in user: read and update the profile, change
# the password. Email changes are not offered (they'd need re-verification).
PROFILE_COLUMNS = (
    "userId, userName, email, role, prefferedLanguage, birthDate, gender, highestQualification, "
    "country, city, contactNo1, contactNo2, photoURL, authProvider, googleSub, regDate"
)
PHONE_RE = re.compile(r"^\+?[\d\s()-]{7,20}$")
# Pydantic field -> (USERS column, max length) for the plain text fields.
PROFILE_TEXT = {
    "userName": 100,
    "highestQualification": 100,
    "country": 60,
    "city": 60,
    "contactNo1": 20,
    "contactNo2": 20,
}


def profile_body(row) -> dict:
    (user_id, user_name, email, role, language, birth, gender, qualification,
     country, city, contact1, contact2, photo, provider, google_sub, reg_date) = row
    return {
        "userId": user_id,
        "userName": user_name,
        "email": email,
        "role": role,
        "prefferedLanguage": language,
        "birthDate": birth.date().isoformat() if birth else None,
        "gender": gender,
        "highestQualification": qualification,
        "country": country,
        "city": city,
        "contactNo1": contact1,
        "contactNo2": contact2,
        "photoURL": photo,
        "authProvider": provider,
        "googleLinked": google_sub is not None,
        "regDate": reg_date.isoformat() if reg_date else None,
    }


class ProfileIn(BaseModel):
    userName: str | None = None
    prefferedLanguage: Literal["URDU", "ENGLISH"] | None = None
    birthDate: date | None = None
    gender: Literal["MALE", "FEMALE"] | None = None
    highestQualification: str | None = None
    country: str | None = None
    city: str | None = None
    contactNo1: str | None = None
    contactNo2: str | None = None

    @field_validator(*PROFILE_TEXT, mode="before")
    @classmethod
    def _text(cls, v, info):
        if v is None:
            return None
        v = str(v).strip()
        if len(v) > PROFILE_TEXT[info.field_name]:
            raise ValueError(f"Use at most {PROFILE_TEXT[info.field_name]} characters.")
        if v and info.field_name.startswith("contactNo") and not PHONE_RE.match(v):
            raise ValueError("Enter a valid phone number, e.g. +92 300 1234567.")
        return v or None

    @field_validator("gender", mode="before")
    @classmethod
    def _gender(cls, v):
        return v or None  # "" from an unset select means "not given"

    @field_validator("birthDate", mode="before")
    @classmethod
    def _birth_empty(cls, v):
        return v or None

    @field_validator("birthDate")
    @classmethod
    def _birth(cls, v: date | None) -> date | None:
        if v and not (date(1900, 1, 1) <= v <= date.today()):
            raise ValueError("Enter a real date of birth.")
        return v


class ChangePasswordIn(BaseModel):
    currentPassword: str
    newPassword: str

    @field_validator("newPassword")
    @classmethod
    def _password(cls, v: str) -> str:
        return check_new_password(v)


def load_profile(cursor, user_id: int):
    cursor.execute(f"SELECT {PROFILE_COLUMNS}, accountStatus FROM users WHERE userId = :userId", userId=user_id)
    row = cursor.fetchone()
    if not row or row[-1] != "ACTIVE":
        raise HTTPException(status_code=401, detail="Not logged in", headers={"WWW-Authenticate": "Bearer"})
    return profile_body(row[:-1])


@app.get("/api/auth/profile")
def auth_get_profile(authorization: str | None = Header(default=None)):
    user_id = current_user_id(authorization)
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            return load_profile(cursor, user_id)
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not load your account.")


@app.patch("/api/auth/profile")
def auth_update_profile(body: ProfileIn, authorization: str | None = Header(default=None)):
    user_id = current_user_id(authorization)
    changes = body.model_dump(exclude_unset=True)
    if "userName" in changes and not changes["userName"]:
        raise HTTPException(status_code=400, detail="Please enter your full name.")
    if "prefferedLanguage" in changes and not changes["prefferedLanguage"]:
        del changes["prefferedLanguage"]  # NOT NULL column: keep the current value
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            load_profile(cursor, user_id)  # 401 unless the account is ACTIVE
            if changes:
                # Column names come from ProfileIn's fields only; values are bound.
                sets = ", ".join(f"{col} = :{col}" for col in changes)
                cursor.execute(f"UPDATE users SET {sets} WHERE userId = :userId", userId=user_id, **changes)
                connection.commit()
            return load_profile(cursor, user_id)
    except oracledb.IntegrityError as e:
        if "CK_USERS_SCHOLAR_QUAL" in str(e).upper():
            raise HTTPException(status_code=400, detail="Scholars must keep their highest qualification.")
        raise HTTPException(status_code=400, detail="Some of these details aren't allowed. Please check them.")
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not save your details. Please try again.")


@app.post("/api/auth/change-password")
def auth_change_password(body: ChangePasswordIn, authorization: str | None = Header(default=None)):
    user_id = current_user_id(authorization)
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "SELECT password, accountStatus FROM users WHERE userId = :userId FOR UPDATE",
                userId=user_id,
            )
            row = cursor.fetchone()
            if not row or row[1] != "ACTIVE":
                raise HTTPException(status_code=401, detail="Not logged in", headers={"WWW-Authenticate": "Bearer"})
            # 400, not 401: the user is logged in, the typed password is wrong.
            if not verify_password(body.currentPassword, row[0]):
                raise HTTPException(status_code=400, detail="Your current password is incorrect.")
            if verify_password(body.newPassword, row[0]):
                raise HTTPException(status_code=400, detail="Choose a password different from your current one.")
            cursor.execute(
                "UPDATE users SET password = :password WHERE userId = :userId",
                password=password_hash.hash(body.newPassword),
                userId=user_id,
            )
            connection.commit()
    except oracledb.Error:
        raise HTTPException(status_code=500, detail="Could not change the password. Please try again.")
    return {"detail": "Your password has been changed."}


# --- SCHOLAR ROUTES ---
# A scholar's verification application (05_scholar_verification.sql).

MAX_DOCUMENT_BYTES = 5 * 1024 * 1024
# The type is decided by the file's first bytes, never by its name.
DOCUMENT_TYPES = ((b"%PDF-", "application/pdf"), (b"\x89PNG\r\n\x1a\n", "image/png"), (b"\xff\xd8\xff", "image/jpeg"))


@contextmanager
def database(failure: str):
    """(connection, cursor) for one request; database errors become a 500."""
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            yield connection, cursor
    except oracledb.Error as e:
        print(f"[db] {failure} {e}")
        raise HTTPException(status_code=500, detail=failure)


def load_scholar(cursor, user_id: int, lock: bool = False):
    """(accountStatus, remarks) of a scholar who may use the application routes."""
    cursor.execute(
        "SELECT role, accountStatus, remarks FROM users WHERE userId = :userId" + (" FOR UPDATE" if lock else ""),
        userId=user_id,
    )
    row = cursor.fetchone()
    if not row or row[1] == "BLOCKED":
        raise HTTPException(status_code=401, detail="Not logged in", headers={"WWW-Authenticate": "Bearer"})
    if row[0] != "SCHOLAR":
        raise HTTPException(status_code=403, detail="Only scholar accounts have an application.")
    return row[1], row[2]


APPLICATION_COLUMNS = (
    "u.highestQualification, a.institution, a.fieldOfStudy, a.yearsExperience, a.currentPosition, "
    "a.referenceName, a.referenceContact, a.documentName, a.documentType, a.submittedAt"
)
APPLICATION_KEYS = (
    "highestQualification", "institution", "fieldOfStudy", "yearsExperience", "currentPosition",
    "referenceName", "referenceContact", "documentName", "documentType", "submittedAt",
)


@app.get("/api/scholar/application")
def scholar_application(authorization: str | None = Header(default=None)):
    user_id = current_user_id(authorization)
    with database("Could not load your application.") as (_, cursor):
        status, remarks = load_scholar(cursor, user_id)
        cursor.execute(
            f"SELECT {APPLICATION_COLUMNS} FROM scholar_applications a JOIN users u ON u.userId = a.userId "
            "WHERE a.userId = :userId",
            userId=user_id,
        )
        row = cursor.fetchone()
    return {
        "accountStatus": status,
        "remarks": remarks if status == "REJECTED" else None,
        "application": dict(zip(APPLICATION_KEYS, row)) if row else None,
    }


def form_text(value: str, label: str, limit: int, required: bool = True) -> str | None:
    value = value.strip()
    if not value and required:
        raise HTTPException(status_code=400, detail=f"Please enter your {label}.")
    if len(value) > limit:
        raise HTTPException(status_code=400, detail=f"Use at most {limit} characters for your {label}.")
    return value or None


@app.post("/api/scholar/application")
def submit_scholar_application(
    highestQualification: Annotated[str, Form()],
    institution: Annotated[str, Form()],
    fieldOfStudy: Annotated[str, Form()],
    yearsExperience: Annotated[int, Form(ge=0, le=80)],
    currentPosition: Annotated[str, Form()],
    document: Annotated[UploadFile, File()],
    referenceName: Annotated[str, Form()] = "",
    referenceContact: Annotated[str, Form()] = "",
    authorization: str | None = Header(default=None),
):
    user_id = current_user_id(authorization)
    fields = {
        "institution": form_text(institution, "institution", 200),
        "fieldOfStudy": form_text(fieldOfStudy, "field of study", 150),
        "yearsExperience": yearsExperience,
        "currentPosition": form_text(currentPosition, "current position", 150),
        "referenceName": form_text(referenceName, "reference name", 100, required=False),
        "referenceContact": form_text(referenceContact, "reference contact", 150, required=False),
    }
    qualification = form_text(highestQualification, "highest qualification", 100)
    data = document.file.read(MAX_DOCUMENT_BYTES + 1)
    if len(data) > MAX_DOCUMENT_BYTES:
        raise HTTPException(status_code=400, detail="The file is larger than 5 MB.")
    kind = next((mime for magic, mime in DOCUMENT_TYPES if data.startswith(magic)), None)
    if not kind:
        raise HTTPException(status_code=400, detail="Upload your degree or sanad as a PDF, JPG or PNG file.")
    name = re.sub(r'[\x00-\x1f"\\/]', "_", document.filename or "document")[-255:]

    with database("Could not save your application.") as (connection, cursor):
        status, _ = load_scholar(cursor, user_id, lock=True)
        if status == "ACTIVE":
            raise HTTPException(status_code=409, detail="Your account is already approved.")
        cursor.execute("DELETE FROM scholar_applications WHERE userId = :userId", userId=user_id)
        columns = {**fields, "userId": user_id, "documentName": name, "documentType": kind, "document": data}
        cursor.execute(
            f"INSERT INTO scholar_applications ({', '.join(columns)}) "
            f"VALUES ({', '.join(':' + c for c in columns)})",
            columns,
        )
        cursor.execute(
            "UPDATE users SET highestQualification = :qualification, accountStatus = 'PENDING', remarks = NULL "
            "WHERE userId = :userId",
            qualification=qualification, userId=user_id,
        )
        connection.commit()
    return {"accountStatus": "PENDING"}


# --- ADMIN ROUTES ---
# Every route takes Depends(require_admin), which reads the role and status
# from the database on each request. Admins are made only by create_admin.py.

USERS_PAGE = 25


def require_admin(authorization: str | None = Header(default=None)) -> int:
    """userId of an ACTIVE admin. Anyone else logged in gets 404, as if there were no such route."""
    user_id = current_user_id(authorization)
    with database("Could not check your access.") as (_, cursor):
        cursor.execute("SELECT role, accountStatus FROM users WHERE userId = :userId", userId=user_id)
        row = cursor.fetchone()
    if not row or row != ("ADMIN", "ACTIVE"):
        raise HTTPException(status_code=404, detail="Not Found")
    return user_id


Admin = Annotated[int, Depends(require_admin)]


class DecisionIn(BaseModel):
    remarks: str = Field(default="", max_length=500)


def required_reason(body: DecisionIn) -> str:
    reason = body.remarks.strip()
    if not reason:
        raise HTTPException(status_code=400, detail="Please give a reason.")
    return reason


def lock_target(cursor, user_id: int):
    cursor.execute(
        "SELECT userName, email, role, accountStatus, approvalDate FROM users WHERE userId = :userId FOR UPDATE",
        userId=user_id,
    )
    row = cursor.fetchone()
    if not row:
        raise HTTPException(status_code=404, detail="That user no longer exists.")
    return row


def log_action(cursor, admin_id: int, user_id: int, action: str, remarks: str | None):
    cursor.execute(
        "INSERT INTO admin_actions (adminId, targetUserId, action, remarks) "
        "VALUES (:adminId, :targetUserId, :action, :remarks)",
        adminId=admin_id, targetUserId=user_id, action=action, remarks=remarks or None,
    )


@app.get("/api/admin/overview")
def admin_overview(admin_id: Admin):
    with database("Could not load the overview.") as (_, cursor):
        cursor.execute(
            "SELECT "
            "COUNT(CASE WHEN role = 'LEARNER' AND accountStatus = 'ACTIVE' THEN 1 END), "
            "COUNT(CASE WHEN role = 'SCHOLAR' AND accountStatus = 'ACTIVE' THEN 1 END), "
            "COUNT(CASE WHEN role = 'SCHOLAR' AND accountStatus = 'PENDING' AND EXISTS "
            "  (SELECT 1 FROM scholar_applications a WHERE a.userId = users.userId) THEN 1 END), "
            "COUNT(CASE WHEN accountStatus = 'BLOCKED' THEN 1 END) FROM users"
        )
        row = cursor.fetchone()
    return dict(zip(("learners", "scholars", "pendingApplications", "blocked"), row))


@app.get("/api/admin/applications")
def admin_applications(admin_id: Admin):
    """Submitted applications waiting for a decision, oldest first."""
    with database("Could not load the applications.") as (_, cursor):
        cursor.execute(
            f"SELECT u.userId, u.userName, u.email, {APPLICATION_COLUMNS} "
            "FROM scholar_applications a JOIN users u ON u.userId = a.userId "
            "WHERE u.role = 'SCHOLAR' AND u.accountStatus = 'PENDING' ORDER BY a.submittedAt"
        )
        rows = cursor.fetchall()
    keys = ("userId", "userName", "email", *APPLICATION_KEYS)
    return {"applications": [dict(zip(keys, row)) for row in rows]}


@app.get("/api/admin/applications/{user_id}/document")
def admin_document(user_id: int, admin_id: Admin):
    with database("Could not load the document.") as (_, cursor):
        cursor.execute(
            "SELECT document, documentType FROM scholar_applications WHERE userId = :userId", userId=user_id
        )
        row = cursor.fetchone()
        if not row:
            raise HTTPException(status_code=404, detail="No document.")
        data, kind = row[0].read(), row[1]
    return Response(
        content=data,
        media_type=kind,
        headers={"X-Content-Type-Options": "nosniff", "Cache-Control": "no-store", "Content-Disposition": "inline"},
    )


def decide(admin_id: int, user_id: int, action: str, remarks: str, background: BackgroundTasks):
    with database("Could not save the decision.") as (connection, cursor):
        name, email, role, status, _ = lock_target(cursor, user_id)
        cursor.execute("SELECT COUNT(*) FROM scholar_applications WHERE userId = :userId", userId=user_id)
        if role != "SCHOLAR" or status != "PENDING" or not cursor.fetchone()[0]:
            raise HTTPException(status_code=409, detail="This application is not waiting for a decision.")
        if action == "APPROVE":
            cursor.execute(
                "UPDATE users SET accountStatus = 'ACTIVE', approvedBy = :adminId, approvalDate = SYSTIMESTAMP, "
                "remarks = :remarks WHERE userId = :userId",
                adminId=admin_id, remarks=remarks or None, userId=user_id,
            )
            subject = "Your Mudabbir scholar account is approved"
            text = "Your scholar account has been approved. You can now log in as a scholar."
        else:
            cursor.execute(
                "UPDATE users SET accountStatus = 'REJECTED', remarks = :remarks WHERE userId = :userId",
                remarks=remarks, userId=user_id,
            )
            subject = "Your Mudabbir scholar application"
            text = f"Your application was not approved. Reason: {remarks}\n\nLog in to send it again."
        log_action(cursor, admin_id, user_id, action, remarks)
        connection.commit()
    background.add_task(send_email, email, subject, f"Assalamu alaikum {name},\n\n{text}")
    return {"detail": "Saved."}


@app.post("/api/admin/applications/{user_id}/approve")
def admin_approve(user_id: int, body: DecisionIn, admin_id: Admin, background: BackgroundTasks):
    return decide(admin_id, user_id, "APPROVE", body.remarks.strip(), background)


@app.post("/api/admin/applications/{user_id}/reject")
def admin_reject(user_id: int, body: DecisionIn, admin_id: Admin, background: BackgroundTasks):
    return decide(admin_id, user_id, "REJECT", required_reason(body), background)


@app.get("/api/admin/users")
def admin_users(
    admin_id: Admin,
    q: str = "",
    role: Literal["", "LEARNER", "SCHOLAR", "ADMIN"] = "",
    status: Literal["", "PENDING", "ACTIVE", "REJECTED", "BLOCKED"] = "",
    offset: int = 0,
):
    where, params = [], {}
    if q.strip():
        needle = q.strip().lower()[:100].replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")
        where.append("(LOWER(userName) LIKE :needle ESCAPE '\\' OR LOWER(email) LIKE :needle ESCAPE '\\')")
        params["needle"] = f"%{needle}%"
    if role:
        where.append("role = :userRole")
        params["userRole"] = role
    if status:
        where.append("accountStatus = :userStatus")
        params["userStatus"] = status
    clause = f" WHERE {' AND '.join(where)}" if where else ""
    with database("Could not load the users.") as (_, cursor):
        cursor.execute("SELECT COUNT(*) FROM users" + clause, params)
        total = cursor.fetchone()[0]
        cursor.execute(
            "SELECT userId, userName, email, role, accountStatus, regDate, remarks FROM users"
            + clause
            + " ORDER BY regDate DESC, userId DESC OFFSET :skip ROWS FETCH NEXT :take ROWS ONLY",
            {**params, "skip": max(offset, 0), "take": USERS_PAGE},
        )
        rows = cursor.fetchall()
    keys = ("userId", "userName", "email", "role", "accountStatus", "regDate", "remarks")
    return {"total": total, "pageSize": USERS_PAGE, "users": [dict(zip(keys, row)) for row in rows]}


@app.post("/api/admin/users/{user_id}/block")
def admin_block(user_id: int, body: DecisionIn, admin_id: Admin):
    reason = required_reason(body)
    with database("Could not block the user.") as (connection, cursor):
        _, _, role, status, _ = lock_target(cursor, user_id)
        if role == "ADMIN":
            raise HTTPException(status_code=400, detail="Admin accounts can't be blocked here.")
        if status == "BLOCKED":
            raise HTTPException(status_code=409, detail="This user is already blocked.")
        cursor.execute(
            "UPDATE users SET accountStatus = 'BLOCKED', remarks = :remarks WHERE userId = :userId",
            remarks=reason, userId=user_id,
        )
        log_action(cursor, admin_id, user_id, "BLOCK", reason)
        connection.commit()
    return {"detail": "Saved."}


@app.post("/api/admin/users/{user_id}/unblock")
def admin_unblock(user_id: int, body: DecisionIn, admin_id: Admin):
    with database("Could not unblock the user.") as (connection, cursor):
        _, _, role, status, approved = lock_target(cursor, user_id)
        if status != "BLOCKED":
            raise HTTPException(status_code=409, detail="This user is not blocked.")
        # Unblocking never skips the email code or a scholar's approval.
        waiting = email_pending(cursor, user_id) or (role == "SCHOLAR" and approved is None)
        cursor.execute(
            "UPDATE users SET accountStatus = :userStatus, remarks = NULL WHERE userId = :userId",
            userStatus="PENDING" if waiting else "ACTIVE", userId=user_id,
        )
        log_action(cursor, admin_id, user_id, "UNBLOCK", body.remarks.strip())
        connection.commit()
    return {"detail": "Saved."}


@app.get("/api/admin/history")
def admin_history(admin_id: Admin):
    """The latest 100 admin actions, newest first."""
    with database("Could not load the history.") as (_, cursor):
        cursor.execute(
            "SELECT h.actionId, h.action, h.remarks, h.actionAt, a.userName, t.userName, t.email "
            "FROM admin_actions h JOIN users a ON a.userId = h.adminId JOIN users t ON t.userId = h.targetUserId "
            "ORDER BY h.actionId DESC FETCH FIRST 100 ROWS ONLY"
        )
        rows = cursor.fetchall()
    keys = ("actionId", "action", "remarks", "actionAt", "adminName", "targetName", "targetEmail")
    return {"actions": [dict(zip(keys, row)) for row in rows]}


# --- TEAM ROUTES ---
# Team and supervisor showcase (issues #9 to #13), from 03_team_showcase.sql.
# Keep every team route in this section.
