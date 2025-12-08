from flask import Flask, request, jsonify, render_template
from services.model_service import generate_reply
import os
app = Flask(__name__, template_folder="templates", static_folder="static")


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/chat", methods=["POST"])
def chat():
    data = request.json
    user_msg = data.get("message", "")

    result = generate_reply(user_msg)

    return jsonify({
        "reply": result["reply"],
        "escalation": result["escalation"],
        "breathing": result["breathing"]
    })


if __name__ == "__main__":
    print("🚀 CareBot Flask server started!")
    port = int(os.environ.get("PORT", 5000))

    app.run(host="0.0.0.0", port=port)

