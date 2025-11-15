// /mnt/d/Projects/UpjaooChatbot/frontend/upjaoo-frontend/src/App.jsx
import React, { useState, useEffect, useRef } from "react";
import "./index.css";

export default function App() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState(null);
  const [messages, setMessages] = useState([]);
  const [menu, setMenu] = useState([]);
  const [input, setInput] = useState("");
  const messagesRef = useRef(null);

  // translations
  const translations = {
    en: {
      welcome: "🌾 Hello! Welcome to Upjaoo — Your Smart Farm Assistant. How can I help?",
      choose: "Please select a language below or type it (Marathi / Hindi / English).",
      menuTitle: "Please choose an option:",
      products: "🧴 Upjaoo Products",
      soil: "🌱 Soil Testing",
      equipment: "🚜 Farm Equipment",
      weather: "☀️ Weather Report",
      other: "📞 Other Help",
      back: "⟲ Go Back",
      contact: "For more details please visit Upjaoo.in or contact our support team.",
      unknown: "Sorry — I didn't understand. Please choose a menu or type your question.",
    },
    hi: {
      welcome: "🌾 नमस्ते! उपजाऊ में आपका स्वागत है — आपका स्मार्ट खेती सहायक। मैं आपकी किस तरह मदद कर सकता हूँ?",
      choose: "कृपया भाषा चुनें या लिखें (मराठी / हिंदी / अंग्रेज़ी)।",
      menuTitle: "कृपया एक विकल्प चुनें:",
      products: "🧴 उपजाऊ उत्पाद",
      soil: "🌱 मृदा परीक्षण",
      equipment: "🚜 कृषि उपकरण",
      weather: "☀️ मौसम रिपोर्ट",
      other: "📞 अन्य सहायता",
      back: "⟲ वापस जाएं",
      contact: "अधिक जानकारी के लिए Upjaoo.in देखें या हमारी सपोर्ट टीम से संपर्क करें।",
      unknown: "क्षमा करें — मैं समझ नहीं पाया। कृपया विकल्प चुनें या प्रश्न टाइप करें।",
    },
    mr: {
      welcome: "🌾 नमस्कार! उपजाऊ मध्ये तुमचे स्वागत आहे — तुमचा स्मार्ट शेती सहाय्यक. मी तुम्हाला कशी मदत करू शकतो?",
      choose: "कृपया भाषा निवडा किंवा लिहा (मराठी / हिंदी / इंग्रजी).",
      menuTitle: "कृपया एक पर्याय निवडा:",
      products: "🧴 उपजाऊ उत्पादने",
      soil: "🌱 माती परीक्षण",
      equipment: "🚜 शेती उपकरणे",
      weather: "☀️ हवामान अहवाल",
      other: "📞 इतर मदत",
      back: "⟲ मागे जा",
      contact: "अधिक माहितीसाठी Upjaoo.in ला भेट द्या किंवा आमच्या सपोर्टशी संपर्क करा.",
      unknown: "मला समजले नाही. कृपया पर्याय निवडा किंवा प्रश्न टाइप करा.",
    },
  };

  // sub-options
  const subOptions = {
    products: {
      en: ["Fertilizers & Nutrients", "Crop Protection (Pesticides)", "Growth Boosters & Bio-stimulants"],
      hi: ["खाद एवं पोषक तत्व", "फसल रक्षा (कीटनाशक)", "वृद्धि बूस्टर और बायो-स्टिमुलेंट"],
      mr: ["खते व पोषक घटक", "पिक संरक्षण (किडनाशके)", "वाढी बूस्टर व बायो-स्टिम्युलेटर्स"],
    },
    soil: {
      en: ["How to collect a soil sample?", "Near me: Soil testing centers", "Request soil lab report"],
      hi: ["मिट्टी नमूना कैसे लें?", "पास के मिट्टी परीक्षण केंद्र", "मिट्टी रिपोर्ट प्राप्त करें"],
      mr: ["मातीचे नमुने कसे घ्यावे?", "जवळची माती चाचणी केंद्रे", "माती अहवाल मागवा"],
    },
    equipment: {
      en: ["Tractor attachments", "Spray pumps & sprayers", "Seed planters & sowing machines"],
      hi: ["ट्रैक्टर अटैचमेंट्स", "स्प्रे पंप और स्प्रेयर", "बीज बोने वाली मशीनें"],
      mr: ["ट्रॅक्टर अटॅचमेंट्स", "स्प्रे पंप व स्प्रेयर", "बियाणे रोपण यंत्रे"],
    },
    weather: {
      en: ["10-Day Forecast (demo)", "Rain probability", "Temperature trend"],
      hi: ["10-दिन का पूर्वानुमान (डेमो)", "बारिश की संभावना", "तापमान रुझान"],
      mr: ["10 दिवसांचा अंदाज (डेमो)", "पावसाची शक्यता", "तापमान प्रवृत्ती"],
    },
    other: {
      en: ["Contact Sales", "Order & Pricing", "General FAQs"],
      hi: ["सेल्स से संपर्क करें", "ऑर्डर और मूल्य", "सामान्य प्रश्न"],
      mr: ["सेल्सशी संपर्क करा", "ऑर्डर व किंमत", "सामान्य प्रश्न"],
    },
  };

  useEffect(() => {
    if (messagesRef.current) messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
  }, [messages]);

  const pushBot = (text) => setMessages((m) => [...m, { sender: "bot", text }]);
  const pushUser = (text) => setMessages((m) => [...m, { sender: "user", text }]);

  const openChat = () => {
    setOpen(true);
    setLang(null);
    setMenu([]);
    setMessages([]);
    pushBot(translations["en"].choose);
  };

  const chooseLanguage = (l) => {
    setLang(l);
    setMenu([
      { id: "soil", label: translations[l].soil },
      { id: "products", label: translations[l].products },
      { id: "equipment", label: translations[l].equipment },
      { id: "weather", label: translations[l].weather },
      { id: "other", label: translations[l].other },
    ]);
    pushBot(translations[l].welcome);
    pushBot(translations[l].menuTitle);
  };

  const chooseMenuItem = (id) => {
    const opts = subOptions[id] && subOptions[id][lang];
    if (!opts) return pushBot(translations[lang].unknown);
    opts.forEach((o) => pushBot("• " + o));
    pushBot(translations[lang].contact);
    setMenu([{ id: "back", label: translations[lang].back }]);
  };

  const goBack = () => chooseLanguage(lang);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    pushUser(text);
    setInput("");

    const t = text.toLowerCase();
    if (!lang) {
      if (t.includes("marathi")) return chooseLanguage("mr");
      if (t.includes("hindi")) return chooseLanguage("hi");
      if (t.includes("english")) return chooseLanguage("en");
      return pushBot("Please select a language first (Marathi / Hindi / English).");
    }
    const matched = menu.find((m) => (m.label || "").toLowerCase() === t);
    if (matched) {
      if (matched.id === "back") return goBack();
      return chooseMenuItem(matched.id);
    }
    pushBot(translations[lang].unknown);
  };

  const renderLanguageSelector = () => (
    <div className="lang-select">
      <div className="lang-instruction">{translations["en"].choose}</div>
      <div className="lang-buttons">
        <button onClick={() => chooseLanguage("mr")} className="lang-btn">मराठी</button>
        <button onClick={() => chooseLanguage("hi")} className="lang-btn">हिंदी</button>
        <button onClick={() => chooseLanguage("en")} className="lang-btn">English</button>
      </div>
    </div>
  );

  // ✅ FIX: Correct image path
  const logoPath = "/UPJAOO_Eng_logo-1-186x186.webp";

  return (
    <div className="site-root">
      <header className="site-hero">
        <div className="hero-inner">
          <div className="hero-left">
            <img src={logoPath} alt="Upjaoo Logo" className="site-logo" />
          </div>
          <div className="hero-right">
            <h1>🌾 Upjaoo — Smart Farm Assistant</h1>
            <p>Talk to the AI in Marathi, Hindi or English. Click the chat button to get started.</p>
          </div>
        </div>
      </header>

      <button className="floating-chat" onClick={() => openChat()}>💬</button>

      {open && (
        <div className="chat-panel">
          <div className="chat-head">
            <div className="chat-head-left">
              <img src={logoPath} alt="Upjaoo" className="chat-logo" />
              <div className="chat-title">Upjaoo AI Assistant</div>
            </div>
            <div className="chat-head-right">
              <button className="small" onClick={() => setOpen(false)}>Close ✕</button>
            </div>
          </div>

          <div className="chat-body" ref={messagesRef}>
            {!lang ? (
              <div className="welcome-block">
                <div className="welcome-text">👋 Hello Dear Farmer! I am your Upjaoo AI Farm Agent.</div>
                {renderLanguageSelector()}
                <div className="note">Tip: you can also type language name (Marathi/Hindi/English)</div>
              </div>
            ) : (
              <>
                <div className="messages">
                  {messages.map((m, i) => (
                    <div key={i} className={m.sender === "user" ? "msg user" : "msg bot"}>{m.text}</div>
                  ))}
                </div>
                {menu && menu.length > 0 && (
                  <div className="quick-menu">
                    {menu.map((it) => (
                      <button key={it.id} className="quick-btn" onClick={() => (it.id === "back" ? goBack() : chooseMenuItem(it.id))}>
                        {it.label}
                      </button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>

          <div className="chat-input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={lang ? "Type your message..." : "Type language name..."}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend} className="send-btn">Send</button>
          </div>
        </div>
      )}
    </div>
  );
}
