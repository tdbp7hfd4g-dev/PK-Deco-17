#!/bin/bash
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then
  echo "Brak Python 3. Zainstaluj Python 3 lub otwórz dist/index.html."
  read -r -p "Naciśnij Enter, aby zamknąć."
  exit 1
fi
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist &
pid=$!
trap 'kill "$pid" 2>/dev/null || true' EXIT
trap 'exit 0' INT TERM
for ((i=0;i<50;i++)); do
  if ! kill -0 "$pid" 2>/dev/null; then
    echo "Nie można uruchomić serwera. Zamknij poprzednią wersję PK Deco."
    read -r -p "Naciśnij Enter, aby zamknąć."
    exit 1
  fi
  if curl -fsS http://127.0.0.1:8000/index.html >/dev/null 2>&1; then
    sleep 0.3
    kill -0 "$pid" 2>/dev/null || exit 1
    open http://127.0.0.1:8000/
    echo "PK Deco uruchomiony. Zatrzymanie: Control+C."
    wait "$pid"
    exit $?
  fi
  sleep 0.2
done
echo "Serwer nie odpowiada."
exit 1
