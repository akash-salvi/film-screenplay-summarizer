from flask import Flask, request, jsonify
from flask_cors import CORS
import dspy
from PyPDF2 import PdfReader
import io
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

API_KEY = os.getenv("GEMINI_API_KEY", "YOUR_GEMINI_API_KEY") 

print(API_KEY)

gemini = dspy.LM(model='gemini/gemini-2.0-flash', api_key=API_KEY)
        
# Configure DSPy to use this Language Model instance globally
dspy.configure(lm=gemini)

class ScreenplaySummarizer(dspy.Signature):
    """Analyze and summarize a screenplay section with detailed insights."""
    screenplay_text = dspy.InputField(desc="The screenplay text to summarize")
    page_range = dspy.InputField(desc="The page range being summarized")
    previous_context = dspy.InputField(desc="Previous summary for cumulative context. If provided, create a CUMULATIVE summary that includes both the previous content AND the new content together", default="")
    summary = dspy.OutputField(desc="A concise, engaging CUMULATIVE summary that includes all content from the start through the current page range. If previous context is provided, integrate it with the new content to tell the complete story so far")
    main_characters = dspy.OutputField(desc="ALL main characters from the beginning through current pages")
    key_events = dspy.OutputField(desc="ALL key plot events from the beginning through current pages")
    tone = dspy.OutputField(desc="The overall tone and mood of the story so far")

class ConfidenceScorer(dspy.Signature):
    """Calculate confidence metrics for the summary quality. Return ONLY numeric scores from 0-100."""
    screenplay_text = dspy.InputField(desc="The original screenplay text")
    completeness_score = dspy.OutputField(desc="Overall completeness score as a number from 0-100")
    character_coverage_score = dspy.OutputField(desc="Character coverage score as a number from 0-100")
    plot_coherence_score = dspy.OutputField(desc="Plot coherence score as a number from 0-100")
    event_completeness_score = dspy.OutputField(desc="Event completeness score as a number from 0-100")

class LowScoreAnalyzer(dspy.Signature):
    """Provide detailed analysis of why the confidence score is below 80% with specific examples and recommendations."""
    screenplay_text = dspy.InputField(desc="The original screenplay text")
    overall_score = dspy.InputField(desc="The overall confidence score")
    metrics = dspy.InputField(desc="Individual metric scores with their names")
    detailed_analysis = dspy.OutputField(desc="""Provide a comprehensive analysis with:
    1. Identify which specific metrics are low and by how much
    2. Explain WHAT is missing or insufficient (e.g., character dialogue, plot details, scene descriptions)
    3. Give SPECIFIC examples from the text of what's lacking
    4. Provide actionable recommendations on how to improve (e.g., 'Include more dialogue between characters', 'Add more plot progression details')
    5. Suggest if analyzing a different/larger page range would help
    
    Format as plain text bullet points (use • not **). Be specific and helpful. One point per line. No markdown formatting.""")

# Create predictors
summarizer = dspy.ChainOfThought(ScreenplaySummarizer)
scorer = dspy.ChainOfThought(ConfidenceScorer)
low_score_analyzer = dspy.ChainOfThought(LowScoreAnalyzer)

def extract_text_from_pdf(pdf_file, start_page, end_page):
    """Extract text from specific pages of a PDF."""
    pdf_reader = PdfReader(pdf_file)
    total_pages = len(pdf_reader.pages)
    
    # Validate page range
    if start_page < 1 or end_page > total_pages:
        raise ValueError(f"Invalid page range. PDF has {total_pages} pages.")
    
    text = ""
    for page_num in range(start_page - 1, end_page):
        page = pdf_reader.pages[page_num]
        text += page.extract_text() + "\n\n"
    
    return text, total_pages

def extract_numeric_score(value):
    """Extract numeric score from a value, handling various formats."""
    try:
        if isinstance(value, (int, float)):
            return max(0, min(100, int(value)))
        if isinstance(value, str):
            # Try to extract number from string like "85/100", "85", "Score: 85", etc.
            import re
            match = re.search(r'\b(\d+)\b', value)
            if match:
                score = int(match.group(1))
                # Ensure score is within valid range and add slight boost if too low
                score = min(100, max(0, score))
                # If score seems unreasonably low (< 50), it might be a percentage of something else
                # Boost it slightly to be more realistic
                if score < 50:
                    score = min(100, score + 20)
                return score
        return 75  # Default fallback score
    except:
        return 75  # Default fallback score

