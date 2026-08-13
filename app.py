import os
from pathlib import Path

from flask import Flask, jsonify, render_template, request
from dotenv import load_dotenv
import cohere


# =========================================================
# Environment
# =========================================================

BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")

COHERE_API_KEY = os.getenv("COHERE_API_KEY")
COHERE_MODEL = os.getenv("COHERE_MODEL", "command-a-plus-05-2026")


# =========================================================
# Flask
# =========================================================

app = Flask(__name__)


# =========================================================
# Cohere Client
# =========================================================

if COHERE_API_KEY:
    co = cohere.ClientV2(api_key=COHERE_API_KEY)
else:
    co = None


# =========================================================
# Home Page
# =========================================================

@app.get("/")
def index():
    return render_template("index.html")


# =========================================================
# Health Check
# =========================================================

@app.get("/api/health")
def health():
    return jsonify({
        "ok": True,
        "cohere_configured": bool(COHERE_API_KEY),
        "model": COHERE_MODEL
    })


# =========================================================
# Chat API
# =========================================================

@app.post("/api/chat")
def chat():

    # Check API key
    if not COHERE_API_KEY:
        return jsonify({
            "error": "COHERE_API_KEY is missing. Add it to your .env file."
        }), 500

    # Read JSON request
    data = request.get_json(silent=True) or {}

    message = (data.get("message") or "").strip()
    language = data.get("language", "en")

    # Validate message
    if not message:
        return jsonify({
            "error": "Please provide a message."
        }), 400

    # Language instruction
    if language == "ar":
        language_instruction = (
            "Reply in Arabic because the user is speaking Arabic."
        )
    else:
        language_instruction = (
            "Reply in English because the user is speaking English."
        )

    try:

        # =================================================
        # Send request to Cohere
        # =================================================

        response = co.chat(
            model=COHERE_MODEL,
            messages=[
                {
                    "role": "system",
                    "content": (
                        "You are a helpful AI voice assistant. "
                        "Give natural, clear, and reasonably concise answers. "
                        f"{language_instruction}"
                    )
                },
                {
                    "role": "user",
                    "content": message
                }
            ]
        )

        # =================================================
        # Extract the text response
        # =================================================

        answer = None

        for item in response.message.content:

            # New Cohere responses may contain thinking items
            # and text items. We only want the text.
            if hasattr(item, "text") and item.text:
                answer = item.text
                break

        # No text found
        if not answer:
            return jsonify({
                "error": "Cohere returned a response, but no text was found.",
                "raw_response": str(response)
            }), 500

        # =================================================
        # Return AI response
        # =================================================

        return jsonify({
            "answer": answer
        })

    except Exception as exc:

        print("Cohere Error:")
        print(exc)

        return jsonify({
            "error": f"Cohere request failed: {str(exc)}"
        }), 500


# =========================================================
# Run Server
# =========================================================

if __name__ == "__main__":

    print("=" * 60)
    print("VOICE LLM ASSISTANT")
    print("=" * 60)

    if COHERE_API_KEY:
        print("✓ Cohere API key detected")
    else:
        print("✗ Cohere API key missing")

    print(f"✓ Model: {COHERE_MODEL}")
    print("✓ Server: http://127.0.0.1:5000")
    print("=" * 60)

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )