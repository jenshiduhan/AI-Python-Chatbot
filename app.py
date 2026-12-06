from flask import Flask, render_template, request, jsonify
from datetime import datetime

app = Flask(__name__)

# Responses adapted from the original CLI chatbot.
RESPONSES = {
    "hello": "Hi! Welcome. How can I help you?",
    "how are you": "I am fine. Thank you for asking!",
    "who are you": "I am your smart AI Python chatbot.",
    "motivate me": "Keep going. Every bug in your project makes you a better developer!",
}

def get_bot_response(user_question: str) -> str:
    question = user_question.lower().strip()

    if not question:
        return "Please type a message so I can respond."

    for keyword, response in RESPONSES.items():
        if keyword in question:
            return response

    if "time" in question:
        return f"The current time is {datetime.now().strftime('%I:%M %p')}."
    if "date" in question or "today" in question:
        return f"Today's date is {datetime.now().strftime('%d %B %Y')}."
    if "your name" in question:
        return "You can call me Python Chatbot."

    return "I am not able to tell you that yet. I am still in learning mode."


@app.route("/")
def home():
    hour = datetime.now().hour
    if 5 <= hour < 12:
        greeting = "Good morning"
    elif 12 <= hour < 17:
        greeting = "Good afternoon"
    elif 17 <= hour < 21:
        greeting = "Good evening"
    else:
        greeting = "Good night"
    return render_template("index.html", greeting=greeting)


@app.post("/chat")
def chat():
    data = request.get_json(silent=True) or {}
    message = str(data.get("message", "")).strip()
    if not message:
        return jsonify({"reply": "Please type a message first."}), 400
    return jsonify({"reply": get_bot_response(message)})


if __name__ == "__main__":
    app.run(debug=True)