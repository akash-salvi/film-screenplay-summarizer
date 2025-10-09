# 🎬 Film Screenplay Summarizer - Backend

Flask API backend for the Film Screenplay Summarizer application.

## 🚀 **Deployment on Render.com**

### **Quick Deploy**

1. **Connect to Render**:
   - Go to [render.com](https://render.com)
   - Click "New +" → "Web Service"
   - Connect your GitHub repository

2. **Configure**:
   - **Name**: `screenplay-analyzer-backend`
   - **Environment**: `Python 3`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `python app.py`
   - **Plan**: Free

3. **Environment Variables**:
   - `GEMINI_API_KEY`: Your Gemini API key
   - `PORT`: `10000` (auto-set by Render)

4. **Deploy**: Click "Create Web Service"

### **API Endpoints**

- **Health Check**: `GET /health`
- **Summarize**: `POST /summarize`

### **Local Development**

```bash
# Install dependencies
pip install -r requirements.txt

# Set environment variables
export GEMINI_API_KEY=your_api_key_here

# Run locally
python app.py
```

### **Environment Variables**

- `GEMINI_API_KEY`: Required - Your Google Gemini API key
- `PORT`: Optional - Port number (default: 5000)

### **Dependencies**

- Flask 3.0.0
- Flask-CORS 4.0.0
- dspy-ai >=3.0.0
- PyPDF2 3.0.1
- python-dotenv 1.0.0
- gunicorn 21.2.0

### **Features**

- ✅ PDF text extraction
- ✅ AI-powered summarization
- ✅ Confidence scoring
- ✅ Cumulative summaries
- ✅ CORS enabled
- ✅ Error handling
- ✅ File size validation
