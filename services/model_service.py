import os
from dotenv import load_dotenv
from openai import OpenAI
from utils.preprocess import preprocess_text
from utils.postprocess import postprocess_text
from utils.safety import detect_crisis

# Load .env file
load_dotenv()

API_KEY = os.getenv("OPENAI_API_KEY")
client = OpenAI(api_key=API_KEY)
MODEL = "gpt-4o-mini"

def generate_reply(user_msg):
    cleaned = preprocess_text(user_msg)

    # Crisis detection
    if detect_crisis(cleaned):
        reply = (
            "I'm really sorry you're feeling this way. "
            "I can't help in emergencies, but you're not alone. "
            "Please reach out to someone who can support you right now."
        )
        return {
            "reply": reply,
            "escalation": True,
            "breathing": True
        }

    # Normal OpenAI reply
    try:
        response = client.chat.completions.create(
            model=MODEL,
            messages=[{"role": "user", "content": cleaned}]
        )

        # NEW FIX — correct syntax:
        bot_reply = response.choices[0].message.content
        bot_reply = postprocess_text(bot_reply)

        return {
            "reply": bot_reply,
            "escalation": False,
            "breathing": False
        }

    except Exception as e:
        print("🔥 OpenAI ERROR:", e)
        return {
            "reply": "⚠ Error connecting to CareBot.",
            "escalation": False,
            "breathing": False
        }