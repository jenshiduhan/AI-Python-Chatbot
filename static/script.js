
const form = document.getElementById("chat-form");
const input = document.getElementById("message-input");
const messages = document.getElementById("messages");
const clearButton = document.getElementById("clear-chat");
const suggestions = document.getElementById("suggestions");

// Display today's date
document.getElementById("today-date").textContent =
    new Date().toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

// Add a message to the chat
function addMessage(text, who) {
    const row = document.createElement("div");

    row.className = `message-row ${
        who === "user" ? "user-row" : "bot-row"
    }`;

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = who === "user" ? "Y" : "⌘";

    const content = document.createElement("div");
    content.className = "message-content";

    const name = document.createElement("div");
    name.className = "message-name";

    const label = document.createElement("span");
    label.textContent = who === "user" ? "You" : "PyBot";

    const time = document.createElement("time");
    time.textContent = new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });

    name.append(label, time);

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = text;

    content.append(name, bubble);
    row.append(avatar, content);

    messages.appendChild(row);
    messages.scrollTop = messages.scrollHeight;
}

// Send message to Python Flask backend
async function sendMessage(text) {
    const message = text.trim();

    if (!message) return;

    addMessage(message, "user");

    input.value = "";
    input.focus();

    const typing = document.createElement("div");
    typing.className = "typing";
    typing.textContent = "PyBot is thinking...";

    messages.appendChild(typing);

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ message })
        });

        const data = await response.json();

        typing.remove();

        addMessage(
            data.reply || "I couldn't create a response.",
            "bot"
        );

    } catch (error) {
        typing.remove();

        addMessage(
            "Unable to connect to chatbot server. Please try again.",
            "bot"
        );
    }
}

// Handle send button and Enter key
form.addEventListener("submit", function(event) {
    event.preventDefault();
    sendMessage(input.value);
});

// Handle suggested questions
suggestions.addEventListener("click", function(event) {
    if (event.target.classList.contains("suggestion")) {
        sendMessage(event.target.textContent);
    }
});

// Start a new conversation
clearButton.addEventListener("click", function() {
    messages.innerHTML = "";

    addMessage(
        "New conversation started! What would you like to ask me?",
        "bot"
    );

    input.focus();
});
