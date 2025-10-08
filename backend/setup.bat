@echo off
REM Film Screenplay Summarizer - Backend Setup Script (Windows)
REM This script sets up the Python backend environment

echo 🎬 Film Screenplay Summarizer - Backend Setup
echo ==============================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Error: Python 3 is not installed.
    echo Please install Python 3.9 or higher from https://www.python.org/downloads/
    exit /b 1
)

REM Display Python version
for /f "tokens=2" %%i in ('python --version') do set PYTHON_VERSION=%%i
echo ✓ Found Python %PYTHON_VERSION%

REM Create virtual environment
echo.
echo 📦 Creating virtual environment...
python -m venv venv
echo ✓ Virtual environment created

REM Activate virtual environment
echo.
echo 🔧 Activating virtual environment...
call venv\Scripts\activate.bat
echo ✓ Virtual environment activated

REM Install dependencies
echo.
echo 📥 Installing Python dependencies...
python -m pip install --upgrade pip
pip install -r requirements.txt

REM Check if .env file exists
if not exist .env (
    echo.
    echo ⚙️  Creating .env file...
    echo OPENAI_API_KEY=your_openai_api_key_here > .env
    echo ✓ Created .env file
    echo.
    echo ⚠️  IMPORTANT: Please edit backend\.env and add your OpenAI API key!
    echo    You can get an API key from: https://platform.openai.com/api-keys
) else (
    echo.
    echo ✓ .env file already exists
)

echo.
echo ✅ Backend setup complete!
echo.
echo To start the backend server:
echo   1. cd backend
echo   2. venv\Scripts\activate.bat
echo   3. python app.py
echo.
pause

