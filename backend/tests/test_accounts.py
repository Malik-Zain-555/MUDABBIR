"""Accounts, scholar verification and admin routes against a real database.

Use a throwaway LOCAL database: the tests create users and never delete them.
    uv run --with pytest pytest tests
"""

import re
import uuid

import pytest
from fastapi.testclient import TestClient

import main

PASSWORD = "Passw0rd1"
PDF = b"%PDF-1.4\n%test\n"

if main.WALLET_DIR:
    pytest.exit("Refusing to run against the cloud database.", returncode=1)


@pytest.fixture
def client(monkeypatch):
    codes = {}
    monkeypatch.setattr(main, "send_code", lambda email, name, code: codes.update({email: code}))
    monkeypatch.setattr(main, "send_email", lambda *a, **k: True)
    with TestClient(main.app) as c:
        c.codes = codes
        yield c


def new_email():
    return f"t-{uuid.uuid4().hex[:12]}@example.com"


def sql(statement, **params):
    with main.pool.acquire() as con, con.cursor() as cur:
        cur.execute(statement, params)
        row = cur.fetchone() if cur.description else None
        con.commit()
        return row


def signup(client, role=None, verify=True):
    email = new_email()
    body = {"userName": "Test User", "email": email, "password": PASSWORD}
    if role:
        body["role"] = role
    assert client.post("/api/auth/signup", json=body).status_code == 201
    if not verify:
        return email, None
    res = client.post("/api/auth/verify-email", json={"email": email, "code": client.codes[email]})
    assert res.status_code == 200, res.text
    return email, res.json()


def bearer(body):
    return {"Authorization": f"Bearer {body['token']}"}


def login(client, email, password=PASSWORD):
    return client.post("/api/auth/login", json={"email": email, "password": password})


def make_admin(client):
    email, body = signup(client)
    sql("UPDATE users SET role = 'ADMIN' WHERE email = :email", email=email)
    return body


def apply(client, who, document=PDF, filename="sanad.pdf", **changes):
    form = {
        "highestQualification": "Takhassus", "institution": "Wifaq", "fieldOfStudy": "Tafsir",
        "yearsExperience": "4", "currentPosition": "Khateeb", **changes,
    }
    return client.post("/api/scholar/application", headers=bearer(who), data=form,
                       files={"document": (filename, document, "application/octet-stream")})


def status_of(email):
    return sql("SELECT accountStatus FROM users WHERE email = :email", email=email)[0]


# --- sign-up and login states ---

def test_learner_is_active_after_the_code(client):
    _, body = signup(client)
    assert body["user"]["role"] == "LEARNER"
    assert body["user"]["accountStatus"] == "ACTIVE"


def test_nobody_can_sign_up_as_admin(client):
    res = client.post("/api/auth/signup", json={
        "userName": "X", "email": new_email(), "password": PASSWORD, "role": "ADMIN"})
    assert res.status_code == 422


def test_scholar_stays_pending_after_code_login_and_reset(client):
    email, body = signup(client, "SCHOLAR")
    assert body["user"]["accountStatus"] == "PENDING"
    assert login(client, email).json()["user"]["accountStatus"] == "PENDING"
    assert client.get("/api/auth/me", headers=bearer(body)).json()["accountStatus"] == "PENDING"
    assert client.get("/api/auth/profile", headers=bearer(body)).status_code == 401

    links = []
    main_send = main.send_reset_link
    main.send_reset_link = lambda e, n, link: links.append(link)
    try:
        client.post("/api/auth/forgot-password", json={"email": email})
    finally:
        main.send_reset_link = main_send
    token = re.search(r"token=(.+)$", links[0]).group(1)
    assert client.post("/api/auth/reset-password", json={"token": token, "password": "Passw0rd2"}).status_code == 200
    assert status_of(email) == "PENDING"


def test_unverified_scholar_must_verify_and_verified_gets_no_new_code(client):
    email, _ = signup(client, "SCHOLAR", verify=False)
    assert login(client, email).json()["detail"] == "EMAIL_NOT_VERIFIED"
    client.post("/api/auth/verify-email", json={"email": email, "code": client.codes[email]})
    client.codes.clear()
    assert client.post("/api/auth/resend-code", json={"email": email}).status_code == 200
    assert client.codes == {}


