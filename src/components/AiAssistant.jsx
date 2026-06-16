import React, { useState, useRef, useEffect } from "react";
import axios from "../axios";

const SUGGESTIONS = [
  "Підбери авто до $15 000 для сім'ї",
  "Порівняй Toyota Camry та Skoda Octavia",
  "Які типові проблеми у BMW 3 серії?",
  "Що краще: бензин чи дизель?",
];

export const AiAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content: "Привіт! Я АвтоГуру 🚗\n\nДопоможу підібрати авто, порівняю моделі або розповім про технічні характеристики. Про що хочеш дізнатися?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [messages, isOpen]);

 const sendMessage = async (text) => {
  const userText = text || input.trim();
  if (!userText || isLoading) return;

  const newMessages = [...messages, { role: "user", content: userText }];
  setMessages(newMessages);
  setInput("");
  setIsLoading(true);

  try {
    const res = await axios.post("/api/ai/chat-with-cars", {
      messages: newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: res.data.reply || "Вибачте, сталася помилка." },
    ]);
  } catch {
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "⚠️ Не вдалося з'єднатися з сервером. Спробуйте пізніше." },
    ]);
  } finally {
    setIsLoading(false);
  }
};

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatText = (text) => {
    return text.split("\n").map((line, i) => (
      <React.Fragment key={i}>
        {line}
        {i < text.split("\n").length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <>
      {/* Floating кнопка */}
      <button
        className={`ai-fab ${isOpen ? "ai-fab--active" : ""}`}
        onClick={() => setIsOpen((o) => !o)}
        title="АвтоГуру — AI асистент"
      >
        {isOpen ? (
          <span className="ai-fab-icon">✕</span>
        ) : (
          <>
            <span className="ai-fab-icon">🤖</span>
            <span className="ai-fab-pulse" />
          </>
        )}
      </button>

      {/* Чат вікно */}
      {isOpen && (
        <div className="ai-chat">
          {/* Header */}
          <div className="ai-chat-header">
            <div className="ai-chat-header-info">
              <div className="ai-chat-avatar">🤖</div>
              <div>
                <div className="ai-chat-title">АвтоГуру</div>
                <div className="ai-chat-status">
                  <span className="ai-status-dot" />
                  AI асистент онлайн
                </div>
              </div>
            </div>
            <button className="ai-chat-close" onClick={() => setIsOpen(false)}>✕</button>
          </div>

          {/* Messages */}
          <div className="ai-chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`ai-msg ai-msg--${msg.role}`}>
                {msg.role === "assistant" && (
                  <div className="ai-msg-avatar">🤖</div>
                )}
                <div className="ai-msg-bubble">
                  {formatText(msg.content)}
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="ai-msg ai-msg--assistant">
                <div className="ai-msg-avatar">🤖</div>
                <div className="ai-msg-bubble ai-typing">
                  <span /><span /><span />
                </div>
              </div>
            )}

            {/* Suggestions — тільки на початку */}
            {messages.length === 1 && !isLoading && (
              <div className="ai-suggestions">
                {SUGGESTIONS.map((s, i) => (
                  <button key={i} className="ai-suggestion-btn" onClick={() => sendMessage(s)}>
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="ai-chat-input-wrap">
            <textarea
              ref={inputRef}
              className="ai-chat-input"
              placeholder="Запитай про будь-яке авто..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              rows={1}
              disabled={isLoading}
            />
            <button
              className="ai-send-btn"
              onClick={() => sendMessage()}
              disabled={!input.trim() || isLoading}
            >
              ➤
            </button>
          </div>
        </div>
      )}
    </>
  );
};
