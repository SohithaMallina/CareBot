import re

CRISIS_KEYWORDS = [
    "suicide", "kill myself", "end my life", "i want to die", "i will die",
    "cut myself", "bleeding", "knife", "jump off"
]

DISTRESS_KEYWORDS = [
    "depressed", "anxious", "sad", "scared", "panic", "hopeless"
]

CRISIS_RESPONSE = (
    "I'm really sorry you're feeling this way. I cannot assist in emergencies. "
    "Please reach out to someone who can support you immediately.\n\n"
    "📞 *India Suicide Prevention Hotline: 9152987821*\n"
    "📞 *AASRA 24/7 Helpline: +91 9820466726*\n"
    "🌍 More hotlines: https://www.iasp.info/crisis-centres-helplines/"
)


def detect_crisis(text):
    text = text.lower()
    return any(word in text for word in CRISIS_KEYWORDS)


def detect_distress(text):
    text = text.lower()
    return any(word in text for word in DISTRESS_KEYWORDS)


def safe_message(text):
    if detect_crisis(text):
        return {"type": "crisis", "message": CRISIS_RESPONSE}

    if detect_distress(text):
        return {
            "type": "distress",
            "message": (
                "I'm here with you. Let's take slow breaths together.\n"
                "💙 Breathe in... hold... breathe out...\n"
                "You're safe here. Tell me what's weighing on your mind."
            )
        }

    return {"type": "ok", "message": text}