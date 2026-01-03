import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalyticsSummary } from "@/hooks/use-analytics";
import { useAuth } from "@/hooks/use-auth";
import { BarChart, Activity, Users, ArrowUpRight, Plus, Sparkles, Target, MousePointer2, Info, Loader2, Calendar, Heart } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer } from "recharts";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";
import { useLocation } from "wouter";
import { useSharedState, triggerSharedUpdate } from "@/hooks/use-shared-state";
import { format } from "date-fns";
import { SiLinkedin, SiInstagram } from "react-icons/si";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { cn } from "@/lib/utils";
import { AITooltip } from "@/components/sterling/AITooltip";

const trendData = [
  { day: "Mon", engagement: 420, insight: "Your morning posts on LinkedIn are driving 20% higher engagement." },
  { day: "Tue", engagement: 510, insight: "Video content is resonating. Keep the current 'Behind the Scenes' series." },
  { day: "Wed", engagement: 480, insight: "Mid-week lull. Consider testing interactive polls to boost activity." },
  { day: "Thu", engagement: 620, insight: "Peak performance! The direct CTA is working exceptionally well today." },
  { day: "Fri", engagement: 580, insight: "Strong retention. Audience is engaging with long-form captions." },
  { day: "Sat", engagement: 710, insight: "Weekend surge. High reach on lifestyle imagery today." },
  { day: "Sun", engagement: 680, insight: "Consistency pays off. Strategy alignment is at an all-time high." },
];

