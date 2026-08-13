# 🎙️ Voice LLM Assistant

An AI-powered voice assistant that converts speech into text, sends the text to a Large Language Model (LLM), and converts the AI response back into speech.

The project supports **English and Arabic** and uses **Cohere** as the AI language model.

---

## 🚀 Features

* 🎙️ Speech-to-Text using the browser's Speech Recognition API
* 🤖 AI responses using Cohere LLM
* 🔊 Text-to-Speech using the browser's Speech Synthesis API
* 🌐 English and Arabic language support
* ⌨️ Manual text input
* ⚡ Flask backend
* 🎨 Modern responsive web interface
* 🔐 API key stored securely in `.env`
* 🩺 Backend health-check endpoint
* 💻 Works locally on Windows, macOS, and Linux

---

## 🧠 How It Works

```text
             🎙️ Microphone
                   │
                   ▼
        ┌─────────────────────┐
        │   Speech-to-Text    │
        │  Browser Web API    │
        └──────────┬──────────┘
                   │
                   ▼
              Text Input
                   │
                   ▼
        ┌─────────────────────┐
        │    Flask Backend    │
        │      /api/chat      │
        └──────────┬──────────┘
                   │
                   ▼
        ┌─────────────────────┐
        │     Cohere LLM      │
        │   AI Text Response  │
        └──────────┬──────────┘
                   │
                   ▼
             AI Response
                   │
                   ▼
        ┌─────────────────────┐
        │   Text-to-Speech    │
        │  Browser Web API    │
        └──────────┬──────────┘
                   │
                   ▼
                🔊 Voice
```

---

## 🛠️ Technologies

| Technology           | Purpose                 |
| -------------------- | ----------------------- |
| Python               | Backend programming     |
| Flask                | Web server and REST API |
| Cohere               | Large Language Model    |
| HTML5                | Web structure           |
| CSS3                 | User interface          |
| JavaScript           | Frontend functionality  |
| Web Speech API       | Speech-to-Text          |
| Speech Synthesis API | Text-to-Speech          |
| python-dotenv        | Environment variables   |

---

## 📁 Project Structure

```text
voice-llm-assistant/
│
├── app.py
├── requirements.txt
├── .env.example
├── .gitignore
├── README.md
│
├── templates/
│   └── index.html
│
└── static/
    ├── app.js
    └── style.css
```

---

# ⚙️ Installation

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/voice-llm-assistant.git
cd voice-llm-assistant
```

---

## 2. Create a Virtual Environment

### Windows

```powershell
python -m venv .venv
```

Activate it:

```powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks the activation:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then:

```powershell
.\.venv\Scripts\Activate.ps1
```

### macOS / Linux

```bash
python3 -m venv .venv
source .venv/bin/activate
```

---

## 3. Install Dependencies

```bash
python -m pip install -r requirements.txt
```

---

# 🔑 Configure Cohere API

Create a `.env` file in the project root.

You can copy the example:

### Windows PowerShell

```powershell
Copy-Item .env.example .env
```

### macOS / Linux

```bash
cp .env.example .env
```

Then open `.env`:

```env
COHERE_API_KEY=YOUR_COHERE_API_KEY
COHERE_MODEL=command-a-plus-05-2026
```

Replace `YOUR_COHERE_API_KEY` with your actual Cohere API key.

> ⚠️ Never upload your `.env` file to GitHub.

The `.gitignore` file already prevents `.env` from being committed.

---

# ▶️ Run the Application

Start the Flask server:

```bash
python app.py
```

You should see:

```text
============================================================
VOICE LLM ASSISTANT
============================================================
✓ Cohere API key detected
✓ Model: command-a-plus-05-2026
✓ Server: http://127.0.0.1:5000
============================================================
```

Open your browser:

```text
http://127.0.0.1:5000
```

---

# 🩺 Health Check

The application includes a health-check endpoint.

Open:

```text
http://127.0.0.1:5000/api/health
```

Example response:

```json
{
  "ok": true,
  "cohere_configured": true,
  "model": "command-a-plus-05-2026"
}
```

---

# 🎙️ Using the Assistant

