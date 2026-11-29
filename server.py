#!/usr/bin/env python3
"""
Staywell Full-Stack Web Server
Serves the Staywell static frontend and provides REST API endpoints
for enquiries, package configuration, and health checks backed by SQLite.
"""

import json
import mimetypes
import os
import re
import sqlite3
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "data"
DB_PATH = DATA_DIR / "staywell.db"
HOST = os.environ.get("STAYWELL_HOST", "127.0.0.1")
PORT = int(os.environ.get("STAYWELL_PORT", "8080"))


def init_db() -> None:
    """Initialize SQLite database for customer and institutional enquiries."""
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(DB_PATH) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS enquiries (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                phone TEXT NOT NULL,
                enquiry_type TEXT NOT NULL,
                selected_package TEXT,
                band_quantity INTEGER DEFAULT 1,
                message TEXT NOT NULL,
                created_at TEXT NOT NULL
            )
            """
        )
        conn.commit()


def validate_enquiry(payload: dict) -> tuple[bool, str]:
    """Validate incoming enquiry payload."""
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip()
    phone = (payload.get("phone") or "").strip()
    enquiry_type = (payload.get("enquiryType") or "").strip()
    message = (payload.get("message") or "").strip()

    if len(name) < 2:
        return False, "Please enter your full name (at least 2 characters)."
    if not re.match(r"^[^@\s]+@[^@\s]+\.[^@\s]+$", email):
        return False, "Please provide a valid email address."
    digits = re.sub(r"\D", "", phone)
    if len(digits) < 7 or len(digits) > 15:
        return False, "Please provide a valid phone number (7–15 digits)."
    allowed_types = {
        "Individual Customer",
        "Institutional Partnership",
        "Bulk Order",
        "General Enquiry",
    }
    if enquiry_type not in allowed_types:
        return False, "Please select a valid enquiry type."
    if len(message) < 5:
        return False, "Please include a short message about your requirements."
    return True, ""


class StaywellHandler(SimpleHTTPRequestHandler):
    """HTTP handler for serving Staywell static files and JSON API endpoints."""

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(BASE_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def _send_json(self, status: int, data: dict) -> None:
        body = json.dumps(data).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok", "service": "staywell"})
            return

        if parsed.path == "/api/enquiries":
            with sqlite3.connect(DB_PATH) as conn:
                conn.row_factory = sqlite3.Row
                rows = conn.execute(
                    "SELECT id, enquiry_type, selected_package, band_quantity, created_at "
                    "FROM enquiries ORDER BY id DESC LIMIT 20"
                ).fetchall()
            self._send_json(
                HTTPStatus.OK,
                {"count": len(rows), "recent": [dict(r) for r in rows]},
            )
            return

        # Serve index.html for root
        if parsed.path == "/":
            self.path = "/index.html"

        # Prevent directory listing or access to server/db files
        clean_path = parsed.path.lstrip("/")
        if clean_path.startswith(("data/", "server.py")) or clean_path.endswith(".db"):
            self._send_json(HTTPStatus.FORBIDDEN, {"error": "Access denied"})
            return

        return super().do_GET()

    def do_POST(self) -> None:
        parsed = urlparse(self.path)
        if parsed.path != "/api/enquiries":
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "Endpoint not found"})
            return

        try:
            length = int(self.headers.get("Content-Length", "0"))
            raw = self.rfile.read(min(length, 65536))
            payload = json.loads(raw.decode("utf-8"))
        except (ValueError, UnicodeDecodeError):
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": "Invalid JSON payload."})
            return

        ok, err = validate_enquiry(payload)
        if not ok:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": err})
            return

        created_at = datetime.now(timezone.utc).isoformat()
        try:
            qty = max(1, min(10000, int(payload.get("bandQuantity") or 1)))
        except (TypeError, ValueError):
            qty = 1

        with sqlite3.connect(DB_PATH) as conn:
            cursor = conn.execute(
                """
                INSERT INTO enquiries
                (name, email, phone, enquiry_type, selected_package, band_quantity, message, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    payload["name"].strip(),
                    payload["email"].strip(),
                    payload["phone"].strip(),
                    payload["enquiryType"].strip(),
                    (payload.get("selectedPackage") or "").strip(),
                    qty,
                    payload["message"].strip(),
                    created_at,
                ),
            )
            conn.commit()
            enquiry_id = cursor.lastrowid

        self._send_json(
            HTTPStatus.CREATED,
            {
                "ok": True,
                "referenceId": f"SW-{enquiry_id:04d}",
                "message": "Thank you for contacting Staywell. Our caregiver support team will reach out shortly via call or WhatsApp.",
                "createdAt": created_at,
            },
        )


def main() -> None:
    mimetypes.add_type("application/javascript", ".js")
    mimetypes.add_type("text/css", ".css")
    init_db()
    server = ThreadingHTTPServer((HOST, PORT), StaywellHandler)
    print(f"Staywell server listening at http://{HOST}:{PORT}")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down Staywell server.")
        server.server_close()


if __name__ == "__main__":
    main()
