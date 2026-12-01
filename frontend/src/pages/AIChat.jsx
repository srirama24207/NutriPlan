
import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft, Send, Bot, User, Sparkles, LoaderCircle,
  MessageCircle, RotateCcw
} from "lucide-react";
import API from "../services/api";

function AIChat() {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Hello! I'm your NutriPlan AI Assistant. Ask me about ingredients, recipes, food choices, or general nutrition information.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const sendMessage = async (e) => {
    e.preventDefault();

    const message = input.trim();
    if (!message || loading) return;

    setMessages((current) => [
      ...current,
      { role: "user", content: message },
    ]);

    setInput("");
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/ai/ask", { message });

      setMessages((current) => [
        ...current,
        {
          role: "assistant",
          content: response.data.answer || "I couldn't generate a response. Please try again.",
        },
      ]);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to contact the AI assistant. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const suggestions = [
    "Suggest a balanced lunch using rice and vegetables.",
    "What can I prepare with tomatoes and paneer?",
    "Explain the difference between protein and carbohydrates.",
    "Give me ideas for a simple breakfast.",
  ];

  const resetChat = () => {
    setMessages([
      {
        role: "assistant",
        content: "Hello! I'm your NutriPlan AI Assistant. What would you like to know?",
      },
    ]);
    setError("");
  };

  return (
    <div className="min-h-screen bg-[#fafbf7]">
      <header className="border-b border-[#e8ede5] bg-white">
        <div className="np-container flex h-20 items-center justify-between">
          <Link to="/dashboard" className="np-heading text-2xl font-bold text-[#344e3a]">NutriPlan</Link>
          <Link to="/dashboard" className="flex items-center gap-2 text-sm font-semibold text-[#607f60]">
            <ArrowLeft size={17} /> Dashboard
          </Link>
        </div>
      </header>

      <main className="np-container py-8">
        <div className="mb-7">
          <p className="np-eyebrow mb-3">Your food companion</p>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="np-heading text-4xl font-bold text-[#26372c]">AI Food Assistant</h1>
              <p className="mt-2 text-[#718075]">Ask questions and explore food ideas with AI.</p>
            </div>
            <button onClick={resetChat} className="np-button-secondary">
              <RotateCcw size={16} /> New Chat
            </button>
          </div>
        </div>

        <section className="overflow-hidden rounded-3xl border border-[#e8ede5] bg-white shadow-[0_12px_35px_rgba(48,76,52,0.06)]">
          <div className="flex items-center gap-3 bg-[#eaf1e7] px-5 py-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#49674d]">
              <Bot size={23} />
            </div>
            <div>
              <h2 className="font-bold text-[#344e3a]">NutriPlan Assistant</h2>
              <p className="text-xs text-[#718075]">Powered by Gemini AI</p>
            </div>
            <span className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-[#49674d]">
              <span className="h-2 w-2 rounded-full bg-[#789777]" /> Ready
            </span>
          </div>

          <div className="h-[480px] space-y-5 overflow-y-auto bg-[#fcfdfb] p-5 md:p-7">
            {messages.map((item, index) => (
              <div key={index} className={`flex gap-3 ${item.role === "user" ? "justify-end" : "justify-start"}`}>
                {item.role === "assistant" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#eaf1e7] text-[#49674d]">
                    <Bot size={19} />
                  </div>
                )}

                <div className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-7 ${
                  item.role === "user"
                    ? "rounded-br-sm bg-[#49674d] text-white"
                    : "rounded-bl-sm border border-[#e8ede5] bg-white text-[#526354]"
                }`}>
                  {item.content}
                </div>

                {item.role === "user" && (
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#49674d] text-white">
                    <User size={18} />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#eaf1e7] text-[#49674d]">
                  <Bot size={19} />
                </div>
                <div className="flex items-center gap-2 rounded-2xl border border-[#e8ede5] bg-white px-4 py-3 text-sm text-[#718075]">
                  <LoaderCircle size={16} className="animate-spin" />
                  Thinking...
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {error && (
            <p className="border-t border-red-100 bg-red-50 px-5 py-3 text-sm text-red-700">{error}</p>
          )}

          <form onSubmit={sendMessage} className="flex gap-3 border-t border-[#e8ede5] bg-white p-4 md:p-5">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about recipes, ingredients or nutrition..."
              className="min-w-0 flex-1 rounded-xl border border-[#dce6d8] px-4 py-3 text-sm outline-none focus:border-[#789777]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#49674d] text-white transition hover:bg-[#344e3a] disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Send message"
            >
              <Send size={19} />
            </button>
          </form>
        </section>

        <section className="mt-7">
          <div className="mb-3 flex items-center gap-2 text-sm font-bold text-[#49674d]">
            <Sparkles size={17} /> Suggested questions
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {suggestions.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => setInput(suggestion)}
                className="rounded-xl border border-[#e8ede5] bg-white p-4 text-left text-sm text-[#526354] transition hover:border-[#b2c9ad] hover:bg-[#f2f6f0]"
              >
                <MessageCircle size={16} className="mb-2 text-[#789777]" />
                {suggestion}
              </button>
            ))}
          </div>
        </section>

        <p className="mt-6 text-center text-xs leading-5 text-[#8b978d]">
          AI responses are for general food and nutrition information, not medical advice. Check ingredient labels and allergy information independently.
        </p>
      </main>
    </div>
  );
}

export default AIChat;
