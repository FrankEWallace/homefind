import { motion } from "motion/react";
import { Send, Phone, Video, MoreVertical } from "lucide-react";
import { useState } from "react";

interface ChatScreenProps {
  onBack: () => void;
  agentName?: string;
}

interface Message {
  id: string;
  text: string;
  sender: "user" | "agent";
  timestamp: string;
}

const initialMessages: Message[] = [
  {
    id: "1",
    text: "Hello! I'm interested in the property in Masaki. Is it still available?",
    sender: "user",
    timestamp: "10:30 AM"
  },
  {
    id: "2",
    text: "Yes, it's still available! Would you like to schedule a viewing?",
    sender: "agent",
    timestamp: "10:32 AM"
  },
  {
    id: "3",
    text: "That would be great! I'm free this weekend.",
    sender: "user",
    timestamp: "10:35 AM"
  },
  {
    id: "4",
    text: "Perfect! I have Saturday at 2 PM available. Does that work for you?",
    sender: "agent",
    timestamp: "10:36 AM"
  }
];

export function ChatScreen({ onBack, agentName = "John Mwamba" }: ChatScreenProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState("");

  const handleSend = () => {
    if (inputValue.trim()) {
      const newMessage: Message = {
        id: Date.now().toString(),
        text: inputValue,
        sender: "user",
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit"
        })
      };
      setMessages([...messages, newMessage]);
      setInputValue("");

      // Simulate agent response
      setTimeout(() => {
        const agentResponse: Message = {
          id: (Date.now() + 1).toString(),
          text: "Thank you for your message. I'll get back to you shortly!",
          sender: "agent",
          timestamp: new Date().toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit"
          })
        };
        setMessages((prev) => [...prev, agentResponse]);
      }, 2000);
    }
  };

  return (
    <div className="fixed inset-0 bg-background flex flex-col">
      {/* Header */}
      <div className="bg-surface border-b border-border px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center gap-4">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white">
            {agentName.charAt(0)}
          </div>

          <div className="flex-1">
            <h4>{agentName}</h4>
            <p className="text-sm text-text-secondary">Property Agent • Online</p>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
            >
              <Phone className="w-5 h-5 text-text-secondary" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
            >
              <Video className="w-5 h-5 text-text-secondary" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 rounded-full hover:bg-background flex items-center justify-center transition-colors"
            >
              <MoreVertical className="w-5 h-5 text-text-secondary" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[70%] ${
                  message.sender === "user"
                    ? "bg-primary text-white"
                    : "bg-surface border border-border"
                } rounded-2xl px-4 py-3`}
              >
                <p className="mb-1">{message.text}</p>
                <p
                  className={`text-xs ${
                    message.sender === "user" ? "text-white/70" : "text-text-muted"
                  }`}
                >
                  {message.timestamp}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="bg-surface border-t border-border px-4 py-4">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="flex-1 px-4 py-3 rounded-full bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed shadow-custom-md hover:opacity-90 transition-opacity"
          >
            <Send className="w-5 h-5" />
          </motion.button>
        </div>
      </div>
    </div>
  );
}
