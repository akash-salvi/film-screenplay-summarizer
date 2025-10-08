from flask import Flask, jsonify
from flask_cors import CORS
import os

# Initialize Flask app
app = Flask(__name__)
CORS(app)

def handler(request):
    """Health check endpoint for Vercel serverless function."""
    try:
        # Check if API key is configured
        api_key_configured = bool(os.getenv("GEMINI_API_KEY"))
        
        return jsonify({
            "status": "healthy",
            "message": "Backend is running",
            "api_key_configured": api_key_configured,
            "timestamp": "2024-01-01T00:00:00Z"
        })
    except Exception as e:
        return jsonify({
            "status": "error",
            "message": str(e)
        }), 500

# For Vercel serverless functions
if __name__ == '__main__':
    app.run(debug=False)
