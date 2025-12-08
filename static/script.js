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

let crisisActive = false;

/* ---------------------------------------------------------
   THEME HANDLING
--------------------------------------------------------- */
function applyTheme(theme) {
    if (theme === "light") {
        document.body.classList.add("light-theme");
        lightBtn.classList.add("theme-active");
        darkBtn.classList.remove("theme-active");
    } else {
        document.body.classList.remove("light-theme");
        darkBtn.classList.add("theme-active");
        lightBtn.classList.remove("theme-active");
    }
    localStorage.setItem("carebot-theme", theme);
}

const savedTheme = localStorage.getItem("carebot-theme") || "dark";
applyTheme(savedTheme);

darkBtn.addEventListener("click", () => applyTheme("dark"));
lightBtn.addEventListener("click", () => applyTheme("light"));

/* ---------------------------------------------------------
   HELPER FUNCTIONS
--------------------------------------------------------- */

function escapeHtml(text) {
    return text
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function formatBotReply(text) {
    if (!text) return "";

    let html = text.trim();

    html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/(\n|^)(\d+\.\s)/g, "<br><br>$2");
    html = html.replace(/\n/g, "<br>");

    return html;
}

function isPositiveMessage(msg) {
    const text = msg.toLowerCase();
    const positiveWords = [
        "i am fine", "i'm fine", "im fine",
        "i am ok", "i'm ok", "im ok",
        "i am okay", "i'm okay", "im okay",
        "better now", "i feel better",
        "i'm good", "im good",
        "all good", "i'm happy", "im happy",
        "i am happy", "just kidding", "joking"
    ];
    return positiveWords.some(word => text.includes(word));
}

function scrollToBottom() {
    messagesEl.scrollTop = messagesEl.scrollHeight;
}

/* ---------------------------------------------------------
   ✅✅✅ ONLY ACTIVE SEND FUNCTION (FIXED)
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

    messagesEl.insertAdjacentHTML(
        "beforeend",
        `<div class="msg-user">${safeMsg}</div>`
    );
    scrollToBottom();
    inputEl.value = "";

    if (isPositiveMessage(rawMsg)) {
        crisisActive = false;
        hotlineBox.style.display = "none";
        breathingBox.style.display = "none";
    }

    const typingId = "typing-indicator";
    messagesEl.insertAdjacentHTML(
        "beforeend",
        `<div id="${typingId}" class="typing-indicator">CareBot is typing…</div>`
    );
    scrollToBottom();

    fetch("/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: rawMsg })
    })
        .then((res) => res.json())
        .then((data) => {
            document.getElementById(typingId)?.remove();

            const botHtml = formatBotReply(data.reply || "");
            messagesEl.insertAdjacentHTML(
                "beforeend",
                `<div class="msg-bot">${botHtml}</div>`
            );
            scrollToBottom();

            if (data.escalation) {
                crisisActive = true;
                hotlineBox.style.display = "block";
                breathingBox.style.display = "block";
            } else {
                hotlineBox.style.display = "none";
                breathingBox.style.display = "none";
            }
        })
        .catch(() => {
            document.getElementById(typingId)?.remove();
            messagesEl.insertAdjacentHTML(
                "beforeend",
                `<div class="msg-bot">⚠ Error connecting to CareBot.</div>`
            );
        });
}

/* ---------------------------------------------------------
   ⚠️ OLD DUPLICATE LOGIC KEPT (DISABLED ONLY)
--------------------------------------------------------- */
/*
console.log("script.js loaded successfully!");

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
   // DISABLED TO PREVENT BROKEN LOGIC
}
*/
