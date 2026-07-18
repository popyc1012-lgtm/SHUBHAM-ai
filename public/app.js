const VALID_NAME = "shubham";
const VALID_PASS = "8877";

const COUNTRIES = [
  { code: "BD", name: "Bangladesh", flag: "🇧🇩", lang: "Bengali" },
  { code: "IN", name: "India", flag: "🇮🇳", lang: "Hindi" },
  { code: "US", name: "United States", flag: "🇺🇸", lang: "English" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", lang: "English" },
  { code: "SA", name: "Saudi Arabia", flag: "🇸🇦", lang: "Arabic" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", lang: "Urdu" },
  { code: "FR", name: "France", flag: "🇫🇷", lang: "French" },
  { code: "DE", name: "Germany", flag: "🇩🇪", lang: "German" },
  { code: "ES", name: "Spain", flag: "🇪🇸", lang: "Spanish" },
  { code: "IT", name: "Italy", flag: "🇮🇹", lang: "Italian" },
  { code: "JP", name: "Japan", flag: "🇯🇵", lang: "Japanese" },
  { code: "CN", name: "China", flag: "🇨🇳", lang: "Mandarin Chinese" },
  { code: "KR", name: "South Korea", flag: "🇰🇷", lang: "Korean" },
  { code: "RU", name: "Russia", flag: "🇷🇺", lang: "Russian" },
  { code: "BR", name: "Brazil", flag: "🇧🇷", lang: "Portuguese" },
  { code: "ID", name: "Indonesia", flag: "🇮🇩", lang: "Indonesian" },
  { code: "TR", name: "Turkey", flag: "🇹🇷", lang: "Turkish" },
  { code: "NP", name: "Nepal", flag: "🇳🇵", lang: "Nepali" },
  { code: "LK", name: "Sri Lanka", flag: "🇱🇰", lang: "Sinhala" },
  { code: "NL", name: "Netherlands", flag: "🇳🇱", lang: "Dutch" },
  { code: "TH", name: "Thailand", flag: "🇹🇭", lang: "Thai" },
  { code: "VN", name: "Vietnam", flag: "🇻🇳", lang: "Vietnamese" },
];

let selectedCountry = null;
let messages = [];
let thinking = false;

// ---------- Stars ----------
function buildStars() {
  const container = document.getElementById("stars");
  let seed = 42;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  for (let i = 0; i < 100; i++) {
    const bright = rand() > 0.82;
    const size = (rand() * 2 + 0.6) * (bright ? 1.8 : 1);
    const star = document.createElement("div");
    star.className = "star" + (bright ? " bright" : "");
    star.style.left = rand() * 100 + "%";
    star.style.top = rand() * 100 + "%";
    star.style.width = size + "px";
    star.style.height = size + "px";
    star.style.animationDuration = 2 + rand() * 3 + "s";
    star.style.animationDelay = rand() * 4 + "s";
    container.appendChild(star);
  }
}

// ---------- Splash ----------
function playSplash() {
  const titleEl = document.getElementById("splash-title");
  const word = "SHUBHAM SOFTWARE";
  titleEl.innerHTML = "";
  word.split("").forEach((ch, i) => {
    const span = document.createElement("span");
    span.textContent = ch === " " ? "\u00A0\u00A0" : ch;
    span.style.animationDelay = 0.35 + i * 0.045 + "s";
    titleEl.appendChild(span);
  });

  setTimeout(() => {
    document.getElementById("screen-splash").classList.add("fade-out");
  }, 2500);

  setTimeout(() => {
    showScreen("screen-login");
  }, 3000);
}

function showScreen(id) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
}

// ---------- Login ----------
function setupLogin() {
  const nameInput = document.getElementById("login-name");
  const passInput = document.getElementById("login-pass");
  const errorBox = document.getElementById("login-error");
  const card = document.getElementById("login-card");
  const btn = document.getElementById("login-btn");

  const tryUnlock = () => {
    const name = nameInput.value.trim().toLowerCase();
    const pass = passInput.value.trim();
    if (name === VALID_NAME && pass === VALID_PASS) {
      errorBox.classList.add("hidden");
      showScreen("screen-country");
      buildCountryList("");
    } else {
      errorBox.classList.remove("hidden");
      card.classList.remove("shake");
      requestAnimationFrame(() => card.classList.add("shake"));
      setTimeout(() => card.classList.remove("shake"), 500);
    }
  };

  btn.addEventListener("click", tryUnlock);
  [nameInput, passInput].forEach((el) =>
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    })
  );
}

