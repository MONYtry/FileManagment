import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "credentials.db")

def load_database():
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS credentials (
            username STRING,
            password STRING)
        """)

def searchForUser(username: str):
    with sqlite3.connect(DB_PATH) as conn:
        # Select FROM ort beschreibt von wo genommen werden soll. Die 1 steht dafür das eine 1 oder 0 returned wird
        # Limit 1 bedeutet max eins finden und zurückgeben
        # Where username sagt nur die Spalte username danach den placeholder 
        result = conn.execute("""
                SELECT 1 FROM credentials
                WHERE username = ?
                LIMIT 1
            """, (username,)).fetchall()
    return result

def registerUser(username: str, password: str):
    if searchForUser(username):
        print("Existiert bereits!")
        return False
    
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
        INSERT INTO credentials (username, password)
        VALUES(?, ?)
        """, (str(username), (str(password))))
    print("Wurde erfolgreich in die Datenbank eingesetzt!")
    return True


def loginUsr(username: str, password: str):
    if not searchForUser(username):
        print("Account existiert nicht")
        return

    with sqlite3.connect(DB_PATH) as conn:
        result = conn.execute("""
            SELECT username, password
            FROM credentials
            WHERE username = ?
        """, (username,))

        user = result.fetchone()

        if user is None:
            print("Account nicht gefunden")
            return

        db_username, db_password = user

        if password == db_password:
            print("Login erfolgreich!")
        else:
            print("Falsches Passwort!")
