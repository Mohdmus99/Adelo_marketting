import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Lightbulb, Sparkles, Target, Loader2, Clock, CheckCircle2, ArrowRight, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Badge } from "@/components/ui/badge";
import { SterlingText, SterlingIntelligenceBox, SterlingLogo } from "@/components/sterling/SterlingBrand";
import { useAuth } from "@/hooks/use-auth";
import { PageTransition } from "@/components/PageTransition";
import { motion, AnimatePresence } from "framer-motion";

const timelineItems = [
  { phase: "Completed", title: "Brand Voice Analysis", description: "Established tone and messaging guidelines", status: "done" },
  { phase: "Current", title: "Audience Growth Sprint", description: "Targeting new demographics on Instagram", status: "active" },
  { phase: "Next", title: "Content Diversification", description: "Expand to video and carousel formats", status: "upcoming" },
];

const optimizingItems = [
  "Posting times based on your audience's peak activity hours",
  "Content mix ratio between educational and promotional posts",
  "Hashtag strategy for maximum discoverability",
  "Engagement response timing for algorithm boost",
];

export default function Strategist() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<any[]>([]);

  useEffect(() => {
    if (user) {
      setPlan([
        { title: `${user?.brandTone?.[0] || 'Educational'} Authority`, description: `Share 3 industry secrets about ${user?.industry || 'your niche'} that your audience probably doesn't know.`, icon: Lightbulb, status: "active", metric: "+12% Reach" },
        { title: "Personal Connection", description: "Show the face behind the brand. People buy from people.", icon: Target, status: "optimizing", metric: "92% Accuracy" },
      ]);
    }
  }, [user]);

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
      <div className="relative h-full">
        {/* Coming Soon Overlay */}
        <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-xl rounded-2xl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="text-center p-10 bg-slate-900/50 border border-white/10 rounded-[2.5rem] shadow-2xl backdrop-blur-sm max-w-md mx-4"
          >
            <div className="mb-6 flex justify-center">
              <SterlingLogo size={60} />
            </div>
            <h2 className="text-4xl font-display font-bold text-white mb-3 tracking-tight">Coming Soon</h2>
            <p className="text-slate-400 leading-relaxed font-bold mt-[0px] mb-[0px] pt-[10px] pb-[10px]">Sterling's AI guided strategy launching soon.</p>
          </motion.div>
        </div>

        <div className="flex h-full flex-col gap-6 pb-12 max-w-5xl mx-auto opacity-20 blur-sm pointer-events-none select-none">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <h1 className="text-3xl font-display font-bold text-foreground mb-1">Strategy Hub</h1>
              <p className="text-muted-foreground text-sm">Deep-dive into your brand's growth journey with <SterlingText />.</p>
            </div>
            <Button 
              onClick={handleGeneratePlan}
              disabled={isGenerating}
              className="bg-secondary text-foreground hover:bg-secondary/80 rounded-xl gap-2 h-10 px-5 font-semibold text-xs"
            >
              {isGenerating ? <Loader2 size={14} className="animate-spin" /> : <Sparkles className="w-4 h-4" />} 
              Optimize Plan
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <SterlingIntelligenceBox 
              title="Sterling's Current Recommendation"
              description={`Based on your ${user?.industry || 'business'} profile, focusing on ${user?.brandTone?.[0] || 'Professional'} storytelling on ${user?.platforms?.[0] || 'Instagram'} will yield the highest ROI this week.`}
              actionText="Apply to strategy"
            />

            <Card className="border-border shadow-sm">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Active Strategy Plan</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {plan.map((item, i) => (
                  <div key={i} className="p-3 rounded-xl bg-muted/30 border border-border group hover:border-primary/50 transition-colors">
                    <div className="flex items-center gap-3 mb-1.5">
                      <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                        <item.icon size={16} />
                      </div>
                      <h4 className="font-semibold text-sm">{item.title}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                    <div className="mt-2 pt-2 border-t border-border flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-wider">{item.metric}</span>
                      <Badge variant="secondary" className="text-[9px]">{item.status}</Badge>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Strategy Timeline */}
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Clock size={16} className="text-primary" />
                Strategy Timeline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col md:flex-row gap-4">
                {timelineItems.map((item, i) => (
                  <div key={i} className="flex-1 relative">
                    <div className={`p-4 rounded-xl border ${
                      item.status === 'active' 
                        ? 'bg-primary/5 border-primary/30' 
                        : item.status === 'done' 
                          ? 'bg-green-50 dark:bg-green-950/30 border-green-200 dark:border-green-800' 
                          : 'bg-muted/30 border-border'
                    }`}>
                      <div className="flex items-center gap-2 mb-2">
                        {item.status === 'done' && <CheckCircle2 size={14} className="text-green-600" />}
                        {item.status === 'active' && <Zap size={14} className="text-primary" />}
                        {item.status === 'upcoming' && <ArrowRight size={14} className="text-muted-foreground" />}
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          item.status === 'active' ? 'text-primary' : item.status === 'done' ? 'text-green-600' : 'text-muted-foreground'
                        }`}>{item.phase}</span>
                      </div>
                      <h4 className="font-semibold text-sm mb-1">{item.title}</h4>
                      <p className="text-xs text-muted-foreground">{item.description}</p>
                    </div>
                    {i < timelineItems.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-2 transform -translate-y-1/2">
                        <ArrowRight size={14} className="text-muted-foreground/50" />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* What Sterling Is Optimizing */}
          <Card className="border-border shadow-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Sparkles size={16} className="text-primary" />
                What Sterling Is Optimizing
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {optimizingItems.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