// ---------- Country ----------
function buildCountryList(query) {
  const list = document.getElementById("country-list");
  list.innerHTML = "";
  const q = query.trim().toLowerCase();
  const filtered = COUNTRIES.filter(
    (c) => !q || c.name.toLowerCase().includes(q) || c.lang.toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "country-empty";
    empty.textContent = "No matches found.";
    list.appendChild(empty);
    return;
  }

  filtered.forEach((c) => {
    const row = document.createElement("button");
    row.className = "country-row";
    row.innerHTML = `<span>${c.flag} ${c.name}</span><span class="lang">${c.lang}</span>`;
    row.addEventListener("click", () => {
      selectedCountry = c;
      startChat();
    });
    list.appendChild(row);
  });
}

function setupCountrySearch() {
  document.getElementById("country-search").addEventListener("input", (e) => {
    buildCountryList(e.target.value);
  });
}

// ---------- Chat ----------
function startChat() {
  messages = [
    { role: "assistant", content: "Welcome. I'm SHUBHAM AI — ask me anything, I'm listening." },
  ];
  renderMessages();
  updateChatStatus();
  showScreen("screen-chat");
}

function updateChatStatus() {
  const statusEl = document.getElementById("chat-status");
  let text = thinking ? "Thinking…" : "Online";
  if (selectedCountry) text += ` · ${selectedCountry.flag} ${selectedCountry.lang}`;
  statusEl.textContent = text;
  document.getElementById("orb-chat").classList.toggle("thinking", thinking);
}

function renderMessages() {
  const box = document.getElementById("chat-messages");
  box.innerHTML = "";
  messages.forEach((m) => {
    const div = document.createElement("div");
    div.className = "msg " + (m.role === "user" ? "user" : "assistant");
    div.textContent = m.content;
    box.appendChild(div);
  });
  if (thinking) {
    const typing = document.createElement("div");
    typing.className = "typing";
    typing.innerHTML = "<span></span><span></span><span></span>";
    box.appendChild(typing);
  }
  box.scrollTop = box.scrollHeight;
}

async function sendMessage() {
  const input = document.getElementById("chat-input");
  const text = input.value.trim();
  if (!text || thinking) return;

  messages.push({ role: "user", content: text });
  input.value = "";
  thinking = true;
  updateChatStatus();
  renderMessages();

  try {
    const system = selectedCountry
      ? `Always reply in ${selectedCountry.lang}, the primary language of ${selectedCountry.name}, regardless of what language the user writes in, unless they explicitly ask you to switch languages.`
      : undefined;

    const response = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, system }),
    });

    const data = await response.json();

    if (!response.ok) {
      const errMsg = data?.error?.message || data?.error || "The AI could not respond. Check your API key setup.";
      messages.push({ role: "assistant", content: `⚠️ ${errMsg}` });
    } else {
      const reply = (data.content || [])
        .map((c) => (c.type === "text" ? c.text : ""))
        .join("\n") || "Sorry, I couldn't generate a response.";
      messages.push({ role: "assistant", content: reply });
    }
  } catch (err) {
    messages.push({ role: "assistant", content: "⚠️ Something went wrong reaching the server." });
  } finally {
    thinking = false;
    updateChatStatus();
    renderMessages();
  }
}

function setupChat() {
  const input = document.getElementById("chat-input");
  document.getElementById("chat-send").addEventListener("click", sendMessage);
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });
  document.getElementById("lock-btn").addEventListener("click", () => {
    selectedCountry = null;
    document.getElementById("login-name").value = "";
    document.getElementById("login-pass").value = "";
    showScreen("screen-login");
  });
}

// ---------- Init ----------
window.addEventListener("DOMContentLoaded", () => {
  buildStars();
  setupLogin();
  setupCountrySearch();
  setupChat();
  playSplash();
});
