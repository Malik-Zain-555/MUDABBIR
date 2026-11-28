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

pool = oracledb.create_pool(
    user=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    dsn=os.getenv("DB_DSN"),
    config_dir=os.getenv("WALLET_DIR"),
    wallet_location=os.getenv("WALLET_DIR"),
    wallet_password=os.getenv("WALLET_PASSWORD"),
    min=1,
    max=4,
    increment=1,
)

@app.get("/api/sur")
def fetch_sur_data():
    try:
        with pool.acquire() as connection, connection.cursor() as cursor:
            cursor.execute(
                "Select surah_id, name_arabic, name_english from surah order by surah_id"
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
                "select arabic_text from ayat where surah_id = :id order by ayat_number",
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

            # 1. Get all Surah names
            cursor.execute(
                "SELECT surah_id, name_arabic, name_english FROM surah ORDER BY surah_id"
            )
            surahs = cursor.fetchall()

            # 2. Get all Ayats in one query
            cursor.execute(
                "SELECT surah_id, arabic_text FROM ayat ORDER BY surah_id, ayat_number"
            )
            all_ayats = cursor.fetchall()

            # Group ayats by surah_id: { 1: ["ayah1", "ayah2"], 2: [...] }
            grouped_ayats = defaultdict(list)
            for surah_id, arabic_text in all_ayats:
                grouped_ayats[surah_id].append(arabic_text)

            return {
                "surahs": surahs,
                "ayats": dict(grouped_ayats)
            }
    except oracledb.Error as e:
        raise HTTPException(status_code=500, detail=str(e))