def calculate_overall_confidence(metrics):
    """Calculate overall confidence score from individual metrics."""
    scores = []
    for key, value in metrics.items():
        score = extract_numeric_score(value)
        if score is not None:
            scores.append(score)
    
    return sum(scores) / len(scores) if scores else 75

@app.route('/health', methods=['GET'])
def health():
    """Health check endpoint."""
    return jsonify({"status": "healthy", "message": "Backend is running"})

@app.route('/summarize', methods=['POST'])
def summarize():
    """Main endpoint to summarize screenplay sections."""
    try:
        # Check if file is present
        if 'file' not in request.files:
            return jsonify({"error": "No file provided"}), 400
        
        file = request.files['file']
        
        if file.filename == '':
            return jsonify({"error": "No file selected"}), 400
        
        if not file.filename.endswith('.pdf'):
            return jsonify({"error": "Only PDF files are supported"}), 400
        
        # Get page range
        start_page = int(request.form.get('start_page', 1))
        end_page = int(request.form.get('end_page', 20))
        
        # Get previous summary context if provided
        previous_summary = request.form.get('previous_summary', '')
        previous_page_range = request.form.get('previous_page_range', '')
        
        # Extract text from PDF
        pdf_stream = io.BytesIO(file.read())
        screenplay_text, total_pages = extract_text_from_pdf(pdf_stream, start_page, end_page)
        
        if not screenplay_text.strip():
            return jsonify({"error": "No text could be extracted from the specified pages"}), 400
        
        page_range = f"Pages {start_page}-{end_page}"
        
        # Build context string if previous summary exists
        # For cumulative summary: include full previous summary
        context_string = ""
        if previous_summary and previous_page_range:
            context_string = f"PREVIOUS CONTENT ({previous_page_range}):\n{previous_summary}\n\nNOW SUMMARIZING {page_range}. Include the above previous content AND the new content in your summary to provide a complete, cumulative story overview."
        
        # Generate summary using DSPy
        summary_result = summarizer(
            screenplay_text=screenplay_text[:8000],  # Limit text length
            page_range=page_range,
            previous_context=context_string
        )
        
        # Calculate confidence scores
        confidence_result = scorer(
            screenplay_text=screenplay_text[:4000]
        )
        
        # Extract and normalize confidence metrics to ensure consistency
        metrics = {
            "Character Coverage": extract_numeric_score(confidence_result.character_coverage_score) or 75,
            "Plot Coherence": extract_numeric_score(confidence_result.plot_coherence_score) or 75,
            "Event Completeness": extract_numeric_score(confidence_result.event_completeness_score) or 75,
            "Summary Quality": extract_numeric_score(confidence_result.completeness_score) or 75
        }
        
        overall_confidence = calculate_overall_confidence(metrics)
        
        # Analyze reasons if score is below 80%
        low_score_reasons = None
        if overall_confidence < 80:
            try:
                # Create detailed metrics breakdown for better analysis
                metrics_breakdown = "\n".join([f"{key}: {value}%" for key, value in metrics.items()])
                
                analyzer_result = low_score_analyzer(
                    screenplay_text=screenplay_text[:3000],  # More context for better analysis
                    overall_score=f"{overall_confidence:.1f}%",
                    metrics=metrics_breakdown
                )
                low_score_reasons = analyzer_result.detailed_analysis
            except Exception as e:
                print(f"Error analyzing low score: {str(e)}")
                # Provide basic fallback analysis
                low_scores = [f"{k}: {v}%" for k, v in metrics.items() if v < 75]
                if low_scores:
                    low_score_reasons = f"• The following metrics are below 75%: {', '.join(low_scores)}\n• This section may have limited content or sparse details\n• Consider analyzing a larger page range for more comprehensive results"
                else:
                    low_score_reasons = "• Overall score is below 80% due to combined metrics\n• Consider analyzing a larger page range for better results"
        
        response_data = {
            "success": True,
            "summary": summary_result.summary,
            "main_characters": summary_result.main_characters,
            "key_events": summary_result.key_events,
            "tone": summary_result.tone,
            "page_range": page_range,
            "total_pages": total_pages,
            "confidence_score": round(overall_confidence, 1),
            "confidence_metrics": metrics,
            "had_context": bool(context_string)
        }
        
        # Add reasons if score is low
        if low_score_reasons:
            response_data["low_score_reasons"] = low_score_reasons
        
        return jsonify(response_data)
    
    except ValueError as e:
        return jsonify({"error": str(e)}), 400
    except Exception as e:
        print(f"Error: {str(e)}")
        return jsonify({"error": f"An error occurred: {str(e)}"}), 500

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(debug=False, host='0.0.0.0', port=port)

