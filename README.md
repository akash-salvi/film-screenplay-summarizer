# 🎬 Film Screenplay Summarizer

A modern, AI-powered web application that analyzes and summarizes film screenplays using DSPy and OpenAI. Upload a screenplay PDF, select specific page ranges, and get intelligent summaries with confidence scoring.

![Film Screenplay Summarizer](https://img.shields.io/badge/React-19.1.1-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1.14-cyan) ![DSPy](https://img.shields.io/badge/DSPy-2.5.52-orange) ![Flask](https://img.shields.io/badge/Flask-3.0.0-green)

<img width="1006" height="902" alt="image" src="https://github.com/user-attachments/assets/3ea26512-a659-43c9-8111-cc543343ffde" />

## ✨ Features

- 📄 **PDF Upload**: Drag-and-drop or click to upload screenplay PDFs
- 📖 **Page Range Selection**: Choose specific sections to analyze (e.g., "First 20 pages", "Pages 21-40", or custom ranges)
- 🤖 **AI-Powered Summaries**: Uses DSPy with OpenAI to generate concise, intelligent summaries
- 🔗 **Context-Aware Summaries**: Optional toggle to include previous summary context for narrative continuity
- 📊 **Confidence Scoring**: Multi-metric analysis including:
  - Character coverage
  - Plot coherence
  - Event completeness
  - Overall summary quality
- 📜 **Summary History**: Keep track of multiple summaries with a scrollable history
- 🎨 **Cinematic UI**: Modern, responsive design with smooth animations
- 🌙 **Dark Theme**: Easy on the eyes for long reading sessions

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS 4** - Styling
- **Axios** - HTTP client
- **Lucide React** - Icon library

### Backend
- **Python 3.9+** - Runtime
- **Flask** - Web framework
- **DSPy** - AI/LLM programming framework
- **OpenAI API** - Language model
- **PyPDF2** - PDF text extraction

## 📋 Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.9+
- **OpenAI API Key** ([Get one here](https://platform.openai.com/api-keys))

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
cd film-screenplay-summarizer
```

### 2. Frontend Setup

```bash
# Install dependencies
npm install

# Create environment file (optional)
# The app defaults to http://localhost:5000 for the API
echo "VITE_API_URL=http://localhost:5000" > .env
```

### 3. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
# venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file with your OpenAI API key
echo "OPENAI_API_KEY=your_openai_api_key_here" > .env
```

**Important:** Replace `your_openai_api_key_here` with your actual OpenAI API key.

## 🎯 Running the Application

You'll need two terminal windows/tabs:

### Terminal 1: Start the Backend

```bash
cd backend
source venv/bin/activate  # or venv\Scripts\activate on Windows
python app.py
```

The Flask backend will start on `http://localhost:5000`

### Terminal 2: Start the Frontend

```bash
# From the project root
npm run dev
```

The React app will start on `http://localhost:5173` (or another port if 5173 is busy)

## 📖 Usage

1. **Upload a Screenplay**
   - Drag and drop a PDF file onto the upload area, or click to browse
   - Only PDF files are accepted

2. **Select Page Range**
   - Use quick select buttons: "First 20", "Pages 21-40", or "Custom Range"
   - Or manually enter start and end page numbers

3. **Enable Context (Optional)**
   - After generating your first summary, a "Include Previous Context" toggle will appear
   - Enable it to have the next summary reference the previous one for narrative continuity
   - Perfect for sequential page ranges (e.g., pages 1-20, then 21-40)

4. **Generate Summary**
   - Click "Generate Summary" button
   - Wait for the AI analysis (typically 10-30 seconds)

5. **Review Results**
   - Read the comprehensive summary
   - View main characters, tone, and key events
   - Check the confidence score and metrics
   - Look for the "Context-Aware" badge if context was used

6. **Explore History**
   - Previous summaries are saved in the history panel
   - Click any history item to view it again
   - Clear history with the "Clear All" button

## 🎨 UI Features

### Modern Design Elements
- **Gradient backgrounds** with subtle animations
- **Smooth transitions** on all interactive elements
- **Responsive layout** that works on all screen sizes
- **Custom scrollbars** with themed styling
- **Loading states** with animated spinners
- **Error handling** with clear, user-friendly messages

### Color Scheme
- **Primary**: Amber/Gold tones (cinematic feel)
- **Background**: Dark slate grays
- **Accents**: Blue, purple, green for different sections
- **Status colors**: Green for success, red for errors

## 🔧 Configuration

### Environment Variables

**Frontend** (`.env`):
```env
VITE_API_URL=http://localhost:5000
```

**Backend** (`backend/.env`):
```env
OPENAI_API_KEY=your_openai_api_key_here
```

### Customization

- **Change AI Model**: Edit `backend/app.py`, line 13
  ```python
  lm = dspy.LM('openai/gpt-4o-mini', api_key=os.getenv('OPENAI_API_KEY'))
  ```
  Options: `gpt-4o-mini`, `gpt-4o`, `gpt-4-turbo`, etc.

- **Adjust Summary Length**: Modify the `ScreenplaySummarizer` signature in `backend/app.py`

- **Change Port**: 
  - Backend: Edit last line of `backend/app.py`
  - Frontend: Use `--port` flag: `npm run dev -- --port 3000`

## 📁 Project Structure

```
film-screenplay-summarizer/
├── backend/
│   ├── app.py                 # Flask API server
│   ├── requirements.txt       # Python dependencies
│   └── .env                   # Environment variables (create this)
├── src/
│   ├── components/
│   │   ├── FileUpload.jsx     # File upload component
│   │   ├── PageRangeInput.jsx # Page range selector
│   │   ├── SummaryDisplay.jsx # Summary results display
│   │   ├── ConfidenceScore.jsx# Confidence metrics
│   │   ├── SummaryHistory.jsx # History panel
│   │   └── LoadingSpinner.jsx # Loading animation
│   ├── App.jsx                # Main app component
│   ├── index.css              # Global styles
│   └── main.jsx               # React entry point
├── package.json               # Node dependencies
├── vite.config.js             # Vite configuration
└── README.md                  # This file
```

## 🐛 Troubleshooting

### Backend won't start
- Ensure Python 3.9+ is installed: `python --version`
- Check virtual environment is activated
- Verify OpenAI API key is set in `backend/.env`
- Install dependencies: `pip install -r backend/requirements.txt`

### Frontend can't connect to backend
- Verify backend is running on port 5000
- Check browser console for CORS errors
- Ensure `VITE_API_URL` is correct (or remove it to use default)

### PDF not uploading
- Ensure file is a valid PDF
- Check file size (large files may take longer)
- Verify backend has read permissions

### Low confidence scores
- This is normal for some screenplay sections
- Scores below 60% may indicate:
  - Limited dialogue or action in selected pages
  - Complex narrative structure
  - Technical formatting issues in PDF

## 🔒 Security Notes

- **Never commit** your `.env` files with API keys
- Keep your OpenAI API key secure
- Monitor your OpenAI usage to avoid unexpected charges
- Consider implementing rate limiting for production use

## 📝 API Endpoints

### `GET /health`
Health check endpoint
- **Response**: `{ "status": "healthy", "message": "Backend is running" }`

### `POST /summarize`
Generate screenplay summary
- **Content-Type**: `multipart/form-data`
- **Parameters**:
  - `file`: PDF file (required)
  - `start_page`: Integer (default: 1)
  - `end_page`: Integer (default: 20)
  - `previous_summary`: String (optional) - Previous summary for context
  - `previous_page_range`: String (optional) - Previous page range
- **Response**:
  ```json
  {
    "success": true,
    "summary": "...",
    "main_characters": "...",
    "key_events": "...",
    "tone": "...",
    "page_range": "Pages 1-20",
    "total_pages": 120,
    "confidence_score": 85.5,
    "confidence_metrics": { ... },
    "had_context": false
  }
  ```

## 🚀 Building for Production

### Frontend
```bash
npm run build
```
Output will be in the `dist/` directory.

### Backend
For production deployment, consider:
- Using **Gunicorn** instead of Flask's dev server
- Implementing **rate limiting** and **authentication**
- Setting up **environment-specific** configurations
- Using a **process manager** like PM2 or Supervisor

## 📄 License

This project is provided as-is for educational and personal use.

## 🤝 Contributing

This is a demonstration project. Feel free to fork and customize for your needs!

## 💡 Tips

- **Start with smaller page ranges** (10-20 pages) for faster processing
- **Review confidence scores** to gauge summary quality
- **Use history feature** to compare different sections
- **Enable context mode** when analyzing sequential sections for better narrative continuity
- **Analyze screenplays in order** (pages 1-20, then 21-40, etc.) to get the most from context-aware summaries
- **Experiment with different models** for varying quality/cost tradeoffs

## 🙏 Acknowledgments

- Built with [DSPy](https://github.com/stanfordnlp/dspy) by Stanford NLP
- Powered by [OpenAI](https://openai.com/)
- Icons by [Lucide](https://lucide.dev/)

---

**Happy Screenplay Analyzing!** 🎬✨
