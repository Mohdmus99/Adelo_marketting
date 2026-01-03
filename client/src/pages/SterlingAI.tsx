import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageSquare, Send, User, Sparkles, Paperclip } from "lucide-react";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { motion } from "framer-motion";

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

  return (
    <AppLayout>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-5xl mx-auto h-[calc(100vh-10rem)] flex flex-col gap-6"
      >
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Sterling AI</h1>
            <p className="text-muted-foreground font-medium">Your personal, 24/7 AI marketing strategist and brand partner.</p>
          </div>
          <Button variant="outline" className="border-border hover:bg-secondary text-foreground font-bold rounded-xl h-11 px-6 uppercase text-xs tracking-widest">
            Clear History
          </Button>
        </div>

        <Card className="bg-gradient-to-r from-primary/5 via-purple-500/5 to-transparent border-primary/20 shadow-sm relative overflow-hidden">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="p-2 bg-primary/10 rounded-lg text-primary flex-shrink-0">
              <Sparkles size={18} />
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              <span className="text-primary font-bold uppercase tracking-widest mr-2">Pro Tip:</span> 
              Ask Sterling to 'Analyze my last 3 campaigns' for a deep-dive performance audit.
            </p>
          </CardContent>
        </Card>

        <Card className="flex-1 flex flex-col bg-card border-border shadow-sm overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {history?.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                  <SterlingLogo size={48} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Hello, I'm <SterlingText /></h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">Ask me anything about your marketing strategy, content ideas, or campaign performance.</p>
                </div>
              </div>
            )}
            {history?.map((msg: any, i: number) => {
              const isLastMessage = i === history.length - 1;
              const displayContent = (isLastMessage && isStreaming) ? streamingText : msg.content;
              
              return (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                      msg.role === 'user' ? 'bg-secondary text-muted-foreground' : 'bg-primary text-white shadow-md'
                    }`}>
                      {msg.role === 'user' ? <User size={16} /> : <SterlingLogo size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user' 
                        ? 'bg-primary text-white shadow-lg shadow-primary/10' 
                        : 'bg-muted/50 border border-border text-foreground prose prose-sm dark:prose-invert prose-p:leading-relaxed prose-headings:mb-2 prose-headings:mt-4 first:prose-headings:mt-0'
                    }`}>
                      {displayContent}
                    </div>
                  </div>
                </div>
              );
            })}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center animate-pulse">
                    <SterlingLogo size={16} />
                  </div>
                  <div className="p-4 rounded-2xl bg-muted/50 border border-border flex gap-1">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <div className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" />
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-card/50 border-t border-border">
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
                  className="w-full p-4 pr-12 bg-muted/50 border border-border rounded-2xl focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none text-sm min-h-[56px] max-h-32"
                />
                <button className="absolute right-4 bottom-4 text-muted-foreground hover:text-primary transition-colors">
                  <Paperclip size={20} />
                </button>
              </div>
              <Button 
                onClick={() => message.trim() && chatMutation.mutate(message)}
                disabled={chatMutation.isPending || !message.trim()}
                className="h-[56px] w-[56px] rounded-2xl bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20 flex-shrink-0"
              >
                <Send size={20} />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </AppLayout>
  );
}
