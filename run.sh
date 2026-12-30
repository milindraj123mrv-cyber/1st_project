#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "$0")"

echo "============================================"
echo "  MRV Portfolio - One-Click Local Launcher"
echo "============================================"
echo

if command -v python3 >/dev/null 2>&1; then
  PY=python3
elif command -v python >/dev/null 2>&1; then
  PY=python
else
  PY=""
fi

if [ -n "$PY" ]; then
  echo "Starting local server... Your default browser will open automatically."
  echo "Press Ctrl+C to stop the server."
  echo
  exec "$PY" server.py --open --auto-port
fi

echo "[INFO] Python 3 is not installed. Opening index.html directly in your browser..."
if command -v open >/dev/null 2>&1; then
  open "$(pwd)/index.html"
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open "$(pwd)/index.html"
else
  echo "Open this file in any browser: $(pwd)/index.html"
  exit 1
fi
