import json
import os
import re
from datetime import datetime

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(BASE_DIR, "data")
DATA_FILE = os.path.join(DATA_DIR, "orders.json")

app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 1 * 1024 * 1024
CORS(app)


@app.get("/")
def index():
    return send_from_directory(BASE_DIR, "index.html")


@app.get("/styles.css")
def styles():
    return send_from_directory(BASE_DIR, "styles.css")


@app.get("/script.js")
def script():
    return send_from_directory(BASE_DIR, "script.js")


def load_orders():
    if not os.path.exists(DATA_FILE):
        return []
    with open(DATA_FILE, "r", encoding="utf-8") as f:
        return json.load(f)


def save_orders(orders):
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(DATA_FILE, "w", encoding="utf-8") as f:
        json.dump(orders, f, ensure_ascii=False, indent=2)


def validate_order(data):
    errors = []

    name = str(data.get("name", "")).strip()
    if len(name) < 3:
        errors.append({"field": "name", "message": "Nama minimal 3 karakter."})

    email = str(data.get("email", "")).strip()
    if not re.match(r"^[^\s@]+@[^\s@]+\.[^\s@]+$", email):
        errors.append({"field": "email", "message": "Masukkan alamat email yang valid."})

    package = str(data.get("package", "")).strip()
    if package not in {"basic", "pro", "enterprise"}:
        errors.append({"field": "package", "message": "Pilihan paket tidak valid."})

    return {"name": name, "email": email, "package": package}, errors


@app.get("/api/orders")
def get_orders():
    orders = load_orders()
    return jsonify({"success": True, "data": orders})


@app.post("/api/orders")
def create_order():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify({"success": False, "error": "Format JSON tidak valid."}), 400

    clean, errors = validate_order(data)
    if errors:
        return jsonify({"success": False, "errors": errors}), 400

    orders = load_orders()
    order = {
        "id": len(orders) + 1,
        "name": clean["name"],
        "email": clean["email"],
        "package": clean["package"],
        "created_at": datetime.now().isoformat(timespec="seconds"),
    }
    orders.append(order)
    save_orders(orders)

    return jsonify({"success": True, "data": order}), 201


@app.get("/api/health")
def health():
    return jsonify({"status": "ok", "time": datetime.now().isoformat(timespec="seconds")})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)
