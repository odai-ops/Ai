# Voice LLM Assistant

A simple SmartMethods-style AI voice assistant:

**Audio/voice input → Speech-to-Text → Cohere LLM → Text-to-Speech**

## Features

- English and Arabic voice input.
- Browser Speech Recognition for speech-to-text.
- Cohere Command A+ for the LLM response.
- Browser Speech Synthesis for text-to-speech.
- Manual text input as a fallback.
- API key stays on the Python backend and is not placed in JavaScript.
- Ready to upload to GitHub.

## Project structure

```text
voice-llm-assistant/
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
├── templates/
│   └── index.html
└── static/
    ├── app.js
    └── style.css
```

## 1. Install Python

Use Python 3.11+.

Check:

```powershell
python --version
```

## 2. Open the project

```powershell
cd voice-llm-assistant
```

## 3. Create a virtual environment

Windows PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, use:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
.\.venv\Scripts\Activate.ps1
```

## 4. Install packages

```powershell
python -m pip install -r requirements.txt
```

## 5. Create your Cohere API key

Create an API key from the Cohere dashboard, then copy `.env.example` to `.env`.

PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `.env` and replace:

```text
COHERE_API_KEY=put_your_cohere_api_key_here
```

with your real key.

Do NOT upload `.env` to GitHub.

## 6. Run the project

```powershell
python app.py
```

Open:

```text
http://127.0.0.1:5000
```

Allow microphone access.

## 7. Test

### English

Select English → click Start Speaking → say:

> What is artificial intelligence?

The browser converts speech to text, the text is sent to Cohere, and the answer is spoken automatically.

### Arabic

Select العربية → click Start Speaking → say:

> ما هو الذكاء الاصطناعي؟

The assistant responds in Arabic and reads the response aloud.

## 8. Upload to GitHub

First make sure `.env` is NOT inside the repository.

```powershell
git init
git add .
git commit -m "Initial voice LLM assistant"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/voice-llm-assistant.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username and create the repository first on GitHub.

## How the system works

```text
Microphone
    ↓
Browser Speech Recognition
    ↓
Text
    ↓
Flask /api/chat
    ↓
Cohere Command A+
    ↓
AI Text Response
    ↓
Browser Speech Synthesis
    ↓
Speaker
```

## Important security note

Never put the Cohere API key in:

- `static/app.js`
- `templates/index.html`
- GitHub
- screenshots
- README.md

The key belongs only in `.env`, which is ignored by Git.

## Troubleshooting

### Microphone does not work

Use Google Chrome or Microsoft Edge and allow microphone permission.

### "COHERE_API_KEY is missing"

Make sure `.env` exists in the same folder as `app.py` and contains a valid key.

### Cohere request fails

Check the API key and model name. The project currently uses:

```text
command-a-plus-05-2026
```

You can change it in `.env`.

### Port 5000 is busy

Change the final line in `app.py`:

```python
app.run(host="0.0.0.0", port=5001, debug=True)
```

Then open:

```text
http://127.0.0.1:5001
```
