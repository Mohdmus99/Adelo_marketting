import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageSquare, Send, User, Sparkles, Paperclip, Plus, Megaphone, BarChart2, Lightbulb } from "lucide-react";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SterlingAI() {
  const [message, setMessage] = useState("");
  const [streamingText, setStreamingText] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);

  const { data: history = [] } = useQuery<any[]>({
    queryKey: ["/api/sterling/history"],
  });

  const chatMutation = useMutation({
    mutationFn: async (msg: string) => {
      const res = await apiRequest("POST", "/api/sterling/chat", { message: msg });
      return res.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/sterling/history"] });
      setMessage("");
      
      const content = data.content;
      setStreamingText("");
      setIsStreaming(true);
      let i = 0;
      const interval = setInterval(() => {
        if (i <= content.length) {
          setStreamingText(content.substring(0, i));
          i++;
        } else {
          setIsStreaming(false);
          clearInterval(interval);
        }
      }, 10);
    },
  });

  const [selectedChatId, setSelectedChatId] = useState<string>("default");

  const chatHistory = [
    { id: "default", title: "New Conversation", date: "12/16/2025" },
    { id: "1", title: "Based on my business pr...", date: "12/16/2025" },
    { id: "2", title: "Analyze my recent camp...", date: "12/16/2025" },
    { id: "3", title: "Give me 3 creative ad co...", date: "12/15/2025" },
  ];

  const presets = [
    { label: "Suggest a campaign", icon: Megaphone },
    { label: "Creative ideas", icon: Sparkles },
    { label: "Analyze performance", icon: BarChart2 },
    { label: "Marketing strategy", icon: Lightbulb },
  ];

  return (
    <AppLayout>
      <div className="flex h-[calc(100vh-6rem)] -m-6 overflow-hidden">
        {/* Chat Sidebar */}
        <div className="w-64 border-r border-border bg-card flex flex-col">
          <div className="p-4">
            <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-12 font-bold flex items-center gap-2">
              <Plus size={18} /> New Conversation
            </Button>
          </div>
          <div className="flex-1 overflow-y-auto px-4 space-y-2 py-4">
            {chatHistory.map((chat) => (
              <button
                key={chat.id}
                onClick={() => setSelectedChatId(chat.id)}
                className={cn(
                  "w-full text-left p-3 rounded-xl transition-all group",
                  selectedChatId === chat.id 
                    ? "bg-primary/5 border border-primary/20" 
                    : "hover:bg-secondary border border-transparent"
                )}
              >
                <div className="flex items-start gap-3">
                  <MessageSquare size={14} className="mt-1 text-muted-foreground" />
                  <div>
                    <p className="text-sm font-bold text-foreground truncate max-w-[160px]">{chat.title}</p>
                    <p className="text-[10px] text-muted-foreground font-medium mt-1">{chat.date}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Main Chat Area */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex-1 flex flex-col bg-black relative"
        >
          <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />
          
          <div className="flex items-center justify-between p-6 border-b border-white/5 relative z-10">
            <div>
              <h1 className="text-xl font-display font-bold text-white flex items-center gap-2">
                <SterlingLogo size={24} /> Sterling AI
              </h1>
            </div>
            <Button variant="outline" className="border-white/10 hover:bg-white/5 text-white font-bold rounded-xl h-9 px-4 uppercase text-[10px] tracking-widest">
              Clear History
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar relative z-10">
            {history?.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-8">
                <div className="p-6 bg-white/5 rounded-[2rem] text-primary border border-white/10 shadow-2xl">
                  <SterlingLogo size={64} />
                </div>
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold text-white mb-2">How can I help you today?</h3>
                  <p className="text-slate-400 font-medium leading-relaxed">
                    Ask me anything about your marketing strategy, creative assets, or performance insights.
                  </p>
                </div>
                
                <div className="grid grid-cols-2 gap-4 w-full max-w-2xl">
                  {presets.map((preset, idx) => (
                    <button
                      key={idx}
                      onClick={() => setMessage(preset.label)}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all text-left group"
                    >
                      <preset.icon size={20} className="text-primary mb-3" />
                      <p className="text-sm font-bold text-white">{preset.label}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
            {history?.map((msg: any, i: number) => {
              const isLastMessage = i === history.length - 1;
              const displayContent = (isLastMessage && isStreaming) ? streamingText : msg.content;
              
              return (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-white/10 text-slate-400' : 'bg-primary text-white shadow-lg'
                    }`}>
                      {msg.role === 'user' ? <User size={20} /> : <SterlingLogo size={20} />}
                    </div>
                    <div className={`p-5 rounded-3xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white shadow-xl shadow-primary/20' 
                        : 'bg-white/5 border border-white/10 text-slate-200 prose prose-invert prose-sm prose-p:leading-relaxed prose-headings:mb-2 prose-headings:mt-4 first:prose-headings:mt-0'
                    }`}>
                      {displayContent}
                    </div>
                  </div>
                </div>
              );
            })}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary text-white flex items-center justify-center animate-pulse">
                    <SterlingLogo size={20} />
                  </div>
                  <div className="p-5 rounded-3xl bg-white/5 border border-white/10 flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 bg-black border-t border-white/5">
            <div className="max-w-4xl mx-auto flex items-end gap-3">
              <div className="flex-1 relative">
                <textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      if (message.trim()) chatMutation.mutate(message);
                    }
                  }}
                  placeholder="Ask Sterling anything..."
                  className="w-full p-5 pr-12 bg-white/5 border border-white/10 rounded-[1.5rem] focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm text-white min-h-[64px] max-h-48 custom-scrollbar"
                />
                <button className="absolute right-5 bottom-5 text-slate-500 hover:text-white transition-colors">
                  <Paperclip size={20} />
                </button>
              </div>
              <Button 
                onClick={() => message.trim() && chatMutation.mutate(message)}
                disabled={chatMutation.isPending || !message.trim()}
                className="h-[64px] w-[64px] rounded-[1.5rem] bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/20 flex-shrink-0"
              >
                <Send size={24} />
              </Button>
            </div>
            <p className="text-center text-[10px] text-slate-600 mt-4 font-medium uppercase tracking-widest">
              Sterling can make mistakes. Verify important info.
            </p>
          </div>
        </motion.div>
      </div>
    </AppLayout>
  );
}
