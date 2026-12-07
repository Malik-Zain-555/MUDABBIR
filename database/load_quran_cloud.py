"""
load_quran_cloud.py - fills the Mudabbir v5 Quran tables SUR and AYAAT on
Oracle Autonomous Database (Oracle Cloud) from the CSV files in data/.

It uses the same CSV checks and the same INSERTs as load_quran.py (only
the connection differs), so the cloud and local databases get identical
rows in the same camelCase columns.

Before running:
    1. Run 01_quran_core.sql on the cloud schema (creates SUR and AYAAT).
    2. pip install oracledb
    3. Download the wallet zip from the cloud console (Database connection >
       Download wallet) and unzip it into database/wallet/ (git-ignored).
Run (from inside this folder):
    python load_quran_cloud.py --check    -> only reads and checks the CSV files
    python load_quran_cloud.py            -> loads into Oracle Cloud

Connection: user mudabbir, TNS alias mudabbir_low, wallet in ./wallet.
Override with the environment variables DB_USER, DB_DSN, WALLET_DIR,
DB_PASSWORD and WALLET_PASSWORD (the two passwords are asked for if unset).

Safe to run again: it empties AYAAT and SUR first, then reloads them.
"""
import getpass
import os
import sys
from pathlib import Path

from load_quran import load_into, read_and_check

HERE = Path(__file__).parent

DB_USER = os.getenv("DB_USER", "mudabbir")
DB_DSN = os.getenv("DB_DSN", "mudabbir_low")              # TNS alias from wallet/tnsnames.ora
WALLET_DIR = Path(os.getenv("WALLET_DIR") or HERE / "wallet")


def main():
    data = read_and_check()
    if "--check" in sys.argv:
        print("Files look good. (No database was touched.)")
        return

    import oracledb

    if not (WALLET_DIR / "tnsnames.ora").exists():
        sys.exit(f"Wallet not found. Unzip the wallet into: {WALLET_DIR}")
    password = os.getenv("DB_PASSWORD") or getpass.getpass(f"Password for {DB_USER}@{DB_DSN}: ")
    wallet_password = os.getenv("WALLET_PASSWORD") or getpass.getpass(
        "Wallet password (the one you set when downloading it): ")

    conn = oracledb.connect(
        user=DB_USER,
        password=password,
        dsn=DB_DSN,
        config_dir=str(WALLET_DIR),
        wallet_location=str(WALLET_DIR),
        wallet_password=wallet_password,
    )
    print(f"Connected to Oracle Cloud as {DB_USER} ({DB_DSN}).")
    try:
        if not load_into(conn, data):
            sys.exit("Counts in the database are wrong.")
    finally:
        conn.close()


if __name__ == "__main__":
    main()
