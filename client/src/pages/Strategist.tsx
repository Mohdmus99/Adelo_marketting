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
      <div className="flex h-full flex-col gap-8 pb-12 max-w-5xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
    </AppLayout>
  );
}
