import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageSquare, Send, User, Sparkles, Plus, Megaphone, BarChart2, Lightbulb, X } from "lucide-react";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import ReactMarkdown from "react-markdown";

export default function SterlingAI() {
  const [message, setMessage] = useState("");

  const { data: history = [] } = useQuery<any[]>({
    queryKey: ["/api/sterling/history"],
  });

  const chatMutation = useMutation({
    mutationFn: async (msg: string) => {
      const res = await apiRequest("POST", "/api/sterling/chat", { message: msg });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/sterling/history"] });
      setMessage("");
    },
  });

  const [selectedChatId, setSelectedChatId] = useState<string>("default");

  const chatHistory = [
    { id: "default", title: "Current Session", date: "Active now" },
    { id: "1", title: "Based on my business pr...", date: "12/16/2025" },
    { id: "2", title: "Analyze my recent camp...", date: "12/16/2025" },
    { id: "3", title: "Give me 3 creative ad co...", date: "12/15/2025" },
  ];

  const presets = [
    { label: "Suggest a campaign", icon: Megaphone, prompt: "Suggest a creative marketing campaign for my business" },
    { label: "Creative ideas", icon: Sparkles, prompt: "Give me 5 creative content ideas for social media" },
    { label: "Analyze performance", icon: BarChart2, prompt: "Help me analyze my marketing performance" },
    { label: "Marketing strategy", icon: Lightbulb, prompt: "Create a marketing strategy for Q1" },
  ];

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-6rem)] -m-6 overflow-hidden">
        {/* Chat Sidebar */}
        <div className="w-72 border-r border-border bg-card flex flex-col">
          <div className="p-4 border-b border-border">
            <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-2xl h-14 font-bold flex items-center gap-3 shadow-lg shadow-primary/20">
              <Plus size={20} /> New Conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-3 space-y-1 py-4">
            <p className="text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-3 px-2">Recent Chats</p>
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={cn(
                  "w-full text-left p-3 rounded-xl transition-all group flex items-center gap-3",
                  selectedChatId === chat.id 
                    ? "bg-primary/10 border border-primary/20 text-primary" 
                    : "hover:bg-muted/50 text-muted-foreground border border-transparent"
                )}
              >
                <div className={cn(
                  "p-2 rounded-lg transition-colors",
                  selectedChatId === chat.id ? "bg-primary/20" : "bg-muted group-hover:bg-muted-foreground/10"
                )}>
                  <MessageSquare size={14} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{chat.title}</p>
                  <p className="text-[10px] opacity-60 mt-0.5">{chat.date}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area - Consulting Sterling Design */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 flex flex-col bg-[#0A0C14] relative overflow-hidden"
        >
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-primary/20 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 -ml-32 -mb-32 w-64 h-64 bg-purple-500/10 rounded-full blur-[100px] pointer-events-none" />
          
          {/* Header */}
          <div className="p-6 border-b border-white/5 relative z-10 bg-gradient-to-b from-[#11141D] to-transparent">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/20 shadow-[0_0_20px_rgba(99,102,241,0.2)]">
                  <Sparkles size={24} className="text-primary" />
                </div>
                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-500 border-2 border-[#11141D] shadow-[0_0_10px_rgba(34,197,94,0.6)]" />
              </div>
              <div>
                <h1 className="text-2xl font-display font-bold text-white tracking-tight leading-none">Consulting <br/><span className="text-slate-300">Sterling</span></h1>
                <p className="text-[10px] text-slate-500 mt-1 font-bold uppercase tracking-[0.2em]">Marketing Intelligence • Active</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scrollbar-hide">
            {history?.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8 px-8">
                <div className="w-20 h-20 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 shadow-2xl">
                  <SterlingLogo size={40} />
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
            {history?.map((msg: any, i: number) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] p-5 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-primary text-white rounded-br-none shadow-xl shadow-primary/20'
                      : 'bg-white/5 text-slate-200 rounded-bl-none border border-white/10 backdrop-blur-sm'
                  }`}
                >
                  <div className="prose prose-sm prose-invert prose-headings:text-white prose-strong:text-white prose-p:mb-3 last:prose-p:mb-0">
                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            ))}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="bg-white/5 p-5 rounded-2xl rounded-bl-none border border-white/10">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input Area */}
          <div className="p-6 bg-[#0A0C14] border-t border-white/5 relative z-10">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (message.trim()) chatMutation.mutate(message);
              }}
              className="relative"
            >
              <input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your next marketing challenge..."
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-5 pl-6 pr-16 text-sm focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/20 text-white placeholder:text-slate-600 transition-all shadow-inner"
              />
              <Button 
                type="submit"
                disabled={chatMutation.isPending || !message.trim()}
                size="icon"
                className="absolute right-2 top-2 h-12 w-12 bg-primary/20 hover:bg-primary text-primary hover:text-white rounded-xl transition-all disabled:opacity-30 shadow-lg"
              >
                <Send size={20} />
              </Button>
            </form>
            <p className="text-center text-[9px] text-slate-600 mt-4 font-medium uppercase tracking-widest">
              Sterling can make mistakes. Verify important info.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
