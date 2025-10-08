#!/bin/bash

# Film Screenplay Summarizer - Backend Setup Script
# This script sets up the Python backend environment

echo "🎬 Film Screenplay Summarizer - Backend Setup"
echo "=============================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Error: Python 3 is not installed."
    echo "Please install Python 3.9 or higher from https://www.python.org/downloads/"
    exit 1
fi

# Check Python version
PYTHON_VERSION=$(python3 --version | cut -d ' ' -f 2)
echo "✓ Found Python $PYTHON_VERSION"

# Create virtual environment
echo ""
echo "📦 Creating virtual environment..."
python3 -m venv venv

# Activate virtual environment
echo "✓ Virtual environment created"
echo ""
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "✓ Virtual environment activated"
echo ""
echo "📥 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt

# Check if .env file exists
if [ ! -f .env ]; then
    echo ""
    echo "⚙️  Creating .env file..."
    echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
    echo "✓ Created .env file"
    echo ""
    echo "⚠️  IMPORTANT: Please edit backend/.env and add your OpenAI API key!"
    echo "   You can get an API key from: https://platform.openai.com/api-keys"
else
    echo ""
    echo "✓ .env file already exists"
fi

echo ""
echo "✅ Backend setup complete!"
echo ""
echo "To start the backend server:"
echo "  1. cd backend"
echo "  2. source venv/bin/activate"
echo "  3. python app.py"
echo ""

