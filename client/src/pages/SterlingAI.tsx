import { AppLayout } from "@/components/layout/AppLayout";
import { MessageSquare, Send, Plus, Megaphone, BarChart2, Lightbulb, Trash2, Sparkles } from "lucide-react";
import { SterlingLogo } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState, useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";
import { useToast } from "@/hooks/use-toast";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface Conversation {
  id: string;
  title: string;
  messages: Message[];
}

const STORAGE_KEY = "sterlingConversations";

export default function SterlingAI() {
  const { toast } = useToast();
  const [input, setInput] = useState("");
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [typingText, setTypingText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load conversations from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setConversations(parsed);
        if (parsed.length > 0) {
          setActiveId(parsed[0].id);
        }
      }
    } catch (e) {
      console.error("Failed to load conversations", e);
    }
  }, []);

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    }
  }, [conversations]);

  const activeConvo = conversations.find(c => c.id === activeId);
  const messages = activeConvo?.messages || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const chatMutation = useMutation({
    mutationFn: async (msg: string) => {
      const res = await apiRequest("POST", "/api/sterling/chat", { message: msg });
      const data = await res.json();
      return data.response as string;
    },
    onSuccess: (response) => {
      if (!response) return;
      
      // Animate typing
      let i = 0;
      const interval = setInterval(() => {
        i += 5;
        if (i >= response.length) {
          clearInterval(interval);
          setTypingText("");
          
          // Add assistant message to conversation
          setConversations(prev => prev.map(c => {
            if (c.id === activeId) {
              return { ...c, messages: [...c.messages, { role: "assistant", content: response }] };
            }
            return c;
          }));
          setTimeout(scrollToBottom, 100);
        } else {
          setTypingText(response.slice(0, i));
        }
      }, 15);
    },
    onError: (error: Error) => {
      toast({
        title: "Sterling couldn't respond",
        description: error.message || "Please try again.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || chatMutation.isPending || typingText) return;

    const userMsg: Message = { role: "user", content: input };
    
    if (activeId && conversations.some(c => c.id === activeId)) {
      // Add to existing conversation
      setConversations(prev => prev.map(c => {
        if (c.id === activeId) {
          const newTitle = c.messages.length === 0 ? input.slice(0, 30) + (input.length > 30 ? "..." : "") : c.title;
          return { ...c, title: newTitle, messages: [...c.messages, userMsg] };
        }
        return c;
      }));
    } else {
      // Create new conversation
      const newConvo: Conversation = {
        id: Date.now().toString(),
        title: input.slice(0, 30) + (input.length > 30 ? "..." : ""),
        messages: [userMsg]
      };
      setConversations(prev => [newConvo, ...prev]);
      setActiveId(newConvo.id);
    }
    
    chatMutation.mutate(input);
    setInput("");
    setTimeout(scrollToBottom, 100);
  };

  const newConversation = () => {
    const newConvo: Conversation = {
      id: Date.now().toString(),
      title: "New Conversation",
      messages: []
    };
    setConversations(prev => [newConvo, ...prev]);
    setActiveId(newConvo.id);
  };

  const deleteConversation = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setConversations(prev => prev.filter(c => c.id !== id));
    if (activeId === id) {
      const remaining = conversations.filter(c => c.id !== id);
      setActiveId(remaining.length > 0 ? remaining[0].id : null);
    }
  };

  const presets = [
    { label: "Suggest a campaign", icon: Megaphone, prompt: "Suggest a creative marketing campaign for my business" },
    { label: "Creative ideas", icon: Sparkles, prompt: "Give me 5 creative content ideas for social media" },
    { label: "Analyze performance", icon: BarChart2, prompt: "Help me analyze my marketing performance" },
    { label: "Marketing strategy", icon: Lightbulb, prompt: "Create a marketing strategy for Q1" },
  ];

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-6rem)] -m-8">
        {/* Sidebar */}
        <div className="w-72 border-r border-border bg-card flex flex-col shrink-0">
          <div className="p-4 border-b border-border">
            <Button onClick={newConversation} className="w-full rounded-xl h-11" data-testid="button-new-conversation">
              <Plus size={18} className="mr-2" /> New Conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto p-3">
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3 px-2">Recent Chats</p>
            {conversations.map(chat => (
              <div
                key={chat.id}
                onClick={() => setActiveId(chat.id)}
                className={cn(
                  "flex items-center gap-3 p-3 rounded-xl cursor-pointer group mb-1",
                  activeId === chat.id ? "bg-primary/10 border border-primary/20" : "hover:bg-muted/50"
                )}
                data-testid={`chat-${chat.id}`}
              >
                <div className={cn("p-2 rounded-lg", activeId === chat.id ? "bg-primary/20 text-primary" : "bg-muted")}>
                  <MessageSquare size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className={cn("text-xs font-semibold truncate", activeId === chat.id && "text-primary")}>{chat.title}</p>
                </div>
                <button
                  onClick={(e) => deleteConversation(chat.id, e)}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:bg-destructive/10 rounded"
                  data-testid={`delete-${chat.id}`}
                >
                  <Trash2 size={12} className="text-destructive" />
                </button>
              </div>
            ))}
            {conversations.length === 0 && (
              <p className="text-xs text-muted-foreground text-center py-8">No conversations yet</p>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-gradient-to-b from-slate-900 to-slate-800">
          {/* Header */}
          <div className="p-4 border-b border-white/10 bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                <SterlingLogo size={24} />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white" data-testid="text-sterling-title">Sterling</h1>
                <p className="text-xs text-slate-400">Your AI marketing strategist</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6">
            {messages.length === 0 && !typingText && !chatMutation.isPending ? (
              <div className="h-full flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4">
                  <SterlingLogo size={32} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">How can I help you today?</h3>
                <p className="text-slate-400 text-sm mb-6 max-w-md">Ask about campaigns, strategy, content ideas, or analytics.</p>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  {presets.map((p, i) => (
                    <button
                      key={i}
                      onClick={() => setInput(p.prompt)}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-left"
                      data-testid={`preset-${i}`}
                    >
                      <p.icon size={18} className="text-primary mb-2" />
                      <p className="text-sm text-white font-medium">{p.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto space-y-4">
                {messages.map((msg, i) => (
                  <div key={i} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")} data-testid={`msg-${i}`}>
                    <div className={cn(
                      "max-w-[85%] px-4 py-3 rounded-2xl text-sm",
                      msg.role === "user" 
                        ? "bg-primary text-white rounded-br-sm" 
                        : "bg-white/10 text-white rounded-bl-sm border border-white/10"
                    )}>
                      <div className="prose prose-sm prose-invert prose-p:my-1 prose-headings:my-2">
                        <ReactMarkdown>{msg.content}</ReactMarkdown>
                      </div>
                    </div>
                  </div>
                ))}
                
                {/* Typing indicator or streaming text */}
                {(chatMutation.isPending || typingText) && (
                  <div className="flex justify-start">
                    <div className="max-w-[85%] px-4 py-3 rounded-2xl rounded-bl-sm bg-white/10 text-white border border-white/10">
                      {typingText ? (
                        <div className="prose prose-sm prose-invert prose-p:my-1">
                          <ReactMarkdown>{typingText}</ReactMarkdown>
                        </div>
                      ) : (
                        <div className="flex gap-1 py-1">
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" />
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.15s" }} />
                          <span className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0.3s" }} />
                        </div>
                      )}
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-white/10 bg-slate-900/50">
            <form onSubmit={handleSubmit} className="max-w-2xl mx-auto relative">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask Sterling anything..."
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-primary/50"
                data-testid="input-message"
              />
              <Button
                type="submit"
                size="icon"
                disabled={chatMutation.isPending || !!typingText || !input.trim()}
                className="absolute right-1.5 top-1/2 -translate-y-1/2 h-8 w-8 rounded-lg"
                data-testid="button-send"
              >
                <Send size={16} />
              </Button>
            </form>
            <p className="text-center text-[10px] text-slate-500 mt-2">Sterling can make mistakes. Verify important info.</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
