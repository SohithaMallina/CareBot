console.log("script.js loaded");

/* ---------------------------------------------------------
   DOM ELEMENTS
--------------------------------------------------------- */
const messagesEl = document.getElementById("messages");
const inputEl = document.getElementById("inputMsg");
const sendBtn = document.getElementById("sendBtn");
const hotlineBox = document.getElementById("hotlineBox");
const breathingBox = document.getElementById("breathingBox");

const darkBtn = document.getElementById("darkThemeBtn");
const lightBtn = document.getElementById("lightThemeBtn");

let crisisActive = false;  // tracks if crisis UI is currently on

/* ---------------------------------------------------------
   THEME HANDLING
--------------------------------------------------------- */
function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-theme");
        lightBtn.classList.add("theme-active");
        darkBtn.classList.remove("theme-active");
    } else {
        // dark is default
        document.body.classList.remove("light-theme");
        darkBtn.classList.add("theme-active");
        lightBtn.classList.remove("theme-active");
    }
    localStorage.setItem("carebot-theme", theme);
}

// Load saved theme or default to dark
const savedTheme = localStorage.getItem("carebot-theme") || "dark";
applyTheme(savedTheme);

// Click handlers
darkBtn.addEventListener("click", () => applyTheme("dark"));
lightBtn.addEventListener("click", () => applyTheme("light"));

/* ---------------------------------------------------------
   HELPER FUNCTIONS
--------------------------------------------------------- */

// Simple HTML escape for user text
function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

// Format bot text: newlines + numbered lists + bold ** **
function formatBotReply(text) {
    if (!text) return "";

    let html = text.trim();

    // Bold markdown: **word**
    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");

    // Extra spacing before numbered items like "1. "
    html = html.replace(/(\n|^)(\d+\.\s)/g, "<br><br>$2");

    // All remaining newlines -> <br>
    html = html.replace(/\n/g, "<br>");

    return html;
}

// Consider message "positive" (to stop crisis UI)
function isPositiveMessage(msg) {
    const text = msg.toLowerCase();
    const positiveWords = [
        "i am fine",
        "i'm fine",
        "im fine",
        "i am ok",
        "i'm ok",
        "im ok",
        "i am okay",
        "i'm okay",
        "im okay",
        "better now",
        "i feel better",
        "i'm good",
        "im good",
        "all good",
        "i'm happy",
        "im happy",
        "i am happy"
    ];
    return positiveWords.some(word => text.includes(word));
}

// Scroll chat to bottom
function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

/* ---------------------------------------------------------
   SENDING MESSAGES
--------------------------------------------------------- */
sendBtn.addEventListener("click", sendMsg);
inputEl.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();
        sendMsg();
    }
});

function sendMsg() {
    const rawMsg = inputEl.value.trim();
    if (!rawMsg) return;

    const safeMsg = escapeHtml(rawMsg);

    // Add user bubble
    messagesEl.insertAdjacentHTML(
        "beforeend",
        `<div class="msg-user">${safeMsg}</div>`
    );
    scrollToBottom();
    inputEl.value = "";

    // If user says they're okay, hide crisis UI
    if (isPositiveMessage(rawMsg)) {
        crisisActive = false;
        hotlineBox.style.display = "none";
        breathingBox.style.display = "none";
    }

    // Typing indicator
    const typingId = "typing-indicator";
    messagesEl.insertAdjacentHTML(
        "beforeend",
        `<div id="${typingId}" class="typing-indicator">CareBot is typing…</div>`
    );
    scrollToBottom();

    // Send to Flask backend
    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: rawMsg })
    })
        .then((res) => res.json())
        .then((data) => {
            // Remove typing indicator
            const t = document.getElementById(typingId);
            if (t) t.remove();

            // Add bot message
            const botHtml = formatBotReply(data.reply || "");
            messagesEl.insertAdjacentHTML(
                "beforeend",
                `<div class="msg-bot">${botHtml}</div>`
            );
            scrollToBottom();

            // Crisis handling
            if (data.escalation) {
                crisisActive = true;
                hotlineBox.style.display = "block";
                breathingBox.style.display = "block";
                scrollToBottom();
            } else if (isPositiveMessage(rawMsg)) {
                // if this message is positive, hide UI
                crisisActive = false;
                hotlineBox.style.display = "none";
                breathingBox.style.display = "none";
            }
        })
        .catch((err) => {
            console.error("Error calling /chat:", err);
            const t = document.getElementById(typingId);
            if (t) t.remove();

            messagesEl.insertAdjacentHTML(
                "beforeend",
                `<div class="msg-bot">⚠ Error connecting to CareBot.</div>`
            );
            scrollToBottom();
        });
}
console.log("script.js loaded successfully!");

// Crisis exit keywords
const calmWords = [
    "im fine", "i'm fine", "i am fine",
    "im okay", "i'm okay", "i am okay",
    "its fine", "it's fine",
    "i'm joking", "im joking",
    "just kidding", "jk", "false alarm"
];

document.getElementById("sendBtn").addEventListener("click", sendMsg);
document.getElementById("inputMsg").addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMsg();
});

function sendMsg() {
    const inputField = document.getElementById("inputMsg");
    const msg = inputField.value.trim();
    const messages = document.getElementById("messages");
    const hotlineBox = document.getElementById("hotlineBox");
    const breathingBox = document.getElementById("breathingBox");

    if (!msg) return;

    // Add user's message
    messages.innerHTML += `
        <div class="msg-user">${msg}</div>
    `;
    messages.scrollTop = messages.scrollHeight;

    // Clear input
    inputField.value = "";

    // If user says calming words → remove crisis UI
    const lower = msg.toLowerCase();
    if (calmWords.some(w => lower.includes(w))) {
        hotlineBox.style.display = "none";
        breathingBox.style.display = "none";
    }

    // Show typing indicator
    const typingId = "typingIndicator";
    messages.innerHTML += `
        <div id="${typingId}" class="msg-bot typing">CareBot is typing...</div>
    `;
    messages.scrollTop = messages.scrollHeight;

    // Send to backend
    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: msg })
    })
        .then(res => res.json())
        .then(data => {

            // Remove typing indicator
            document.getElementById(typingId)?.remove();

            // Add bot reply
            messages.innerHTML += `
                <div class="msg-bot">${data.reply}</div>
            `;
            messages.scrollTop = messages.scrollHeight;

            // Crisis logic
            if (data.escalation) {
                hotlineBox.style.display = "block";
                breathingBox.style.display = "block";
            } else {
                // Normal message hides crisis UI
                hotlineBox.style.display = "none";
                breathingBox.style.display = "none";
            }

        })
        .catch(err => {
            document.getElementById(typingId)?.remove();
            messages.innerHTML += `
                <div class="msg-bot">⚠ Error connecting to CareBot.</div>
            `;
        });
}
