import os

import oracledb
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from functools import lru_cache
from collections import defaultdict



app = FastAPI()

load_dotenv()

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
}
if WALLET_DIR:
    pool_params.update(
        config_dir=WALLET_DIR,
        wallet_location=WALLET_DIR,
        wallet_password=os.getenv("WALLET_PASSWORD"),
    )

pool = oracledb.create_pool(**pool_params)


# --- QURAN ROUTES ---

@app.get("/api/sur")
def fetch_sur_data():
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "Select surahNumber, surahName, surahNameEng from sur order by surahNumber"
            )

            sur = cursor.fetchall()
            return {"surah_name":sur}
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/sur/{surahNo}")
def fetch_surah_content(surahNo:int):
    try:
        if not (1 <= surahNo <= 114):
            raise HTTPException(
                status_code=404,
                detail="Invalid Surah number. Must be between 1 and 114."
            )

        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "select arabicText from ayaat where surahNumber = :id order by ayatNumber",
                id = surahNo
            )

            # cols = [c[0].lower() for c in cursor.description]
            # ayats = [dict(zip(cols, row)) for row in cursor.fetchall()]

            ayats = cursor.fetchall()
            return {"arabic_text":ayats}
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


# Here From AI

@app.get("/api/all")
@lru_cache(maxsize=1)
def fetch_all_quran():
    try:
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
            surahs = cursor.fetchall()

            # 2. Get all Ayats in one query
            cursor.execute(
                "SELECT surahNumber, ayatNumber, arabicText FROM ayaat "
                "WHERE ayatId <> 1001 ORDER BY surahNumber, ayatNumber"
            )
            all_ayats = cursor.fetchall()

            grouped_ayats = defaultdict(list)
            for surah_id, ayat_number, arabic_text in all_ayats:
                grouped_ayats[surah_id].append([ayat_number, arabic_text])

            cursor.execute("SELECT arabicText FROM ayaat WHERE ayatId = 1001")
            bismillah = cursor.fetchone()[0]

            return {
                "surahs": surahs,
                "ayats": dict(grouped_ayats),
                "bismillah": bismillah,
            }

    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/sur/{surahNo}/translations")
def fetch_surah_translations(surahNo: int):
    if not (1 <= surahNo <= 114):
        raise HTTPException(status_code=404, detail="Invalid Surah number. Must be between 1 and 114.")
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "select ayatNumber, translation, translationEng from ayaat "
                "where surahNumber = :id and ayatId <> 1001 order by ayatNumber",
                id=surahNo,
            )
            rows = cursor.fetchall()
        return {"translations": {n: {"ur": ur, "en": en} for n, ur, en in rows}}
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))


# --- AUTH ROUTES ---
# Signup, login, Google sign-in and email verification (issues #7, #8).
# Use the USERS table; keep every auth route in this section.


# --- TEAM ROUTES ---
# Team and supervisor showcase (issues #9 to #13), from 03_team_showcase.sql.
# Keep every team route in this section.
