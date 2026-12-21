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
    

def add_credentials_to_database(username: str, password: str):
    if searchForUser(username):
        print("Existiert bereits!")
        return
    
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute("""
        INSERT INTO credentials (username, password)
        VALUES(?, ?)
        """, (str(username), (str(password))))
    print("Wurde erfolgreich in die Datenbank eingesetzt!")

load_database()



