import { AppLayout } from "@/components/layout/AppLayout";
import { MessageSquare, Send, Plus, Megaphone, BarChart2, Lightbulb, Trash2, Sparkles } from "lucide-react";
import { SterlingLogo } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { useToast } from "@/hooks/use-toast";
import sterlingStarImg from "@/assets/sterling-star.png";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: number;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  lastUpdated: number;
}

const STORAGE_KEY = "sterlingConversations";

function getConversations(): Conversation[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function saveConversations(convos: Conversation[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(convos));
}

function generateTitle(message: string): string {
  return message.slice(0, 28) + (message.length > 28 ? "..." : "");
}

export default function SterlingAI() {
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConvoId, setActiveConvoId] = useState<string | null>(null);
  const [streamingText, setStreamingText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (streamIntervalRef.current) {
        clearInterval(streamIntervalRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const stored = getConversations();
    setConversations(stored);
    if (stored.length > 0) {
      setActiveConvoId(stored[0].id);
    }
  }, []);

  const activeConvo = conversations.find(c => c.id === activeConvoId);
  const messages = activeConvo?.messages || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText]);

  const streamResponse = useCallback((text: string, convoId: string) => {
    // Clear any existing interval
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
    }
    
    setIsStreaming(true);
    setStreamingText("");
    let index = 0;
    
    streamIntervalRef.current = setInterval(() => {
      if (index < text.length) {
        setStreamingText(text.slice(0, index + 1));
        index++;
        scrollToBottom();
      } else {
        if (streamIntervalRef.current) {
          clearInterval(streamIntervalRef.current);
          streamIntervalRef.current = null;
        }
        setIsStreaming(false);
        
        // Add the complete message to conversation using the passed convoId
        setConversations(prev => {
          // Verify conversation still exists before updating
          const convoExists = prev.some(c => c.id === convoId);
          if (!convoExists) {
            console.warn("Conversation not found for streaming response:", convoId);
            return prev;
          }
          
          const updated = prev.map(c => {
            if (c.id === convoId) {
              return {
                ...c,
                messages: [...c.messages, { role: "assistant" as const, content: text, timestamp: Date.now() }],
                lastUpdated: Date.now()
              };
            }
            return c;
          });
          saveConversations(updated);
          return updated;
        });
        setStreamingText("");
      }
    }, 12);
  }, []);

  const chatMutation = useMutation({
    mutationFn: async ({ msg, convoId }: { msg: string; convoId: string }) => {
      const res = await apiRequest("POST", "/api/sterling/chat", { message: msg });
      const data = await res.json();
      return { response: data.content, convoId };
    },
    onSuccess: (data) => {
      if (data.response && data.convoId) {
        streamResponse(data.response, data.convoId);
      }
    },
    onError: (error: Error) => {
      toast({
        title: "Sterling couldn't respond",
        description: error.message || "Please try again in a moment.",
        variant: "destructive"
      });
    }
  });

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || chatMutation.isPending || isStreaming) return;

    const userMessage: Message = { role: "user", content: message, timestamp: Date.now() };
    let targetConvoId: string;
    
    // Check if we have an active conversation that still exists
    const activeExists = activeConvoId && conversations.some(c => c.id === activeConvoId);
    
    if (activeExists && activeConvoId) {
      // Add to existing conversation
      targetConvoId = activeConvoId;
      const updated = conversations.map(c => {
        if (c.id === activeConvoId) {
          return {
            ...c,
            messages: [...c.messages, userMessage],
            title: c.messages.length === 0 ? generateTitle(message) : c.title,
            lastUpdated: Date.now()
          };
        }
        return c;
      });
      setConversations(updated);
      saveConversations(updated);
    } else {
      // Create new conversation (either no active convo or it was deleted)
      const newConvo: Conversation = {
        id: Date.now().toString(),
        title: generateTitle(message),
        messages: [userMessage],
        lastUpdated: Date.now()
      };
      targetConvoId = newConvo.id;
      const updated = [newConvo, ...conversations];
      setConversations(updated);
      saveConversations(updated);
      setActiveConvoId(newConvo.id);
    }

    // Pass the targetConvoId so the response goes to the correct conversation
    chatMutation.mutate({ msg: message, convoId: targetConvoId });
    setMessage("");
  };

  const handleNewConversation = () => {
    const newConvo: Conversation = {
      id: Date.now().toString(),
      title: "New Conversation",
      messages: [],
      lastUpdated: Date.now()
    };
    const updated = [newConvo, ...conversations];
    setConversations(updated);
    saveConversations(updated);
    setActiveConvoId(newConvo.id);
  };

  const handleDeleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = conversations.filter(c => c.id !== id);
    setConversations(updated);
    saveConversations(updated);
    if (activeConvoId === id) {
      setActiveConvoId(updated.length > 0 ? updated[0].id : null);
    }
  };

  const presets = [
    { label: "Suggest a campaign", icon: Megaphone, prompt: "Suggest a creative marketing campaign for my business" },
    { label: "Creative ideas", icon: Sparkles, prompt: "Give me 5 creative content ideas for social media" },
    { label: "Analyze performance", icon: BarChart2, prompt: "Help me analyze my marketing performance" },
    { label: "Marketing strategy", icon: Lightbulb, prompt: "Create a marketing strategy for Q1" },
  ];

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    if (date.toDateString() === now.toDateString()) {
      return "Today";
    }
    return date.toLocaleDateString("en-US", { month: "numeric", day: "numeric", year: "numeric" });
  };

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-6rem)] -m-6 overflow-hidden">
        {/* Chat Sidebar */}
        <div className="w-72 border-r border-border bg-card flex flex-col">
          <div className="p-4 border-b border-border">
            <Button 
              onClick={handleNewConversation}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 font-bold flex items-center gap-3 shadow-lg shadow-primary/20"
              data-testid="button-new-conversation"
            >
              <Plus size={20} /> New Conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 space-y-1 py-4">
            <p className="text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-3 px-2">Recent Chats</p>
            {conversations.map((chat) => (
              <div
                key={chat.id}
                role="button"
                tabIndex={0}
                onClick={() => setActiveConvoId(chat.id)}
                onKeyDown={(e) => e.key === 'Enter' && setActiveConvoId(chat.id)}
                data-testid={`chat-history-${chat.id}`}
                className={cn(
                  "w-full text-left p-3 rounded-xl transition-all group flex items-center gap-3 cursor-pointer",
                  activeConvoId === chat.id 
                    ? "bg-primary/10 border border-primary/20 text-primary" 
                    : "hover:bg-muted/50 text-muted-foreground border border-transparent"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg transition-colors",
                  activeConvoId === chat.id ? "bg-primary/20" : "bg-muted group-hover:bg-muted-foreground/10"
                )}>
                  <MessageSquare size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{chat.title}</p>
                  <p className="text-[10px] opacity-60 mt-0.5">{formatDate(chat.lastUpdated)}</p>
                </div>
                <button
                  onClick={(e) => handleDeleteConversation(chat.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/20 rounded transition-all"
                  data-testid={`button-delete-chat-${chat.id}`}
                >
                  <Trash2 size={12} className="text-destructive" />
                </button>
              </div>
            ))}
            {conversations.length === 0 && (
              <p className="text-xs text-muted-foreground/50 text-center py-8">No conversations yet</p>
            )}
          </div>
        </div>

        {/* Main Chat Area - Sterling Design */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 flex flex-col bg-[#0A0C14] relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Header with Star Logo */}
          <div className="p-6 border-b border-white/10 relative z-10 bg-[#11141D]">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.3)]">
                <img 
                  src={sterlingStarImg} 
                  alt="Sterling" 
                  className="w-10 h-10 object-contain" 
                  data-testid="img-sterling-logo" 
                />
              </div>
              <div>
                <h1 
                  className="text-3xl font-display font-bold bg-gradient-to-r from-primary via-purple-400 to-primary bg-clip-text text-transparent tracking-tight" 
                  data-testid="text-sterling-title"
                >
                  Sterling
                </h1>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div 
            ref={messagesContainerRef}
            className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scrollbar-hide"
          >
            {messages.length === 0 && !isStreaming && !chatMutation.isPending && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 px-8">
                <div className="w-24 h-24 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.3)]">
                  <img src={sterlingStarImg} alt="Sterling" className="w-16 h-16 object-contain" />
                </div>
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold text-white mb-3">How can I help you grow today?</h3>
                  <p className="text-slate-400 font-medium leading-relaxed text-sm">
                    Ask me anything about campaign strategy, market analysis, creative ideas, or performance insights.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 w-full max-w-xl">
                  {presets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMessage(preset.prompt)}
                      data-testid={`preset-${idx}`}
                      className="p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all text-left group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3 group-hover:bg-primary/20 transition-colors">
                        <preset.icon size={20} className="text-primary" />
                      </div>
                      <p className="text-sm font-bold text-white">{preset.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {messages.map((msg, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                data-testid={`message-${msg.role}-${i}`}
              >
                <div
                  className={`max-w-[85%] p-5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-white font-medium rounded-br-none shadow-xl shadow-primary/20'
                      : 'bg-white/10 text-white rounded-bl-none border border-white/10 backdrop-blur-sm'
                  }`}
                >
                  {msg.role === 'user' ? (
                    <span>{msg.content}</span>
                  ) : (
                    <div className="prose prose-sm prose-invert prose-headings:text-white prose-strong:text-white prose-p:text-white/90 prose-p:mb-3 last:prose-p:mb-0 prose-li:text-white/90">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
            {/* Streaming response */}
            {isStreaming && streamingText && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="max-w-[85%] p-5 rounded-2xl rounded-bl-none text-sm leading-relaxed bg-white/10 text-white border border-white/10 backdrop-blur-sm">
                  <div className="prose prose-sm prose-invert prose-headings:text-white prose-strong:text-white prose-p:text-white/90 prose-p:mb-3 last:prose-p:mb-0 prose-li:text-white/90">
                    <ReactMarkdown>{streamingText}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            )}
            {chatMutation.isPending && !isStreaming && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-5 rounded-2xl rounded-bl-none border border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div className="p-6 bg-[#0A0C14] border-t border-white/10 relative z-10">
            <form onSubmit={handleSend} className="relative">
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your next marketing challenge..."
                data-testid="input-message"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-16 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 text-white placeholder:text-slate-500 transition-all shadow-inner"
              />
              <Button 
                type="submit"
                disabled={chatMutation.isPending || isStreaming || !message.trim()}
                size="icon"
                data-testid="button-send"
                className="absolute right-2 top-2 h-12 w-12 bg-primary hover:bg-primary/90 text-white rounded-xl transition-all disabled:opacity-30 shadow-lg"
              >
                <Send size={20} />
              </Button>
            </form>
            <p className="text-center text-[9px] text-slate-500 mt-4 font-medium uppercase tracking-widest">
              Sterling can make mistakes. Verify important info.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
