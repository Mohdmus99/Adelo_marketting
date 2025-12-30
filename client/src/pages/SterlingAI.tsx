import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { MessageSquare, Send, Bot, User, Sparkles, Paperclip } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function SterlingAI() {
  const [message, setMessage] = useState("");

  const { data: history } = useQuery({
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

  return (
    <AppLayout>
      <div className="max-w-5xl mx-auto h-[calc(100vh-10rem)] flex flex-col gap-6">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Sterling AI</h1>
          <p className="text-muted-foreground">Your personal AI marketing strategist, available 24/7.</p>
        </div>

        <Card className="flex-1 flex flex-col bg-card border-border shadow-sm overflow-hidden">
          <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
            {history?.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl text-primary">
                  <Bot size={48} />
                </div>
                <div>
                  <h3 className="text-xl font-bold">Hello, I'm Sterling</h3>
                  <p className="text-muted-foreground max-w-sm mx-auto">Ask me anything about your marketing strategy, content ideas, or campaign performance.</p>
                </div>
              </div>
            )}
            {history?.map((msg: any, i: number) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`flex gap-3 max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'user' ? 'bg-secondary text-muted-foreground' : 'bg-primary text-white shadow-md'
                  }`}>
                    {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                  </div>
                  <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-primary text-white shadow-lg shadow-primary/10' 
                      : 'bg-muted/50 border border-border text-foreground'
                  }`}>
                    {msg.content}
                  </div>
                </div>
              </div>
            ))}
            {chatMutation.isPending && (
              <div className="flex justify-start">
                <div className="flex gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary text-white flex items-center justify-center animate-pulse">
                    <Bot size={16} />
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
      </div>
    </AppLayout>
  );
}
