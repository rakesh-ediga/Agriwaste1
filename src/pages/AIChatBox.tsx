import React, { useState, useEffect, useRef } from "react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const AIChatBox: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [sessionId] = useState<string>(() => Date.now().toString()); // one session per page load
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Load chat history when component mounts
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`http://localhost:8080/api/ai/chat/${sessionId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.messages) {
            setMessages(
              data.messages
                .filter((m: any) => m.role === "user" || m.role === "assistant")
                .map((m: any) => ({ role: m.role, content: m.content }))
            );
          }
        }
      } catch (err) {
        console.error("Failed to fetch history:", err);
      }
    };

    fetchHistory();
  }, [sessionId]);

  // Send new message
  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { role: "user", content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:8080/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input, sessionId }),
      });

      const data = await response.json();
      if (data.reply) {
        const botMessage: Message = { role: "assistant", content: data.reply };
        setMessages((prev) => [...prev, botMessage]);
      }
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "⚠️ Failed to connect to AI server." },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat history (both frontend + backend)
  const clearChat = async () => {
    try {
      await fetch(`http://localhost:8080/api/ai/chat/${sessionId}`, {
        method: "DELETE",
      });
      setMessages([]);
    } catch (err) {
      console.error("Failed to clear chat:", err);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex flex-col items-center py-8 px-4">
      {/* Header */}
      <div className="max-w-3xl w-full mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-emerald-800 mb-2">AgriBot 🤖</h1>
          <p className="text-slate-600">
            Ask anything about agriculture, food waste reduction, or farming practices.
          </p>
        </div>
        <button
          onClick={clearChat}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl font-medium transition-all shadow-md"
        >
          Clear Chat
        </button>
      </div>

      {/* Chat Window */}
      <div className="max-w-3xl w-full flex flex-col bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-emerald-100 p-4">
        <div
          className="flex-1 overflow-y-auto space-y-4 mb-4 scrollbar-thin scrollbar-thumb-emerald-400 scrollbar-track-transparent"
          style={{ maxHeight: "60vh" }}
        >
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${
                msg.role === "user" ? "justify-end" : "justify-start"
              } animate-fadeIn`}
            >
              <div
                className={`px-4 py-2 rounded-2xl max-w-xs shadow-sm ${
                  msg.role === "user"
                    ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-br-none"
                    : "bg-gray-100 text-slate-800 rounded-bl-none"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start">
              <div className="px-4 py-2 bg-gray-100 text-slate-600 rounded-2xl animate-pulse shadow-sm">
                AgriBot is typing...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Box */}
        <div className="flex items-center space-x-2 border-t border-emerald-100 pt-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Type your agriculture question..."
            className="flex-1 border border-emerald-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 shadow-sm"
          />
          <button
            onClick={sendMessage}
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-full font-medium transition-all shadow-md disabled:opacity-50"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default AIChatBox;
