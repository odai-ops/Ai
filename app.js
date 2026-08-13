const micButton = document.getElementById("micButton");
const micLabel = document.getElementById("micLabel");
const speakButton = document.getElementById("speakButton");
const stopButton = document.getElementById("stopButton");
const sendButton = document.getElementById("sendButton");
const textInput = document.getElementById("textInput");
const languageSelect = document.getElementById("language");
const userText = document.getElementById("userText");
const assistantText = document.getElementById("assistantText");
const statusEl = document.getElementById("status");

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition = null;
let lastAnswer = "";

function setStatus(text) {
    statusEl.textContent = text;
}

function getRecognitionLanguage() {
    return languageSelect.value === "ar" ? "ar-SA" : "en-US";
}

if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
        micButton.classList.add("recording");
        micLabel.textContent = "Listening...";
        setStatus("Listening");
    };

    recognition.onresult = async (event) => {
        const transcript = event.results[0][0].transcript.trim();
        userText.textContent = transcript;
        await sendToLLM(transcript);
    };

    recognition.onerror = (event) => {
        setStatus("Microphone error: " + event.error);
        micButton.classList.remove("recording");
        micLabel.textContent = "Start Speaking";
    };

    recognition.onend = () => {
        micButton.classList.remove("recording");
        micLabel.textContent = "Start Speaking";
        if (statusEl.textContent === "Listening") {
            setStatus("Ready");
        }
    };
} else {
    micButton.disabled = true;
    micLabel.textContent = "Speech API not supported";
    setStatus("Use Chrome/Edge or type below");
}

micButton.addEventListener("click", () => {
    if (!recognition) return;

    recognition.lang = getRecognitionLanguage();

    try {
        recognition.start();
    } catch (error) {
        setStatus("Already listening");
    }
});

async function sendToLLM(message) {
    if (!message) return;

    setStatus("Thinking...");
    assistantText.textContent = "Generating response...";

    try {
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({
                message,
                language: languageSelect.value
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error || "Request failed");
        }

        lastAnswer = data.answer;
        assistantText.textContent = lastAnswer;
        setStatus("Response ready");

        speakText(lastAnswer);
    } catch (error) {
        assistantText.textContent = error.message;
        setStatus("Error");
    }
}

sendButton.addEventListener("click", () => {
    const message = textInput.value.trim();
    if (!message) return;

    userText.textContent = message;
    textInput.value = "";
    sendToLLM(message);
});

textInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        sendButton.click();
    }
});

function speakText(text) {
    if (!("speechSynthesis" in window) || !text) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = languageSelect.value === "ar" ? "ar-SA" : "en-US";
    utterance.rate = 1;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
}

speakButton.addEventListener("click", () => {
    speakText(lastAnswer || assistantText.textContent);
});

stopButton.addEventListener("click", () => {
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }
    if (recognition) {
        try {
            recognition.stop();
        } catch (_) {}
    }
    setStatus("Voice stopped");
});
