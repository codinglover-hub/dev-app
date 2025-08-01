import React, { useState } from "react";
import axios from "axios";

export default function ChatPanel() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    try {
      const res = await axios.post("http://localhost:8000/api/query", {
        question: input,
      });

      const botMessage = {
        sender: "bot",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "❌ Could not get a response." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="bg-white/70 backdrop-blur-md shadow-xl p-6 rounded-2xl border border-gray-300 flex flex-col h-[600px]">
      <h2 className="text-2xl font-bold mb-4 text-blue-700 flex items-center gap-2">
        💬 Chat with Code
      </h2>

      <div className="flex-1 overflow-y-auto space-y-3 pr-1">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`px-4 py-3 rounded-xl max-w-[80%] text-sm whitespace-pre-wrap ${
              msg.sender === "user"
                ? "ml-auto bg-blue-500 text-white rounded-tr-none"
                : "mr-auto bg-gray-200 text-gray-800 rounded-tl-none"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="e.g., Where is the checkout logic?"
          className="flex-1 px-4 py-2 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
        <button
          onClick={sendMessage}
          className="bg-blue-600 text-white font-medium px-5 py-2 rounded-xl hover:bg-blue-700 transition-all"
        >
          Send
        </button>
      </div>
    </div>
  );
}
