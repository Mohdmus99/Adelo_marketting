import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Lightbulb, Sparkles, Send, Target, Zap, Loader2, Calendar, TrendingUp, Users, CheckCircle2, MessageSquare, Plus, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { useAuth } from "@/hooks/use-auth";
import { useSterlingChat, useSterlingHistory } from "@/hooks/use-sterling";
import ReactMarkdown from "react-markdown";

export default function Strategist() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { data: history } = useSterlingHistory();
  const { mutate: sendMessage, isPending } = useSterlingChat();
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeConvoId, setActiveConvoId] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const [plan, setPlan] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      setPlan([
        { title: `${user?.brandTone?.[0] || 'Educational'} Authority`, description: `Share 3 industry secrets about ${user?.industry || 'your niche'} that your audience probably doesn't know.`, icon: Lightbulb, status: "active", metric: "+12% Reach" },
        { title: "Personal Connection", description: "Show the face behind the brand. People buy from people.", icon: Target, status: "optimizing", metric: "92% Accuracy" },
      ]);
    }
  }, [user]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;
    sendMessage(input, {
      onSuccess: () => setInput(""),
    });
  };

  const handleNewConvo = () => {
    setActiveConvoId(Date.now());
    toast({ title: "New conversation started" });
  };

  const handleGeneratePlan = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setPlan([
        { title: "Community Building", description: "Host a live Q&A session to answer burning customer questions.", icon: Target, status: "active", metric: "+15% Engagement" },
        { title: "Behind the Scenes", description: "Show how your products are made. Transparency builds trust.", icon: Sparkles, status: "optimizing", metric: "88% Trust" },
      ]);
      setIsGenerating(false);
      toast({ title: "New Strategy Plan Generated" });
    }, 1500);
  };

  return (
    <AppLayout>
      <div className="flex h-full gap-8">
        {/* Left: Chat History */}
        <div className="w-80 flex flex-col gap-4">
          <Button 
            onClick={handleNewConvo}
            className="w-full bg-primary text-white rounded-2xl h-14 font-bold shadow-lg shadow-primary/20 flex items-center gap-3"
          >
            <Plus size={20} /> New Conversation
          </Button>

              <Card className="flex-1 border-border bg-card/50 backdrop-blur-sm overflow-hidden flex flex-col no-default-hover-elevate">
                <CardHeader className="p-4 border-b">
                  <CardTitle className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Recent Conversations</CardTitle>
                </CardHeader>
                <CardContent className="p-2 space-y-1 overflow-y-auto">
                  <button 
                    onClick={() => setActiveConvoId(null)}
                    className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center gap-3 group ${!activeConvoId ? 'bg-primary/10 text-primary border border-primary/20 shadow-sm shadow-primary/5' : 'hover:bg-muted/50 text-muted-foreground'}`}
                  >
                    <div className={`p-2 rounded-lg transition-colors ${!activeConvoId ? 'bg-primary/20' : 'bg-muted group-hover:bg-muted-foreground/10'}`}>
                      <MessageCircle size={16} />
                    </div>
                    <div className="flex-1 truncate">
                      <p className="text-xs font-bold">Global Strategy</p>
                      <p className="text-[10px] opacity-60">Active now</p>
                    </div>
                  </button>
                  {/* Mock history for UI */}
                  <div className="mt-4 px-2">
                    <p className="text-[9px] font-bold text-muted-foreground/40 uppercase tracking-widest mb-2 px-1">Yesterday</p>
                    <button className="w-full text-left p-3 rounded-xl hover:bg-muted/30 text-muted-foreground/60 transition-colors flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-muted/50">
                        <MessageSquare size={16} />
                      </div>
                      <span className="text-xs font-medium">Q1 Campaign Ideas</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
        </div>

        {/* Center: Active Chat & Strategy */}
        <div className="flex-1 flex flex-col gap-8 pb-12">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-display font-bold text-foreground mb-2">Strategy Hub</h1>
              <p className="text-muted-foreground font-medium">Deep-dive into your brand's growth journey with <SterlingText />.</p>
            </div>
            <Button 
              onClick={handleGeneratePlan}
              disabled={isGenerating}
              className="bg-secondary text-foreground hover:bg-secondary/80 rounded-xl gap-2 h-11 px-6 font-bold uppercase text-xs tracking-widest"
            >
              {isGenerating ? <Loader2 size={16} className="animate-spin" /> : <Sparkles className="w-4 h-4" />} 
              Optimize Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 flex-1">
            {/* Chat Interface */}
            <Card className="shadow-2xl border-primary/20 bg-slate-950 text-white overflow-hidden flex flex-col h-[600px] relative">
              <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
              
              <CardHeader className="p-6 border-b border-white/10 relative z-10 flex flex-row items-center gap-4">
                <div className="p-2 bg-white/5 rounded-xl">
                  <SterlingLogo size={24} />
                </div>
                <div>
                  <CardTitle className="text-white">Consulting Sterling</CardTitle>
                  <CardDescription className="text-slate-400">Marketing Intelligence • Active</CardDescription>
                </div>
              </CardHeader>

              <CardContent className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10 scrollbar-hide">
                {(!history || history.length === 0) && (
                  <div className="h-full flex flex-col items-center justify-center text-center text-slate-500 space-y-4">
                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center">
                      <MessageSquare size={32} className="opacity-20" />
                    </div>
                    <div>
                      <p className="font-bold text-white mb-1">Start a Strategic Session</p>
                      <p className="text-xs max-w-[200px] mx-auto">Ask Sterling about your Q1 goals, content pillars, or campaign optimization.</p>
                    </div>
                  </div>
                )}
                {history?.map((msg) => (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    key={msg.id}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-sm prose prose-sm prose-invert ${
                        msg.role === "user"
                          ? "bg-primary text-white rounded-br-none shadow-lg shadow-primary/20"
                          : "bg-white/5 text-slate-100 border border-white/10 rounded-bl-none"
                      }`}
                    >
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  </motion.div>
                ))}
                {isPending && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 p-4 rounded-2xl rounded-bl-none border border-white/10">
                      <div className="flex gap-1.5">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>

              <div className="p-6 border-t border-white/10 relative z-10 bg-slate-950">
                <form onSubmit={handleSend} className="relative">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Describe your next marketing challenge..."
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-white transition-all placeholder:text-slate-600"
                  />
                  <Button 
                    type="submit"
                    disabled={!input.trim() || isPending}
                    size="icon"
                    className="absolute right-2 top-2 h-10 w-10 bg-primary hover:bg-primary/90 rounded-xl transition-all"
                  >
                    <Send size={18} />
                  </Button>
                </form>
              </div>
            </Card>

            {/* Strategy Sidebar */}
            <div className="space-y-6">
              <SterlingIntelligenceBox 
                title="Sterling's Current Recommendation"
                description={`Based on your ${user?.industry || 'business'} profile, focusing on ${user?.brandTone?.[0] || 'Professional'} storytelling on ${user?.platforms?.[0] || 'Instagram'} will yield the highest ROI this week.`}
                actionText="Apply to strategy"
              />

              <Card className="border-border shadow-sm h-full">
                <CardHeader>
                  <CardTitle className="text-lg">Active Strategy Plan</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {plan.map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-muted/30 border border-border group hover:border-primary/50 transition-colors">
                      <div className="flex items-center gap-4 mb-2">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                          <item.icon size={20} />
                        </div>
                        <h4 className="font-bold text-sm">{item.title}</h4>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                      <div className="mt-3 pt-3 border-t border-border flex items-center justify-between">
                        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">{item.metric}</span>
                        <Badge variant="secondary" className="text-[8px] bg-green-50 text-green-700">{item.status}</Badge>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
