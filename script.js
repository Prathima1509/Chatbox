const sendBtn = document.getElementById("sendBtn");
const messageInput = document.getElementById("messageInput");
const chatBody = document.getElementById("chatBody");
const minimizeBtn = document.getElementById("minimizeBtn");
const panelBody = document.querySelector(".chat-body");
const panelFooter = document.querySelector(".chat-footer");
sendBtn.addEventListener("click", sendMessage);
messageInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    sendMessage();
  }
});

function sendMessage() {
  const message = messageInput.value.trim();
  if (message === "") return;

  const userMsg = document.createElement("div");
  userMsg.classList.add("message", "user-message");
  userMsg.textContent = message;
  chatBody.appendChild(userMsg);

  messageInput.value = "";
  chatBody.scrollTop = chatBody.scrollHeight;

  setTimeout(() => {
    const botMsg = document.createElement("div");
    botMsg.classList.add("message", "bot-message");
    botMsg.textContent = "You said: " + message;
    chatBody.appendChild(botMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }, 500);
}

let minimized = false;
minimizeBtn.addEventListener("click", () => {
  minimized = !minimized;
  panelBody.style.display = minimized ? "none" : "block";
  panelFooter.style.display = minimized ? "none" : "flex";
  minimizeBtn.textContent = minimized ? "+" : "−";
});
