import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Target, ArrowUpRight, Clock, Sparkles, Loader2, Rocket, Info, Plus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { PageTransition } from "@/components/PageTransition";

export default function Campaigns() {
  const [isBuilding, setIsBuilding] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [recommendation, setRecommendation] = useState<any>(null);
  const [campaigns, setCampaigns] = useState<any[]>([]);
  const [open, setOpen] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: "", platform: "Instagram", objective: "Conversions", budget: "$1,000" });

  useEffect(() => {
    const saved = localStorage.getItem("adelo_campaigns");
    if (saved) {
      setCampaigns(JSON.parse(saved));
    } else {
      const initial = [
        { id: 1, name: "Winter Collection Launch", platform: "Instagram", objective: "Conversions", status: "active", budget: "$2,500", spend: "$1,240", ctr: "3.2%" },
        { id: 2, name: "Brand Awareness Q4", platform: "LinkedIn", objective: "Reach", status: "planning", budget: "$1,000", spend: "$0", ctr: "0%" },
        { id: 3, name: "Holiday Flash Sale", platform: "TikTok", objective: "Traffic", status: "completed", budget: "$3,500", spend: "$3,500", ctr: "4.8%" },
      ];
      setCampaigns(initial);
      localStorage.setItem("adelo_campaigns", JSON.stringify(initial));
    }
  }, []);

  const handleCreateCampaign = () => {
    setIsCreating(true);
    setTimeout(() => {
      const campaign = {
        ...newCampaign,
        id: Date.now(),
        status: "active",
        spend: "$0",
        ctr: "0%"
      };
      const updated = [campaign, ...campaigns];
      setCampaigns(updated);
      localStorage.setItem("adelo_campaigns", JSON.stringify(updated));
      setIsCreating(false);
      setOpen(false);
      setNewCampaign({ name: "", platform: "Instagram", objective: "Conversions", budget: "$1,000" });
    }, 800);
  };

  const handleGeneratePlan = () => {
    setIsBuilding(true);
    setTimeout(() => {
      setRecommendation({
        targeting: ["Small Business Owners (US)", "Interests: Digital Marketing, AI", "Ages: 25-45"],
        adCopy: [
          "Scale your business without the overhead. Try Adelo's AI marketing suite today.",
          "Consistency is the key to growth. Automate your strategy with Sterling AI.",
          "High-converting content in seconds. Stop guessing, start growing."
        ],
        formats: ["Vertical Video (Reels)", "Carousel Post", "Single Static Image"]
      });
      setIsBuilding(false);
    }, 1500);
  };

  const handleLaunch = () => {
    const updated = campaigns.map(c => c.id === 2 ? {...c, status: "active"} : c);
    setCampaigns(updated);
    localStorage.setItem("adelo_campaigns", JSON.stringify(updated));
    setRecommendation(null);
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
            <p className="text-slate-400 leading-relaxed font-bold pl-[0px] pr-[0px] pt-[10px] pb-[10px]">Sterling's ad campaign automation launching soon.</p>
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto space-y-8 pb-12 opacity-20 blur-sm pointer-events-none select-none">
          <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Campaign Management</h1>
            <p className="text-muted-foreground font-medium">Strategic paid media optimization and organic campaign scaling.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all h-11 px-6 uppercase text-xs tracking-widest">
                New Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Create New Campaign</DialogTitle>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Campaign Name</label>
                  <Input value={newCampaign.name} onChange={(e) => setNewCampaign({...newCampaign, name: e.target.value})} placeholder="e.g. Q1 Product Launch" />
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Platform</label>
                    <span className="text-[9px] text-primary font-bold">Sterling: LinkedIn has +25% Reach</span>
                  </div>
                  <Select value={newCampaign.platform} onValueChange={(v) => setNewCampaign({...newCampaign, platform: v})}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Instagram">Instagram</SelectItem>
                      <SelectItem value="LinkedIn">LinkedIn</SelectItem>
                      <SelectItem value="TikTok">TikTok</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Budget</label>
                    <span className="text-[9px] text-primary font-bold">Sterling: $1,500 recommended</span>
                  </div>
                  <Input value={newCampaign.budget} onChange={(e) => setNewCampaign({...newCampaign, budget: e.target.value})} placeholder="$1,000" />
                </div>
              </div>
              <DialogFooter>
                <Button className="w-full bg-primary text-white" onClick={handleCreateCampaign} disabled={isCreating || !newCampaign.name}>
                  {isCreating ? <Loader2 size={16} className="animate-spin" /> : "Create Campaign"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Sterling Strategic Insight */}
        <SterlingIntelligenceBox 
          title="Maximize ROI with Retargeting"
          description="Your 'Holiday Flash Sale' is seeing a 4.8% CTR. I recommend creating a retargeting campaign for the 45K users who engaged but didn't convert to triple your conversion rate."
          actionText="Build retargeting audience"
          onAction={() => console.log("Build audience")}
        />

        {/* AI Builder */}
        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-purple-500/5 shadow-md overflow-hidden relative">
          <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none">
            <Megaphone size={120} />
          </div>
          <CardHeader>
            <div className="flex items-center gap-2 mb-1">
              <Sparkles size={16} className="text-primary" />
              <CardTitle className="text-lg">AI Campaign Builder</CardTitle>
            </div>
            <CardDescription>Tell Sterling your goals and get a complete campaign structure in seconds.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Goal</label>
                <Select defaultValue="conversions"><SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
                  <SelectContent><SelectItem value="conversions">Conversions</SelectItem><SelectItem value="reach">Reach</SelectItem></SelectContent>
                </Select>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Audience</label>
                <Input placeholder="e.g. Agency Owners" className="h-10" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Offer</label>
                <Input placeholder="e.g. 20% off yearly" className="h-10" />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-muted-foreground uppercase">Budget</label>
                <Input placeholder="$1,000" className="h-10" />
              </div>
              <div className="flex items-end">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl h-10 shadow-lg shadow-primary/20" onClick={handleGeneratePlan} disabled={isBuilding}>
                  {isBuilding ? <Loader2 size={16} className="animate-spin" /> : "Build Strategy"}
                </Button>
              </div>
            </div>

            <AnimatePresence>
              {recommendation && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  className="pt-6 border-t border-border space-y-6"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold flex items-center gap-2"><Target size={14} className="text-primary" /> Target Audience</h4>
                      <ul className="space-y-2">
                        {recommendation.targeting.map((t: string, i: number) => (
                          <li key={i} className="text-xs text-muted-foreground flex items-center gap-2">
                            <div className="w-1 h-1 bg-primary rounded-full" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold flex items-center gap-2"><Info size={14} className="text-primary" /> Ad Copy Variations</h4>
                      <div className="space-y-2">
                        {recommendation.adCopy.map((c: string, i: number) => (
                          <p key={i} className="text-xs p-3 bg-white border border-border rounded-lg italic leading-relaxed">"{c}"</p>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold flex items-center gap-2"><Rocket size={14} className="text-primary" /> Recommended Formats</h4>
                      <div className="flex flex-wrap gap-2">
                        {recommendation.formats.map((f: string, i: number) => (
                          <Badge key={i} variant="secondary" className="text-[10px] font-bold py-1 px-2">{f}</Badge>
                        ))}
                      </div>
                      <div className="pt-4">
                        <Button className="w-full bg-green-600 hover:bg-green-700 text-white rounded-xl" onClick={handleLaunch}>
                          Launch Campaign
                        </Button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </CardContent>
        </Card>

        {/* Campaign List */}
        <Card className="border-border shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-muted/30 border-b border-border">
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Campaign Name</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Platform</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Objective</th>
                  <th className="px-6 py-4 text-left text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Budget</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Spend</th>
                  <th className="px-6 py-4 text-right text-[10px] font-bold text-muted-foreground uppercase tracking-wider">CTR</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {campaigns.map((camp) => (
                  <tr key={camp.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4">
                      <div className="font-bold text-sm">{camp.name}</div>
                      <div className="text-[10px] text-muted-foreground font-medium flex items-center gap-1 mt-0.5">
                        <Clock size={10} /> Created Dec 28
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground font-medium">{camp.platform}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground font-medium">{camp.objective}</td>
                    <td className="px-6 py-4">
                      <Badge variant={camp.status === "active" ? "default" : camp.status === "completed" ? "secondary" : "outline"} className="text-[9px] font-bold uppercase tracking-wider">
                        {camp.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-bold">{camp.budget}</td>
                    <td className="px-6 py-4 text-right text-sm font-medium text-muted-foreground">{camp.spend}</td>
                    <td className="px-6 py-4 text-right">
                      <span className={`text-sm font-bold flex items-center justify-end gap-1 ${camp.ctr !== '0%' ? 'text-primary' : 'text-muted-foreground'}`}>
                        {camp.ctr} {camp.ctr !== '0%' && <ArrowUpRight size={14} />}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
        </div>
      </div>
    </AppLayout>
  );
}
