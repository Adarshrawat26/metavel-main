import { useState, useRef, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Send, X, Bot, User, Sparkles } from "lucide-react";
import type { ChatMessage } from "../../types";
import { sendChatMessage, mockChatHistory } from "../../services/mockData";

interface ChatbotSidebarProps {
  keyword?: string;
  onClose: () => void;
}

export function ChatbotSidebar({ keyword, onClose }: ChatbotSidebarProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(mockChatHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const response = await sendChatMessage(input);
      const assistantMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, assistantMessage]);
    } catch (error) {
      console.error("Chat error:", error);
    } finally {
      setLoading(false);
    }
  };

  const suggestedPrompts = [
    "What is reason of poverty?",
    "Tell me about education problems",
    "Why is unemployment high?",
    "Water shortage issues"
  ];

  return (
    <Card className="w-[320px] h-full flex flex-col shadow-sm border">
      <CardHeader className="bg-black text-white p-4 border-b border-[#FF7A45]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded bg-[#FF7A45] flex items-center justify-center">
              <Bot className="size-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-black uppercase tracking-tight">AI Assistant</CardTitle>
              <p className="text-[10px] text-white/50 font-black uppercase tracking-widest">
                CG Intelligence
              </p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-white hover:bg-white/10 size-6 p-0"
          >
            <X className="size-3" />
          </Button>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0 bg-white dark:bg-background">
        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 space-y-3">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex gap-2 ${
                message.role === "user" ? "justify-end" : "justify-start"
              }`}
            >
              {message.role === "assistant" && (
                <div className="size-6 rounded bg-black flex items-center justify-center flex-shrink-0 border border-[#FF7A45]">
                  <Bot className="size-3 text-[#FF7A45]" />
                </div>
              )}
              <div
                className={`max-w-[85%] rounded-lg px-3 py-2 ${
                  message.role === "user"
                    ? "bg-[#FF7A45] text-white"
                    : "bg-black/5 dark:bg-white/5 text-foreground border border-black/10 dark:border-white/10"
                }`}
              >
                <p className="text-xs leading-relaxed">{message.content}</p>
                <span className="text-[10px] opacity-50 mt-1 block font-semibold">
                  {new Date(message.timestamp).toLocaleTimeString()}
                </span>
              </div>
              {message.role === "user" && (
                <div className="size-6 rounded bg-[#FF7A45] flex items-center justify-center flex-shrink-0">
                  <User className="size-3 text-white" />
                </div>
              )}
            </div>
          ))}
          {loading && (
            <div className="flex gap-2">
              <div className="size-6 rounded bg-black flex items-center justify-center flex-shrink-0 border border-[#FF7A45]">
                <Bot className="size-3 text-[#FF7A45]" />
              </div>
              <div className="bg-black/5 dark:bg-white/5 rounded-lg px-3 py-2 border border-black/10 dark:border-white/10">
                <div className="flex gap-1">
                  <span className="size-1.5 bg-[#FF7A45] rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="size-1.5 bg-[#FF7A45] rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="size-1.5 bg-[#FF7A45] rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Prompts */}
        {messages.length <= 1 && (
          <div className="px-3 pb-2 space-y-2 border-t border-black/5 dark:border-white/5 pt-2">
            <p className="text-[10px] font-black text-black/30 dark:text-white/30 uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="size-2.5" />
              Quick Questions
            </p>
            <div className="flex flex-wrap gap-1.5">
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(prompt)}
                  className="text-[10px] px-2 py-1 rounded bg-black/5 dark:bg-white/5 text-foreground hover:bg-[#FF7A45] hover:text-white transition-all font-semibold border border-black/10 dark:border-white/10 hover:border-[#FF7A45]"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="p-3 border-t border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02]">
          <div className="flex gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask about issues..."
              disabled={loading}
              className="flex-1 text-xs h-8"
            />
            <Button
              onClick={handleSend}
              disabled={loading || !input.trim()}
              className="bg-[#FF7A45] hover:bg-[#F26636] text-white h-8 px-3"
            >
              <Send className="size-3" />
            </Button>
          </div>
          <p className="text-[9px] text-black/20 dark:text-white/20 mt-1.5 text-center font-black uppercase tracking-widest">
            AI • CG Intelligence
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
