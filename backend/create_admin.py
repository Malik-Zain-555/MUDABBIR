"""Create the first admin, or make an existing account an admin.

    uv run python create_admin.py

Uses the database from backend/.env. There is no web route that can do this.
Running it for an existing email also replaces that account's password.
"""

from getpass import getpass

from main import check_email, check_new_password, password_hash, pool


def save_admin(name: str, email: str, password: str):
    email = check_email(email)
    hashed = password_hash.hash(check_new_password(password))
    with pool.acquire() as connection, connection.cursor() as cursor:
        cursor.execute("DELETE FROM email_verification WHERE userId IN "
                       "(SELECT userId FROM users WHERE email = :email)", email=email)
        cursor.execute(
            "UPDATE users SET role = 'ADMIN', accountStatus = 'ACTIVE', password = :password, "
            "authProvider = 'LOCAL' WHERE email = :email",
            password=hashed, email=email,
        )
        if cursor.rowcount == 0:
            cursor.execute(
                "INSERT INTO users (userName, email, password, role, accountStatus, authProvider) "
                "VALUES (:userName, :email, :password, 'ADMIN', 'ACTIVE', 'LOCAL')",
                userName=name.strip() or "Admin", email=email, password=hashed,
            )
        connection.commit()


if __name__ == "__main__":
    address = input("Admin email: ")
    full_name = input("Full name (used only for a new account): ")
    secret = getpass("Password (8+ characters, a letter and a number): ")
    if secret != getpass("Repeat password: "):
        raise SystemExit("The passwords don't match.")
    try:
        save_admin(full_name, address, secret)
    except ValueError as e:
        raise SystemExit(str(e))
    print(f"{address.strip().lower()} is now an admin.")
