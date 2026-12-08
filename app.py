
from flask import Flask, render_template, jsonify
import sqlite3

app = Flask(__name__)

DATABASE = "coffee.db"

# Allow your GitHub Pages website to access this backend
@app.after_request
def add_cors_headers(response):
    response.headers["Access-Control-Allow-Origin"] = (
        "https://divyaroja2008-maker.github.io"
    )
    response.headers["Access-Control-Allow-Methods"] = "GET, POST, OPTIONS"
    response.headers["Access-Control-Allow-Headers"] = "Content-Type"
    return response


def get_db_connection():
    conn = sqlite3.connect(DATABASE)
    conn.row_factory = sqlite3.Row
    return conn


def initialize_database():
    conn = get_db_connection()

    conn.execute("""
        CREATE TABLE IF NOT EXISTS items (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            votes INTEGER DEFAULT 0
        )
    """)

    count = conn.execute(
        "SELECT COUNT(*) FROM items"
    ).fetchone()[0]

    if count == 0:
        items = [
            ("Cappuccino", "Rich espresso with steamed milk foam."),
            ("Latte", "Smooth coffee with creamy steamed milk."),
            ("Espresso", "Strong and bold classic coffee."),
            ("Mocha", "Delicious coffee with chocolate."),
            ("Americano", "Classic espresso with hot water.")
        ]

        conn.executemany(
            "INSERT INTO items (name, description) VALUES (?, ?)",
            items
        )

    conn.commit()
    conn.close()


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/items", methods=["GET"])
def get_items():
    conn = get_db_connection()

    items = conn.execute("""
        SELECT * FROM items
        ORDER BY votes DESC, id ASC
    """).fetchall()

    conn.close()

    return jsonify([dict(item) for item in items])


@app.route("/items/<int:item_id>/vote", methods=["POST"])
def vote_item(item_id):
    conn = get_db_connection()

    item = conn.execute(
        "SELECT * FROM items WHERE id = ?",
        (item_id,)
    ).fetchone()

    if item is None:
        conn.close()
        return jsonify({"error": "Item not found"}), 404

    conn.execute(
        "UPDATE items SET votes = votes + 1 WHERE id = ?",
        (item_id,)
    )

    conn.commit()

    updated_item = conn.execute(
        "SELECT * FROM items WHERE id = ?",
        (item_id,)
    ).fetchone()

    conn.close()

    return jsonify(dict(updated_item)), 200


initialize_database()


if __name__ == "__main__":
    app.run(debug=True)