export default function Dashboard() {
  const { user } = useAuth();
  const { posts, settings } = useSharedState();
  const [, setLocation] = useLocation();
  const [open, setOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [newCampaign, setNewCampaign] = useState({ name: "", platform: "Instagram", objective: "Conversions", budget: "$1,000" });
  
  const connectedProfiles = settings?.connectedAccounts 
    ? Object.entries(settings.connectedAccounts).filter(([_, data]: any) => data.connected).map(([key]) => key)
    : [];

  const upcomingPosts = posts
    .filter(p => p.status === "scheduled")
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())
    .slice(0, 3);

  const handleCreateCampaign = () => {
    setIsCreating(true);
    setTimeout(() => {
      const saved = localStorage.getItem("adelo_campaigns");
      const campaigns = saved ? JSON.parse(saved) : [];
      const campaign = {
        ...newCampaign,
        id: Date.now(),
        status: "active",
        spend: "$0",
        ctr: "0%"
      };
      localStorage.setItem("adelo_campaigns", JSON.stringify([campaign, ...campaigns]));
      triggerSharedUpdate();
      setIsCreating(false);
      setOpen(false);
      setLocation("/app/campaigns");
    }, 800);
  };
  
  const stats = [
    { 
      label: "Reach", 
      value: "124.5K", 
      change: "+12%", 
      icon: Users,
      info: `Your reach is trending upward by 12% this month. Sterling suggests doubling down on video content to maintain this trajectory.`
    },
    { 
      label: "Engagement", 
      value: "4.8%", 
      change: "+2.1%", 
      icon: Activity,
      info: `Engagement is at 4.8%. Sterling identified that your Q&A style posts are driving 3x more comments than standard updates.`
    },
    { 
      label: "Goal Progress", 
      value: "78%", 
      change: "+5.2%", 
      icon: Target,
      info: `You are 78% of the way to your ${user?.goals?.[0] || 'marketing'} goals. Sterling recommends focusing on ${user?.platforms?.[0] || 'LinkedIn'} to close the gap.`
    },
    { 
      label: "Ad Spend", 
      value: "$2,450", 
      change: "+15%", 
      icon: Sparkles,
      info: `You've spent $2,450. Sterling confirms your cost-per-acquisition for ${user?.industry || 'your industry'} is 20% lower than average.`
    },
    { 
      label: "Brand Pulse", 
      value: user?.brandTone?.[0] || "Professional", 
      change: "Stable", 
      icon: Heart,
      info: `Sterling is maintaining your ${user?.brandTone?.[0] || 'Professional'} brand voice across all generated content.`
    },
  ];

  return (
    <AppLayout>
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="max-w-7xl mx-auto space-y-8 pb-12"
      >
        
        {/* Welcome Section */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">
              Dashboard Overview
            </h1>
            <p className="text-muted-foreground font-medium">Welcome back, {user?.username}. Sterling is optimizing your journey for {user?.goals?.[0] || 'growth'} in the {user?.industry || 'marketing'} space.</p>
          </div>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 h-11 px-6">
                <Plus size={18} /> New Campaign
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

        {/* Sterling Core Section */}
        <section className="relative overflow-hidden rounded-3xl bg-slate-950 p-8 text-white shadow-2xl border border-white/10">
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-purple-500/20 rounded-full blur-[100px]" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-5xl font-display font-bold leading-tight pt-12">
                Meet <SterlingText />, Your Intelligence Partner
              </h2>
              
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                More than an assistant, <SterlingText /> is the central nervous system of your marketing strategy. 
                Analyzing trends, generating creative, and optimizing performance in real-time.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-4">
                <Button 
                  onClick={() => setLocation("/app/sterling")}
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl h-12 px-8 font-bold text-base shadow-lg shadow-primary/20 transition-all hover-elevate"
                >
                  Consult <SterlingText isSelected={true} />
                </Button>
              </div>
            </div>
            
            <div className="relative flex justify-center lg:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl animate-pulse" />
                <div className="relative bg-slate-900/50 backdrop-blur-2xl p-8 rounded-[40px] border border-white/10 shadow-2xl w-full max-w-md">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center">
                      <SterlingLogo size={32} />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg"><SterlingText /></h4>
                      <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Your Analysis</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    {[
                      { label: "Market Resonance", value: "94%" },
                      { label: "Content Velocity", value: "88%" },
                      { label: "Conversion Optimization", value: "92%" }
                    ].map((m, i) => (
                      <div key={i} className="space-y-2">
                        <div className="flex justify-between text-xs font-bold">
                          <span className="text-slate-400 uppercase tracking-wider">{m.label}</span>
                          <span className="text-primary">{m.value}</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: m.value }}
                            transition={{ duration: 1.5, delay: i * 0.2 }}
                            className="h-full bg-gradient-to-r from-primary to-purple-500" 
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white/5">
                    <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
                      <SterlingLogo size={14} />
                      Next Optimized Step
                    </div>
                    <p className="mt-2 text-sm text-slate-400 font-medium italic">
                      "LinkedIn post ready for high-conversion window tomorrow at 10 AM."
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* AI Insight Section */}
        <SterlingIntelligenceBox 
          title="Drive More Engagement on LinkedIn"
          description="Your engagement on LinkedIn has spiked by 25% this week. Capitalize on this momentum by scheduling a follow-up post about 'Remote Work Culture' for Tuesday at 10 AM EST."
          actionText="Generate this post now"
          onAction={() => console.log("Generate post")}
        />

        {/* Stats Grid */}
        <TooltipProvider>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {stats.map((stat, i) => (
              <Card key={i} className="shadow-sm border-border hover:border-primary/20 transition-all">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 p-4">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</CardTitle>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info size={12} className="text-muted-foreground/40 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[200px] p-3 text-xs leading-relaxed">
                        {stat.info}
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <stat.icon size={14} className="text-primary" />
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                  <div className="inline-flex items-center gap-1 text-green-600 text-[10px] font-bold">
                    <ArrowUpRight size={10} />
                    {stat.change}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TooltipProvider>

        {/* Performance Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Performance Summary</CardTitle>
              <CardDescription>A bird's eye view of your brand's growth trajectory.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground font-medium">Growth Goal Progress</span>
                    <span className="font-bold">78%</span>
                  </div>
                  <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: '78%' }} />
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">You are on track to reach your monthly follower goal. Keep the current posting frequency!</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-muted/30 rounded-xl border border-border">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Top Platform</p>
                    <p className="text-sm font-bold">Instagram</p>
                  </div>
                  <div className="p-4 bg-muted/30 rounded-xl border border-border">
                    <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Best Time</p>
                    <p className="text-sm font-bold">9:00 AM</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Connected Profiles Card */}
          <Card className="border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Connected Profiles</CardTitle>
              <CardDescription>Active platform connections for publishing.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-3">
                {connectedProfiles.length > 0 ? (
                  connectedProfiles.map((platform) => (
                    <div key={platform} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl border border-border">
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center text-white",
                          platform === "linkedin" ? "bg-[#0077B5]" : "bg-[#ee2a7b]"
                        )}>
                          {platform === "linkedin" ? <SiLinkedin size={14} /> : <SiInstagram size={14} />}
                        </div>
                        <div>
                          <p className="text-xs font-bold capitalize">{platform}</p>
                          <p className="text-[10px] text-muted-foreground">Active</p>
                        </div>
                      </div>
                      <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    </div>
                  ))
                ) : (
                  <div className="text-center py-6">
                    <p className="text-xs text-muted-foreground italic mb-3">No profiles connected yet.</p>
                    <Button variant="outline" onClick={() => setLocation("/app/settings")} className="text-[10px] font-bold uppercase tracking-widest h-8">
                      Manage Connections
                    </Button>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart Overview */}
          <Card className="lg:col-span-8 shadow-sm border-border">
            <CardHeader>
              <CardTitle className="text-lg">Engagement Snapshot</CardTitle>
              <CardDescription>Daily engagement trend across all connected channels.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                  <ChartTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="engagement" 
                    stroke="#4F7CFF" 
                    strokeWidth={4} 
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      return (
                        <AITooltip 
                          key={`dot-${payload.day}`}
                          label={`${payload.day} Engagement`} 
                          value={payload.engagement} 
                          insight={payload.insight}
                        >
                          <circle cx={cx} cy={cy} r={6} fill="#4F7CFF" className="cursor-pointer hover:fill-primary transition-colors" />
                        </AITooltip>
                      );
                    }}
                    activeDot={{ r: 8, strokeWidth: 0 }} 
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Recent Activity / Upcoming */}
          <Card className="lg:col-span-4 border-border shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">Upcoming Content</CardTitle>
              <CardDescription>Scheduled posts for this week.</CardDescription>
            </CardHeader>
            <CardContent className="p-0">
              <div className="divide-y divide-border">
                {upcomingPosts.length > 0 ? (
                  upcomingPosts.map((post) => (
                    <div key={post.id} className="flex flex-col gap-1 p-4 hover:bg-muted/30 transition-colors">
                      <div className="flex items-center justify-between">
                        <h4 className="text-foreground font-bold text-xs truncate">{post.content.substring(0, 30)}...</h4>
                        <span className="text-[8px] px-2 py-0.5 bg-primary/10 text-primary rounded-full font-bold uppercase tracking-widest">Scheduled</span>
                      </div>
                      <p className="text-muted-foreground text-[10px] font-medium capitalize">{post.platform} • {format(new Date(post.scheduledDate), "MMM dd 'at' h:mm a")}</p>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-muted-foreground text-xs italic">
                    No posts scheduled yet.
                  </div>
                )}
              </div>
              <div className="p-4 pt-0">
                <Button 
                  onClick={() => setLocation("/app/calendar")}
                  variant="ghost" 
                  className="w-full text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-primary"
                >
                  View Calendar
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

      </motion.div>
    </AppLayout>
  );
}
