document.addEventListener("DOMContentLoaded", function () {
  const chatIcon = document.createElement("div");
  chatIcon.classList.add("chat-icon");
  chatIcon.innerHTML = "💬";
  document.body.appendChild(chatIcon);

  const chatWindow = document.createElement("div");
  chatWindow.classList.add("chat-window");
  chatWindow.innerHTML = `
    <div class="chat-header">
      🤖 Upjaoo AI Assistant
      <span class="close-btn">✕</span>
    </div>
    <div class="chat-body" id="chat-body">
      <p>👋 Hello! Welcome to <b>Upjaoo — Your Smart Farm Assistant.</b></p>
      <p>कृपया भाषा निवडा / कृपया भाषा चुनें / Please select a language.</p>
      <div class="options" id="language-options">
        <button data-lang="english">English</button>
        <button data-lang="hindi">हिंदी</button>
        <button data-lang="marathi">मराठी</button>
      </div>
    </div>
    <div class="chat-input">
      <input type="text" placeholder="Type message..." id="userInput" />
      <button id="sendBtn">Send</button>
    </div>
  `;
  document.body.appendChild(chatWindow);

  const closeBtn = chatWindow.querySelector(".close-btn");
  const chatBody = document.getElementById("chat-body");
  const userInput = document.getElementById("userInput");
  const sendBtn = document.getElementById("sendBtn");

  chatIcon.addEventListener("click", () => chatWindow.classList.toggle("active"));
  closeBtn.addEventListener("click", () => chatWindow.classList.remove("active"));

  let selectedLang = null;

  document.querySelectorAll("[data-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedLang = btn.dataset.lang;
      showMainMenu(selectedLang);
    });
  });

  function showMainMenu(lang) {
    chatBody.innerHTML = `
      <p>${
        lang === "marathi"
          ? "मी तुमचा उपजाऊ सहाय्यक आहे. कशात मदत करू?"
          : lang === "hindi"
          ? "मैं आपका उपजाऊ सहायक हूँ। मैं कैसे मदद कर सकता हूँ?"
          : "🌾 I’m your Upjaoo Farm Assistant. How can I help you today?"
      }</p>
      <div class="options">
        <button data-option="soil">🌱 Soil Testing</button>
        <button data-option="product">🧴 Upjaoo Products</button>
        <button data-option="equipment">🚜 Farm Equipment</button>
        <button data-option="weather">☀️ Weather Report</button>
        <button data-option="other">📞 Other Help</button>
      </div>
    `;
    attachMenuListeners();
  }

  function attachMenuListeners() {
    document.querySelectorAll("[data-option]").forEach((btn) => {
      btn.addEventListener("click", () => {
        showOptionDetails(btn.dataset.option);
      });
    });
  }

  function showOptionDetails(option) {
    let html = "";
    if (option === "soil") {
      html = `<p>🌱 Soil Testing helps analyze nutrients and pH levels.</p>`;
    } else if (option === "product") {
      html = `<p>🧴 Explore fertilizers and agri solutions at <a href="https://upjaoo.in" target="_blank">Upjaoo.in</a>.</p>`;
    } else if (option === "equipment") {
      html = `<p>🚜 We offer tractors, sprayers, and planters. Visit <a href="https://upjaoo.in" target="_blank">Upjaoo.in</a>.</p>`;
    } else if (option === "weather") {
      html = `<p>☀️ Please enter your City, District, and State to get a 10-day weather report (demo).</p>`;
    } else if (option === "other") {
      html = `<p>📞 Visit <a href="https://upjaoo.in/contact" target="_blank">Contact Us</a> for more help.</p>`;
    }

    chatBody.innerHTML = html + `<button class="back-btn">⬅ Back</button>`;
    chatBody.querySelector(".back-btn").addEventListener("click", () => showMainMenu(selectedLang));
  }

  sendBtn.addEventListener("click", () => {
    const text = userInput.value.trim();
    if (!text) return;
    const msg = document.createElement("p");
    msg.textContent = "You: " + text;
    chatBody.appendChild(msg);
    userInput.value = "";
    chatBody.scrollTop = chatBody.scrollHeight;
  });
});
