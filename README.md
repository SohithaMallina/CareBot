# 🤖 CareBot

CareBot is an **AI-powered conversational support application** designed to provide users with a supportive and interactive chat experience.

The application uses a **Flask backend**, **OpenAI API**, and a web-based user interface. It also includes message preprocessing, response postprocessing, and crisis-detection logic for safer conversations.

> **Disclaimer:** CareBot is an educational project and is not a replacement for professional mental health care, diagnosis, treatment, or emergency services.

---

## ✨ Features

- AI-powered conversational chatbot
- OpenAI API integration
- Interactive web-based chat interface
- User-message preprocessing
- AI-response postprocessing
- Crisis-language detection
- Safety escalation handling
- Breathing and calming prompts
- Environment-variable-based API key management
- Flask backend
- Gunicorn deployment support

---

## 🛠️ Tech Stack

### Backend

- Python
- Flask
- OpenAI API
- Gunicorn
- python-dotenv

### Frontend

- HTML
- CSS
- JavaScript

### Development Tools

- Git
- GitHub
- Virtual Environment
- Environment Variables

---

## 📁 Project Structure

```text
CareBot/
│
├── services/
│   └── model_service.py
│
├── static/
│   ├── script.js
│   └── style.css
│
├── templates/
│   └── index.html
│
├── utils/
│   ├── preprocess.py
│   ├── postprocess.py
│   └── safety.py
│
├── app.py
├── requirements.txt
├── Procfile
├── .gitignore
├── safety_events.log
└── settings.json
```

---

## ⚙️ How CareBot Works

CareBot follows this workflow:

```text
User
  ↓
Web Chat Interface
  ↓
Flask Backend
  ↓
Message Preprocessing
  ↓
Safety / Crisis Detection
  ↓
OpenAI API
  ↓
Response Postprocessing
  ↓
CareBot Response
```

When a user sends a message:

1. The frontend sends the message to the Flask `/chat` endpoint.
2. The message is processed and cleaned.
3. CareBot checks the message for crisis-related language.
4. If a safety concern is detected, CareBot returns a safety-oriented response.
5. Otherwise, the message is sent to the OpenAI API.
6. The generated response is postprocessed.
7. The response is displayed in the chat interface.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/SohithaMallina/CareBot.git
cd CareBot
```

### 2. Create a Virtual Environment

#### Windows

```bash
python -m venv carebot-venv
carebot-venv\Scripts\activate
```

#### macOS / Linux

```bash
python3 -m venv carebot-venv
source carebot-venv/bin/activate
```

---

## 📦 Install Dependencies

```bash
pip install -r requirements.txt
```

---

## 🔑 Configure Environment Variables

Create a `.env` file inside the project root directory.

Add your OpenAI API key:

```env
OPENAI_API_KEY=your_openai_api_key_here
```

> Never upload your `.env` file or API key to GitHub.

---

## ▶️ Run the Application

Run:

```bash
python app.py
```

Then open:

```text
http://localhost:5000
```

in your browser.

---

## 🔌 API Endpoint

### POST `/chat`

The `/chat` endpoint receives the user's message and returns a CareBot response.

### Example Request

```json
{
  "message": "I am feeling stressed today."
}
```

### Example Response

```json
{
  "reply": "CareBot response",
  "escalation": false,
  "breathing": false
}
```

---

## 🛡️ Safety Features

CareBot includes a safety-processing layer that checks user messages before normal AI processing.

If potentially high-risk or crisis-related language is detected, CareBot can:

- Stop the normal AI response flow
- Trigger an escalation response
- Provide supportive safety guidance
- Activate calming or breathing functionality

The safety system is designed as an additional application safeguard and should not be considered a substitute for professional support.

---

## 🎯 Project Objectives

The main objectives of CareBot are to:

- Explore conversational AI development
- Integrate large language models into a web application
- Develop a modular Flask application
- Implement preprocessing and postprocessing pipelines
- Explore safety-aware chatbot design
- Create an accessible conversational user interface

---

## 🔮 Future Enhancements

Future improvements may include:

- User authentication
- Conversation history
- Database integration
- Improved crisis detection
- Sentiment analysis
- Emotion detection
- Personalized wellness resources
- Improved UI/UX
- Mobile responsiveness
- Automated testing
- Cloud deployment
- Analytics dashboard

---

## 👩‍💻 Author

**Sohitha Mallina**

Applied Computer Science graduate with interests in:

- Business Analysis
- Data Analytics
- Artificial Intelligence
- Software Technologies

GitHub: [SohithaMallina](https://github.com/SohithaMallina)

---

## ⚠️ Disclaimer

CareBot was developed as an **educational technology project**.

It does not provide medical advice, diagnosis, psychotherapy, treatment, or emergency intervention.

Users experiencing a medical or mental health emergency should contact qualified professionals or appropriate emergency services.

---

## ⭐ Support

If you find this project interesting, consider giving the repository a ⭐ on GitHub.
