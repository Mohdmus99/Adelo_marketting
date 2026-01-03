import { AppLayout } from "@/components/layout/AppLayout";
import { MessageSquare, Send, Plus, Megaphone, BarChart2, Lightbulb, Trash2, Sparkles } from "lucide-react";
import { SterlingLogo } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { useToast } from "@/hooks/use-toast";
import { Card } from "@/components/ui/card";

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
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [pendingResponse, setPendingResponse] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const shouldScrollRef = useRef(false);

  useEffect(() => {
    return () => {
      if (typingIntervalRef.current) {
        clearInterval(typingIntervalRef.current);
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

  const scrollToBottom = useCallback(() => {
    if (shouldScrollRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (shouldScrollRef.current) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      shouldScrollRef.current = false;
    }
  }, [messages]);

  const startTypingEffect = useCallback((text: string, convoId: string) => {
    if (typingIntervalRef.current) {
      clearInterval(typingIntervalRef.current);
    }
    
    setIsTyping(true);
    setDisplayText("");
    let charIndex = 0;
    const charsPerTick = 3;
    
    typingIntervalRef.current = setInterval(() => {
      if (charIndex < text.length) {
        charIndex = Math.min(charIndex + charsPerTick, text.length);
        setDisplayText(text.slice(0, charIndex));
      } else {
        if (typingIntervalRef.current) {
          clearInterval(typingIntervalRef.current);
          typingIntervalRef.current = null;
        }
        
        setConversations(prev => {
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
        
        setDisplayText("");
        setIsTyping(false);
        setPendingResponse(null);
        shouldScrollRef.current = true;
      }
    }, 20);
  }, []);

  const chatMutation = useMutation({
    mutationFn: async ({ msg, convoId }: { msg: string; convoId: string }) => {
      const res = await apiRequest("POST", "/api/sterling/chat", { message: msg });
      const data = await res.json();
      return { response: data.response, convoId };
    },
    onSuccess: (data) => {
      if (data.response && data.convoId) {
        setPendingResponse(data.response);
        startTypingEffect(data.response, data.convoId);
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
    if (!message.trim() || chatMutation.isPending || isTyping) return;

    const userMessage: Message = { role: "user", content: message, timestamp: Date.now() };
    let targetConvoId: string;
    
    const activeExists = activeConvoId && conversations.some(c => c.id === activeConvoId);
    
    if (activeExists && activeConvoId) {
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

    shouldScrollRef.current = true;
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
      <div className="flex h-full min-h-[calc(100vh-8rem)] -m-8">
        {/* Chat Sidebar */}
        <div className="w-72 border-r border-border bg-card flex flex-col shrink-0">
          <div className="p-4 border-b border-border">
            <Button 
              onClick={handleNewConversation}
              className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-12 font-bold flex items-center gap-3"
              data-testid="button-new-conversation"
            >
              <Plus size={18} /> New Conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 py-4">
            <p className="text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest mb-3 px-2">Recent Chats</p>
            <div className="space-y-1">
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
                      ? "bg-primary/10 border border-primary/20" 
                      : "hover:bg-muted/50 border border-transparent"
                  )}
                >
                  <div className={cn(
                    "p-2 rounded-lg",
                    activeConvoId === chat.id ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  )}>
                    <MessageSquare size={14} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={cn("text-xs font-semibold truncate", activeConvoId === chat.id && "text-primary")}>{chat.title}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{formatDate(chat.lastUpdated)}</p>
                  </div>
                  <button
                    onClick={(e) => handleDeleteConversation(chat.id, e)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-destructive/10 rounded-lg transition-all"
                    data-testid={`button-delete-chat-${chat.id}`}
                  >
                    <Trash2 size={12} className="text-destructive" />
                  </button>
                </div>
              ))}
            </div>
            {conversations.length === 0 && (
              <p className="text-xs text-muted-foreground/50 text-center py-8">No conversations yet</p>
            )}
          </div>
        </div>

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 relative">
          {/* Header */}
          <div className="p-5 border-b border-white/5 bg-slate-900/80 backdrop-blur-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <SterlingLogo size={28} />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-white" data-testid="text-sterling-title">
                  Sterling
                </h1>
                <p className="text-xs text-slate-400">Your AI marketing strategist</p>
              </div>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 && !isTyping && !chatMutation.isPending ? (
              <div className="h-full flex flex-col items-center justify-center text-center px-8">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6">
                  <SterlingLogo size={40} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">How can I help you grow today?</h3>
                <p className="text-slate-400 text-sm mb-8 max-w-md">
                  Ask me about campaign strategy, market analysis, creative ideas, or performance insights.
                </p>
                
                <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
                  {presets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMessage(preset.prompt)}
                      data-testid={`preset-${idx}`}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/30 transition-all text-left group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center mb-2 group-hover:bg-primary/20 transition-colors">
                        <preset.icon size={16} className="text-primary" />
                      </div>
                      <p className="text-sm font-medium text-white">{preset.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 max-w-3xl mx-auto">
                {messages.map((msg, i) => (
                  <div 
                    key={i} 
                    className={cn("flex", msg.role === 'user' ? 'justify-end' : 'justify-start')}
                    data-testid={`message-${msg.role}-${i}`}
                  >
                    <div
                      className={cn(
                        "max-w-[80%] px-4 py-3 rounded-2xl text-sm",
                        msg.role === 'user'
                          ? 'bg-primary text-white rounded-br-md'
                          : 'bg-white/10 text-white rounded-bl-md border border-white/10'
                      )}
                    >
                      <div className="prose prose-sm prose-invert prose-p:my-2 prose-headings:my-3 prose-li:my-1">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Typing indicator / Streaming text */}
                {(isTyping || chatMutation.isPending) && (
                  <div className="flex justify-start">
                    <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-bl-md text-sm bg-white/10 text-white border border-white/10">
                      {displayText ? (
                        <div className="prose prose-sm prose-invert prose-p:my-2 prose-headings:my-3 prose-li:my-1">
                          <ReactMarkdown>{displayText}</ReactMarkdown>
                          <span className="inline-block w-1 h-4 bg-primary animate-pulse ml-0.5" />
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 py-1">
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                          <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                        </div>
                      )}
                    </div>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-white/5 bg-slate-900/80 backdrop-blur-sm">
            <form onSubmit={handleSend} className="max-w-3xl mx-auto">
              <div className="relative">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your next marketing challenge..."
                  data-testid="input-message"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-5 pr-14 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 text-white placeholder:text-slate-500 transition-all"
                />
                <Button 
                  type="submit"
                  disabled={chatMutation.isPending || isTyping || !message.trim()}
                  size="icon"
                  data-testid="button-send"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-10 w-10 bg-primary hover:bg-primary/90 text-white rounded-lg disabled:opacity-30"
                >
                  <Send size={18} />
                </Button>
              </div>
              <p className="text-center text-[10px] text-slate-500 mt-3 font-medium">
                Sterling can make mistakes. Verify important info.
              </p>
            </form>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
