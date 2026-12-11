@echo off
cd /d "%~dp0"
echo Starting Sahil Panwar Portfolio on http://localhost:8080 ...
start "" "http://localhost:8080"
python server.py 8080
