import React, { useState } from "react";
<img
  src="/upjaoo_logo.png"
  alt="Upjaoo Logo"
  className="h-8 w-8 rounded-full bg-white object-contain"
/>


const ChatInterface = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "🌾 Welcome to Upjaoo — Your Smart Farm Assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");

  const toggleChat = () => setIsOpen(!isOpen);

  const sendMessage = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: "user", text: input }]);
    setInput("");

    // Simulated bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "✅ Got it! Our Upjaoo team will assist you shortly.",
        },
      ]);
    }, 1000);
  };

  // ✅ Fallback logo handler
  const logoSrc = upjaooLogo || `${import.meta.env.BASE_URL}upjaoo_logo.png`;

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-all duration-300"
        >
          💬
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="w-96 h-[600px] bg-white shadow-2xl rounded-2xl flex flex-col overflow-hidden border border-green-400 transition-all duration-300 relative">
          {/* Header */}
          <div className="bg-green-600 text-white p-3 flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img
                src={logoSrc}
                alt="Upjaoo Logo"
                className="h-8 w-8 rounded-full bg-white object-contain"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = `${import.meta.env.BASE_URL}upjaoo_logo.png`;
                }}
              />
              <h2 className="font-semibold text-lg">Upjaoo AI Assistant</h2>
            </div>
            <button
              onClick={toggleChat}
              className="text-white hover:text-gray-200 text-lg font-bold"
            >
              ✕
            </button>
          </div>

          {/* Messages Section */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gradient-to-b from-green-50 to-white">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-3 rounded-xl text-sm max-w-[80%] ${
                  msg.sender === "user"
                    ? "bg-green-100 self-end ml-auto"
                    : "bg-green-50 border border-green-200"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>

          {/* Input Section */}
          <div className="p-3 bg-gray-100 flex space-x-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 border border-gray-300 rounded-xl p-2 outline-none focus:border-green-500"
            />
            <button
              onClick={sendMessage}
              className="bg-green-600 text-white px-4 py-2 rounded-xl hover:bg-green-700 transition-all"
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
