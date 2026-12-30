"""Lightweight zero-dependency local server for Milind Raj Vardhan's portfolio."""

from __future__ import annotations

import argparse
import functools
import http.server
import os
import socket
import threading
import time
import webbrowser

BASE_DIR = os.path.dirname(os.path.abspath(__file__))


class PortfolioRequestHandler(http.server.SimpleHTTPRequestHandler):
    """Static file handler with reliable MIME types for all web assets."""

    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".html": "text/html; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".js": "application/javascript; charset=utf-8",
        ".mjs": "application/javascript; charset=utf-8",
        ".json": "application/json; charset=utf-8",
        ".svg": "image/svg+xml",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
    }

    def end_headers(self) -> None:
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def _pick_available_port(preferred: int, host: str) -> int:
    check_host = "127.0.0.1" if host == "0.0.0.0" else host
    for candidate in range(preferred, preferred + 20):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
            if probe.connect_ex((check_host, candidate)) == 0:
                continue
        try:
            with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as binder:
                binder.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
                binder.bind((host, candidate))
                return candidate
        except OSError:
            continue
    return preferred


def _open_browser_soon(url: str) -> None:
    def _launch() -> None:
        time.sleep(0.6)
        try:
            webbrowser.open(url)
        except Exception:
            pass

    threading.Thread(target=_launch, daemon=True).start()


def main() -> None:
    parser = argparse.ArgumentParser(description="MRV Portfolio Local Server")
    parser.add_argument(
        "--open",
        action="store_true",
        help="Open the portfolio automatically in the default browser",
    )
    parser.add_argument(
        "--auto-port",
        action="store_true",
        help="Automatically choose the next free port if PORT is busy",
    )
    args, _ = parser.parse_known_args()

    preferred_port = int(os.environ.get("PORT", "8080"))
    host = "0.0.0.0" if os.environ.get("K_SERVICE") else "127.0.0.1"
    port = _pick_available_port(preferred_port, host) if args.auto_port else preferred_port

    handler = functools.partial(PortfolioRequestHandler, directory=BASE_DIR)
    server = ReusableThreadingHTTPServer((host, port), handler)

    url = f"http://localhost:{port}"
    print(f"Portfolio server running at {url}")
    print(f"  Main Portfolio       : {url}/index.html")
    print(f"  Summary Sheet        : {url}/summary.html")
    print(f"  Marriage Bureau Demo : {url}/marriage-bureau.html")
    print("Press Ctrl+C to stop the server.")

    if args.open:
        _open_browser_soon(url)

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