def test_google_never_activates_a_scholar(client, monkeypatch):
    email = new_email()
    monkeypatch.setenv("GOOGLE_CLIENT_ID", "test")
    monkeypatch.setattr(main.google_id_token, "verify_oauth2_token", lambda *a, **k: {
        "sub": uuid.uuid4().hex, "email": email, "email_verified": True, "name": "G Scholar"})
    for _ in range(2):
        res = client.post("/api/auth/google", json={"credential": "x", "role": "SCHOLAR"})
        assert res.json()["user"]["accountStatus"] == "PENDING"

    other, _ = signup(client, "SCHOLAR", verify=False)
    monkeypatch.setattr(main.google_id_token, "verify_oauth2_token", lambda *a, **k: {
        "sub": uuid.uuid4().hex, "email": other, "email_verified": True})
    assert client.post("/api/auth/google", json={"credential": "x"}).json()["user"]["accountStatus"] == "PENDING"


def test_google_drops_the_password_of_an_unverified_account(client, monkeypatch):
    """Someone else may have signed up with this email and never verified it."""
    email, _ = signup(client, verify=False)
    monkeypatch.setenv("GOOGLE_CLIENT_ID", "test")
    monkeypatch.setattr(main.google_id_token, "verify_oauth2_token", lambda *a, **k: {
        "sub": uuid.uuid4().hex, "email": email, "email_verified": True})
    res = client.post("/api/auth/google", json={"credential": "x"})
    assert res.json()["user"]["accountStatus"] == "ACTIVE"
    assert login(client, email).status_code == 401
    assert client.get("/api/auth/profile", headers=bearer(res.json())).json()["authProvider"] == "GOOGLE"


def test_google_keeps_the_password_of_a_verified_account(client, monkeypatch):
    email, _ = signup(client)
    monkeypatch.setenv("GOOGLE_CLIENT_ID", "test")
    monkeypatch.setattr(main.google_id_token, "verify_oauth2_token", lambda *a, **k: {
        "sub": uuid.uuid4().hex, "email": email, "email_verified": True})
    assert client.post("/api/auth/google", json={"credential": "x"}).status_code == 200
    assert login(client, email).status_code == 200


# --- application ---

def test_application_submit_and_read_back(client):
    _, who = signup(client, "SCHOLAR")
    assert client.get("/api/scholar/application", headers=bearer(who)).json()["application"] is None
    assert apply(client, who).status_code == 200
    got = client.get("/api/scholar/application", headers=bearer(who)).json()
    assert got["accountStatus"] == "PENDING"
    assert got["application"]["institution"] == "Wifaq"
    assert got["application"]["documentName"] == "sanad.pdf"


def test_learner_cannot_apply(client):
    _, who = signup(client)
    assert apply(client, who).status_code == 403


@pytest.mark.parametrize("document", [b"MZ not a pdf", b"", b"%PDF-" + b"0" * (5 * 1024 * 1024)])
def test_bad_documents_are_refused(client, document):
    _, who = signup(client, "SCHOLAR")
    assert apply(client, who, document=document).status_code == 400


# --- admin ---

ADMIN_ROUTES = [
    ("get", "/api/admin/overview"), ("get", "/api/admin/applications"),
    ("get", "/api/admin/applications/1/document"), ("get", "/api/admin/users"),
    ("get", "/api/admin/history"), ("post", "/api/admin/applications/1/approve"),
    ("post", "/api/admin/applications/1/reject"), ("post", "/api/admin/users/1/block"),
    ("post", "/api/admin/users/1/unblock"),
]


@pytest.mark.parametrize("method,path", ADMIN_ROUTES)
def test_admin_routes_are_closed(client, method, path):
    kwargs = {"json": {"remarks": "x"}} if method == "post" else {}
    assert getattr(client, method)(path, **kwargs).status_code == 401
    for role in (None, "SCHOLAR"):
        _, who = signup(client, role)
        assert getattr(client, method)(path, headers=bearer(who), **kwargs).status_code == 404


