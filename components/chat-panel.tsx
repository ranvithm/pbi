"use client";

import type React from "react";

import { useState, useRef, useEffect } from "react";
import { Send, X, Loader2, Bot, User, Sparkles } from "lucide-react";

interface Message {
  id: string;
  type: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export function ChatPanel() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "assistant",
      content:
        "Hello! I'm your Analytics AI Assistant. I can help you understand your dashboards, explain metrics, and answer questions about your data. How can I help you today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: input,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const responses = [
        "Based on the current metrics, your revenue has increased by 12.5% this month. Would you like me to break this down by product category?",
        "The customer acquisition cost is trending upward. This might be due to increased marketing spend. Would you like to see the ROI analysis?",
        "Your conversion rate has decreased slightly, but your average order value has increased by 5.8%, which is a positive indicator for revenue growth.",
        "I can help you drill down into specific reports. Which metric would you like to explore further?",
      ];
      const randomResponse =
        responses[Math.floor(Math.random() * responses.length)];

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "assistant",
        content: randomResponse,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
      setIsLoading(false);
    }, 800);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
  };

  return (
    <div className="relative flex w-full h-screen flex-col backdrop-blur-xl bg-gradient-to-br from-background/95 via-background/90 to-background/95 border-l border-border/50 shadow-2xl lg:w-lg">
      {/* Premium Header with Gradient */}
      <div className="relative flex items-center justify-between px-6 py-5 border-b border-border/50 bg-gradient-to-r from-primary/5 via-accent/5 to-primary/5">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 rounded-full blur-md animate-pulse" />
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-lg">
              <Sparkles size={20} className="text-primary-foreground" />
            </div>
          </div>
          <div>
            <h3 className="font-bold text-base text-primary flex items-center gap-2">
              AI Analytics Copilot
            </h3>
            <p className="text-xs text-primary font-medium">
              Powered by Advanced AI
            </p>
          </div>
        </div>
        <button
          className="group rounded-full p-2 hover:bg-destructive/10 transition-all duration-300 hover:rotate-90"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <X size={18} className="text-muted-foreground group-hover:text-destructive transition-colors" />
        </button>
      </div>

      {/* Premium Messages Container */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6 scrollbar-thin scrollbar-thumb-primary/20 scrollbar-track-transparent">
        {messages.map((message, index) => (
          <div
            key={message.id}
            className={`flex gap-3 items-start animate-in fade-in slide-in-from-bottom-4 duration-500 ${
              message.type === "user" ? "flex-row-reverse" : "flex-row"
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            {/* Avatar */}
            <div
              className={`flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center shadow-lg ${
                message.type === "user"
                  ? "bg-gradient-to-br from-primary via-primary to-primary/80"
                  : "bg-gradient-to-br from-accent via-accent/90 to-accent/80"
              }`}
            >
              {message.type === "user" ? (
                <User size={16} className="text-primary-foreground" />
              ) : (
                <Bot size={16} className="text-accent-foreground" />
              )}
            </div>

            {/* Message Content */}
            <div className={`flex flex-col gap-1.5 max-w-[280px] ${message.type === "user" ? "items-end" : "items-start"}`}>
              <div
                className={`group relative rounded-2xl px-4 py-3 text-sm leading-relaxed shadow-sm transition-all duration-300 hover:shadow-md ${
                  message.type === "user"
                    ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground rounded-tr-sm"
                    : "bg-gradient-to-br from-card to-card/80 text-card-foreground border border-border/50 rounded-tl-sm backdrop-blur-sm"
                }`}
              >
                <p className="text-[13px] leading-relaxed">{message.content}</p>

                {/* Premium hover effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-300 ${
                  message.type === "user"
                    ? "from-white to-transparent"
                    : "from-primary to-transparent"
                }`} />
              </div>

              {/* Timestamp */}
              <span className="text-[10px] text-muted-foreground/60 font-medium px-1">
                {formatTime(message.timestamp)}
              </span>
            </div>
          </div>
        ))}

        {/* Premium Loading State */}
        {isLoading && (
          <div className="flex gap-3 items-start animate-in fade-in slide-in-from-bottom-4">
            <div className="flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-gradient-to-br from-accent via-accent/90 to-accent/80 shadow-lg">
              <Bot size={16} className="text-accent-foreground" />
            </div>
            <div className="bg-gradient-to-br from-card to-card/80 border border-border/50 rounded-2xl rounded-tl-sm px-4 py-3 backdrop-blur-sm shadow-sm">
              <div className="flex items-center gap-2">
                <Loader2 size={14} className="animate-spin text-primary" />
                <span className="text-xs text-muted-foreground">Analyzing...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Premium Input Container */}
      <form
        onSubmit={handleSendMessage}
        className="relative border-t border-border/50 bg-gradient-to-b from-background/80 to-background/95 backdrop-blur-xl px-6 py-5"
      >
        <div className="relative flex gap-3 items-end">
          <div className="flex-1 relative group">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about your data..."
              className="w-full rounded-2xl bg-background/50 backdrop-blur-sm px-5 py-3.5 pr-12 text-sm text-foreground placeholder-muted-foreground/50 outline-none border border-border/50 focus:border-primary/50 focus:ring-4 focus:ring-primary/10 transition-all duration-300 shadow-sm hover:shadow-md"
            />
            {/* Input decoration */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/5 to-accent/5 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none" />
          </div>

          {/* Premium Send Button */}
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="relative flex-shrink-0 group rounded-2xl bg-gradient-to-br from-primary via-primary to-primary/90 px-5 py-3.5 text-primary-foreground shadow-lg hover:shadow-xl hover:shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />

            {/* Button glow effect */}
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Subtle hint text */}
        <p className="text-[10px] text-muted-foreground/40 mt-3 text-center font-medium">
          Press Enter to send • AI-powered analytics assistance
        </p>
      </form>
    </div>
  );
}
