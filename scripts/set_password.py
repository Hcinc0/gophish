#!/usr/bin/env python3
"""Reset a Gophish user's password in the local SQLite database."""

import argparse
import getpass
import shutil
import sqlite3
import sys
from datetime import datetime, timezone
from pathlib import Path

try:
    import bcrypt
except ImportError:
    sys.exit(
        "[gophish] Python bcrypt is not installed. On Debian/Ubuntu run:\n"
        "  apt update && apt install -y python3-bcrypt"
    )


PROJECT_ROOT = Path(__file__).resolve().parent.parent
DATABASE_PATH = PROJECT_ROOT / "gophish.db"


def parse_arguments():
    parser = argparse.ArgumentParser(
        description="Set a new password for a Gophish user."
    )
    parser.add_argument("username", help="Existing Gophish username")
    parser.add_argument(
        "password",
        nargs="?",
        help="New password. Omit this argument to enter it securely.",
    )
    return parser.parse_args()


def read_password(argument_password):
    if argument_password is not None:
        return argument_password

    password = getpass.getpass("New password: ")
    confirmation = getpass.getpass("Confirm new password: ")
    if password != confirmation:
        sys.exit("[gophish] Passwords do not match.")
    return password


def validate_password(password):
    if len(password) < 12:
        sys.exit("[gophish] Password must contain at least 12 characters.")


def create_backup():
    timestamp = datetime.now(timezone.utc).strftime("%Y%m%d-%H%M%S-UTC")
    backup_path = DATABASE_PATH.with_name(f"gophish.db.backup-{timestamp}")
    shutil.copy2(DATABASE_PATH, backup_path)
    return backup_path


def update_password(username, password):
    password_hash = bcrypt.hashpw(
        password.encode("utf-8"), bcrypt.gensalt(rounds=12)
    ).decode("utf-8")

    connection = sqlite3.connect(DATABASE_PATH, timeout=15)
    try:
        cursor = connection.execute(
            """
            UPDATE users
            SET hash = ?, password_change_required = 0, account_locked = 0
            WHERE username = ?
            """,
            (password_hash, username),
        )
        if cursor.rowcount != 1:
            connection.rollback()
            sys.exit(f"[gophish] User '{username}' was not found.")
        connection.commit()
    finally:
        connection.close()


def main():
    arguments = parse_arguments()
    if not DATABASE_PATH.is_file():
        sys.exit(f"[gophish] Database not found: {DATABASE_PATH}")

    password = read_password(arguments.password)
    validate_password(password)
    backup_path = create_backup()
    update_password(arguments.username, password)

    print(f"[gophish] Password updated for user '{arguments.username}'.")
    print(f"[gophish] Database backup: {backup_path}")


if __name__ == "__main__":
    main()