def test_approve(client):
    admin = make_admin(client)
    email, who = signup(client, "SCHOLAR")
    uid = who["user"]["userId"]
    url = f"/api/admin/applications/{uid}/approve"
    assert client.post(url, headers=bearer(admin), json={}).status_code == 409  # nothing submitted
    apply(client, who)
    queue = client.get("/api/admin/applications", headers=bearer(admin)).json()["applications"]
    assert uid in [a["userId"] for a in queue]
    doc = client.get(f"/api/admin/applications/{uid}/document", headers=bearer(admin))
    assert doc.content == PDF and doc.headers["content-type"] == "application/pdf"
    assert client.post(url, headers=bearer(admin), json={}).status_code == 200
    assert status_of(email) == "ACTIVE"
    assert client.get("/api/auth/profile", headers=bearer(who)).status_code == 200
    assert client.post(url, headers=bearer(admin), json={}).status_code == 409
    history = client.get("/api/admin/history", headers=bearer(admin)).json()["actions"]
    assert history[0]["action"] == "APPROVE" and history[0]["targetEmail"] == email


def test_reject_needs_reason_then_resubmit(client):
    admin = make_admin(client)
    email, who = signup(client, "SCHOLAR")
    uid = who["user"]["userId"]
    apply(client, who)
    url = f"/api/admin/applications/{uid}/reject"
    assert client.post(url, headers=bearer(admin), json={"remarks": " "}).status_code == 400
    assert client.post(url, headers=bearer(admin), json={"remarks": "Unreadable scan"}).status_code == 200
    got = client.get("/api/scholar/application", headers=bearer(who)).json()
    assert got["accountStatus"] == "REJECTED" and got["remarks"] == "Unreadable scan"
    assert login(client, email).status_code == 200
    assert apply(client, who).status_code == 200
    assert status_of(email) == "PENDING"


def test_block_stops_an_old_token_and_unblock_restores(client):
    admin = make_admin(client)
    email, who = signup(client)
    uid = who["user"]["userId"]
    assert client.post(f"/api/admin/users/{uid}/block", headers=bearer(admin), json={"remarks": "spam"}).status_code == 200
    assert client.get("/api/auth/me", headers=bearer(who)).status_code == 401
    assert login(client, email).status_code == 403
    assert client.post(f"/api/admin/users/{uid}/unblock", headers=bearer(admin), json={}).status_code == 200
    assert status_of(email) == "ACTIVE"


def test_unblock_does_not_approve_a_scholar(client):
    admin = make_admin(client)
    email, who = signup(client, "SCHOLAR")
    uid = who["user"]["userId"]
    client.post(f"/api/admin/users/{uid}/block", headers=bearer(admin), json={"remarks": "check"})
    client.post(f"/api/admin/users/{uid}/unblock", headers=bearer(admin), json={})
    assert status_of(email) == "PENDING"


def test_admins_cannot_be_blocked_and_a_blocked_admin_loses_access(client):
    admin, other = make_admin(client), make_admin(client)
    for target in (admin, other):
        url = f"/api/admin/users/{target['user']['userId']}/block"
        assert client.post(url, headers=bearer(admin), json={"remarks": "x"}).status_code == 400
    sql("UPDATE users SET accountStatus = 'BLOCKED' WHERE userId = :userId", userId=other["user"]["userId"])
    assert client.get("/api/admin/overview", headers=bearer(other)).status_code == 404


def test_user_search_and_overview(client):
    admin = make_admin(client)
    email, _ = signup(client)
    got = client.get("/api/admin/users", headers=bearer(admin), params={"q": email.upper()}).json()
    assert got["total"] == 1 and got["users"][0]["email"] == email
    assert client.get("/api/admin/users", headers=bearer(admin), params={"q": "%"}).json()["total"] == 0
    counts = client.get("/api/admin/overview", headers=bearer(admin)).json()
    assert set(counts) == {"learners", "scholars", "pendingApplications", "blocked"}


def test_create_admin_promotes_and_resets_the_password(client):
    import create_admin
    email, _ = signup(client, verify=False)
    create_admin.save_admin("Boss", email, "Adm1nPass")
    res = login(client, email, "Adm1nPass")
    assert res.json()["user"]["role"] == "ADMIN"
    assert login(client, email).status_code == 401
