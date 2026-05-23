const chatBox = document.getElementById("chatBox");
const userInput = document.getElementById("userInput");
const sendBtn = document.getElementById("sendBtn");

// Adds a chat bubble to the UI
function addMessage(text, sender) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}

// Rule-based response logic using if-else
function getBotResponse(inputText) {
  const text = inputText.toLowerCase().trim();

  if (text.includes("hello") || text.includes("hi") || text.includes("hey")) {
    return "Hello there! Nice to meet you.";
  } else if (text.includes("how are you")) {
    return "I am just a bot, but I'm doing great!";
  } else if (text.includes("your name") || text === "name") {
    return "My name is RuleBot.";
  } else if (text.includes("help")) {
    return 'You can ask me things like: "your name", "time", "date", "bye".';
  } else if (text.includes("time")) {
    return "Current time is: " + new Date().toLocaleTimeString();
  } else if (text.includes("date")) {
    return "Today's date is: " + new Date().toLocaleDateString();
  } else if (text.includes("thanks") || text.includes("thank you")) {
    return "You're welcome!";
  } else if (text.includes("bye") || text.includes("goodbye")) {
    return "Goodbye! Have a nice day.";
  } else if (text.includes("what can you do")) {
    return "I can answer simple rule-based questions and greetings.";
  } else if (text.includes("who made you") || text.includes("creator")) {
    return "I was created as a beginner chatbot project.";
  } else if (text.includes("weather")) {
    return "I can't check live weather yet, but you can add an API later.";
  } else {
    return "Sorry, I don't understand that yet. Try typing 'help'.";
  }
}

function handleSend() {
  const text = userInput.value.trim();
  if (text === "") return;

  addMessage(text, "user");
  const reply = getBotResponse(text);
  addMessage(reply, "bot");

  userInput.value = "";
  userInput.focus();
}

sendBtn.addEventListener("click", handleSend);
userInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    handleSend();
  }
});