
import sys
import json
from backend.app import eval_summarizer


def call_api(prompt, options, context):
    """
    Expected Input (from Promptfoo):
      A JSON object with a "vars" field that contains variables defined in dataset YAML.
    Example:
      {
        "vars": {
          "input": "Summarize pages 1–20 of Inception screenplay."
        }
      }

    Expected Output:
      A JSON object with a "output_text" field that contains the generated summary.
    """

    # Read input JSON from stdin (Promptfoo passes data here)
    print("Reading input from stdin...")
    vars = context.get("vars", "")
    print(f"Input vars: {vars}")

    try:
        screenplay_text = vars.get("screenplay_text", "")
        context_string = vars.get("context_string", "")

        if not screenplay_text:
            raise ValueError("No screenplay_text text provided to summarizer")

        # --- Call your DSPy-based summarizer ---
        summary_output = eval_summarizer(screenplay_text, context_string)

        # --- Return formatted output for Promptfoo ---}
        return {
          "output": summary_output,
        }

    except Exception as e:
        # Handle errors gracefully and return as JSON
        return {
            "output": "",
            "error": str(e)
        }