## English

1. Select **English**
2. Click **Start Speaking**
3. Allow microphone access
4. Ask your question
5. The browser converts your voice into text
6. Cohere generates the response
7. The response is automatically spoken

Example:

```text
"What is artificial intelligence?"
```

---

## العربية

1. اختر **العربية**
2. اضغط **Start Speaking**
3. اسمح للمتصفح باستخدام الميكروفون
4. تحدث بالعربية
5. يتم تحويل الصوت إلى نص
6. يتم إرسال النص إلى Cohere
7. يتم قراءة الرد باللغة العربية

مثال:

```text
"وش هو الذكاء الاصطناعي؟"
```

---

# ⌨️ Manual Input

If microphone speech recognition is unavailable, you can type your message manually.

```text
Type your message
        ↓
      Send
        ↓
     Cohere
        ↓
   AI Response
        ↓
     🔊 Voice
```

---

# 🌍 Language Support

The application currently supports:

* 🇺🇸 English
* 🇸🇦 Arabic

Speech recognition uses:

```text
English → en-US
Arabic  → ar-SA
```

---

# 🔐 Security

The Cohere API key is stored in an environment variable:

```env
COHERE_API_KEY=YOUR_API_KEY
```

It is **not included in the frontend JavaScript**.

Never commit:

```text
.env
```

to GitHub.

The repository uses:

```text
.gitignore
```

to prevent accidental API key uploads.

If an API key is accidentally exposed, revoke or rotate it immediately.

---

# 📦 Requirements

The project requires:

* Python 3.11+
* Modern web browser
* Internet connection
* Cohere API key

Recommended browsers:

* Google Chrome
* Microsoft Edge

Browser microphone permissions are required for Speech-to-Text.

---

# 🐛 Troubleshooting

## `ModuleNotFoundError: No module named 'cohere'`

Install the dependencies:

```bash
python -m pip install -r requirements.txt
```

Or:

```bash
python -m pip install cohere
```

---

## `COHERE_API_KEY is missing`

Make sure `.env` exists:

```text
voice-llm-assistant/
│
├── .env
├── app.py
└── ...
```

Test whether Python can read the key:

```bash
python -c "from dotenv import load_dotenv; import os; load_dotenv(); print(bool(os.getenv('COHERE_API_KEY')))"
```

Expected:

```text
True
```

---

## Microphone Doesn't Work

Make sure:

1. You are using Chrome or Edge
2. Microphone permission is allowed
3. Your microphone is connected
4. No other application is blocking the microphone

You can still use the manual text input.

---

## Cohere Response Error

Check:

* Your API key
* Internet connection
* Model name
* Cohere account/API availability

The model can be changed inside `.env`:

```env
COHERE_MODEL=command-a-plus-05-2026
```

---

# 🚀 Upload to GitHub

Initialize Git:

```bash
git init
```

Add the project:

```bash
git add .
```

Commit:

```bash
git commit -m "Initial Voice LLM Assistant"
```

Rename the branch:

```bash
git branch -M main
```

Connect your GitHub repository:

```bash
git remote add origin https://github.com/YOUR_USERNAME/voice-llm-assistant.git
```

Push:

```bash
git push -u origin main
```

---

# ⚠️ Before Pushing to GitHub

Make sure you **DO NOT** have this file being tracked:

```text
.env
```

Check:

```bash
git status
```

You should see `.env` ignored.

---

# 🔮 Future Improvements

Possible future features:

* 🎧 Real-time streaming voice conversations
* 🧠 Conversation memory
* 👤 User accounts
* 💾 Chat history
* 🎤 Better microphone controls
* 🔊 Multiple voice options
* 🌐 More languages
* 📱 Mobile-friendly PWA
* ☁️ Cloud deployment
* 🐳 Docker support
* 📊 Conversation analytics
* 🔐 Authentication
* ⚡ Streaming LLM responses

---

# 📜 License

This project is available for educational and development purposes.

---

## 👨‍💻 Author

**Emad Abdulwahed**

AI & Computer Science Student

---

⭐ If you found this project useful, consider giving it a star on GitHub.
