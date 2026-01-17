@echo off
echo Starting CyberGuardX...

start "CyberGuardX Backend" cmd /k "cd backend && venv\Scripts\python -m uvicorn main:app --reload --host 0.0.0.0 --port 8000"
start "CyberGuardX Frontend" cmd /k "cd frontend && npm run dev"

echo Services started!
echo Frontend: http://localhost:5173
echo Backend: http://localhost:8000
