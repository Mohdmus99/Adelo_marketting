import { AppLayout } from "@/components/layout/AppLayout";
import { MessageSquare, Send, Plus, Megaphone, BarChart2, Lightbulb, Trash2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef, useCallback } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { useToast } from "@/hooks/use-toast";
import sterlingStarImg from "@/assets/sterling-star.png";
import { PageTransition } from "@/components/PageTransition";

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
  const streamIntervalRef = useRef<NodeJS.Timeout | null>(null);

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

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, streamingText, scrollToBottom]);

  const streamResponse = useCallback((text: string, convoId: string) => {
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
        
        setConversations(prev => {
          const convoExists = prev.some(c => c.id === convoId);
          if (!convoExists) return prev;
          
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
  }, [scrollToBottom]);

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

    chatMutation.mutate({ msg: message, convoId: targetConvoId });
    setMessage("");
  };

  const handleNewConversation = () => {
    if (streamIntervalRef.current) {
      clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
    setIsStreaming(false);
    setStreamingText("");
    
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
    setMessage("");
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

  const isInputDisabled = chatMutation.isPending || isStreaming;

  return (
    <AppLayout>
      <PageTransition>
        <div className="h-[calc(100vh-4rem)] flex -m-8 -mt-6">
          {/* Chat History Sidebar */}
          <div className="w-64 border-r border-border bg-card flex flex-col shrink-0">
            <div className="p-3 border-b border-border">
              <Button 
                onClick={handleNewConversation}
                className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-10 font-semibold flex items-center gap-2 text-sm"
                data-testid="button-new-conversation"
              >
                <Plus size={16} /> New Chat
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto px-2 py-3">
              <p className="text-[10px] font-semibold text-muted-foreground/60 uppercase tracking-wider mb-2 px-2">Recent Chats</p>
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
                      "w-full text-left p-2.5 rounded-lg transition-all group flex items-center gap-2.5 cursor-pointer",
                      activeConvoId === chat.id 
                        ? "bg-primary/10 text-primary" 
                        : "hover:bg-muted/50 text-muted-foreground"
                    )}
                  >
                    <MessageSquare size={14} className="shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium truncate">{chat.title}</p>
                      <p className="text-[10px] opacity-50">{formatDate(chat.lastUpdated)}</p>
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
                  <p className="text-xs text-muted-foreground/50 text-center py-6">No conversations yet</p>
                )}
              </div>
            </div>
          </div>

          {/* Main Chat Area */}
          <div className="flex-1 flex flex-col bg-slate-950 min-w-0">
            {/* Header */}
            <div className="h-14 px-6 border-b border-white/10 flex items-center gap-3 shrink-0 bg-slate-950">
              <div className="w-8 h-8 flex items-center justify-center">
                <img 
                  src={sterlingStarImg} 
                  alt="Sterling" 
                  className="w-6 h-6 object-contain" 
                  data-testid="img-sterling-logo" 
                />
              </div>
              <h1 className="text-lg font-display font-bold text-white" data-testid="text-sterling-title">
                Sterling
              </h1>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6">
              {messages.length === 0 && !isStreaming && !chatMutation.isPending ? (
                <div className="h-full flex flex-col items-center justify-center text-center px-4">
                  <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <img src={sterlingStarImg} alt="Sterling" className="w-12 h-12 object-contain" />
                  </div>
                  <h2 className="text-2xl font-display font-bold text-white mb-3">How can I help you grow today?</h2>
                  <p className="text-slate-400 text-sm mb-8 max-w-md">
                    I'm Sterling, your AI marketing strategist. Ask me about campaigns, content ideas, or growth strategies.
                  </p>
                  <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
                    {presets.map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => setMessage(preset.prompt)}
                        data-testid={`preset-${idx}`}
                        className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all text-left"
                      >
                        <preset.icon size={18} className="text-primary mb-2" />
                        <p className="text-sm font-medium text-white">{preset.label}</p>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="max-w-2xl mx-auto space-y-4">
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
                            ? 'bg-primary text-white rounded-br-sm'
                            : 'bg-white/10 text-white rounded-bl-sm border border-white/10'
                        )}
                      >
                        {msg.role === 'user' ? (
                          <span>{msg.content}</span>
                        ) : (
                          <div className="prose prose-sm prose-invert prose-p:my-1 prose-headings:my-2">
                            <ReactMarkdown>{msg.content}</ReactMarkdown>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {isStreaming && streamingText && (
                    <div className="flex justify-start">
                      <div className="max-w-[80%] px-4 py-3 rounded-2xl rounded-bl-sm bg-white/10 text-white border border-white/10">
                        <div className="prose prose-sm prose-invert prose-p:my-1">
                          <ReactMarkdown>{streamingText}</ReactMarkdown>
                        </div>
                      </div>
                    </div>
                  )}
                  
                  {chatMutation.isPending && !isStreaming && (
                    <div className="flex justify-start">
                      <div className="bg-white/10 px-4 py-3 rounded-2xl rounded-bl-sm border border-white/10">
                        <div className="flex gap-1">
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                        </div>
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-slate-950 shrink-0">
              <form onSubmit={handleSend} className="max-w-2xl mx-auto relative">
                <input
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your next marketing challenge..."
                  disabled={isInputDisabled}
                  data-testid="input-message"
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3.5 pl-4 pr-12 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 text-white placeholder:text-slate-500 disabled:opacity-50"
                />
                <Button 
                  type="submit"
                  disabled={isInputDisabled || !message.trim()}
                  size="icon"
                  data-testid="button-send"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 bg-primary hover:bg-primary/90 text-white rounded-lg disabled:opacity-30"
                >
                  <Send size={16} />
                </Button>
              </form>
              <p className="text-center text-[10px] text-slate-500 mt-2">
                Sterling can make mistakes. Verify important info.
              </p>
            </div>
          </div>
        </div>
      </PageTransition>
    </AppLayout>
  );
}
