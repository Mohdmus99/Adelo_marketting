import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalyticsSummary } from "@/hooks/use-analytics";
import { useAuth } from "@/hooks/use-auth";
import { BarChart, Activity, Users, ArrowUpRight, Plus, Sparkles, Target, MousePointer2, Info, Loader2, Calendar, Heart, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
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
  const [selectedPlatform, setSelectedPlatform] = useState<string>("overview");
  
  const platformData: Record<string, any> = {
    overview: {
      impressions: "124.5K",
      engagement: "4.8%",
      followers: "12,450",
      impressionChange: "+12%",
      engagementChange: "+2.1%",
      followerChange: "+5.2%"
    },
    instagram: {
      impressions: "82.1K",
      engagement: "5.2%",
      followers: "8,200",
      impressionChange: "+15%",
      engagementChange: "+3.4%",
      followerChange: "+6.1%"
    },
    linkedin: {
      impressions: "42.4K",
      engagement: "3.1%",
      followers: "4,250",
      impressionChange: "+8%",
      engagementChange: "+1.2%",
      followerChange: "+3.5%"
    }
  };

  const currentPlatformStats = platformData[selectedPlatform] || platformData.overview;
  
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
        <div className="bg-white dark:bg-card border border-border rounded-[2.5rem] p-10 shadow-sm relative overflow-hidden mb-8">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <SterlingLogo size={120} />
          </div>
          <div className="relative z-10">
            <h1 className="text-3xl font-display font-bold mb-4">Welcome back, {user?.username}</h1>
            <p className="text-muted-foreground font-medium text-lg max-w-2xl mb-8">
              Sterling has analyzed your latest metrics. Your brand is gaining significant traction this week—let's keep the momentum going.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" className="rounded-xl font-bold px-6 h-11 border-border hover:bg-secondary flex items-center gap-2">
                <Calendar size={18} /> See This Week's Content
              </Button>
              <Button variant="outline" className="rounded-xl font-bold px-6 h-11 border-border hover:bg-secondary flex items-center gap-2">
                <FileText size={18} /> Review Content Plan
              </Button>
              <Button className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold px-6 h-11 shadow-lg shadow-primary/20 flex items-center gap-2">
                <Plus size={18} /> Add More Content
              </Button>
            </div>
          </div>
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

        {/* Performance Overview */}
        <div className="space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="text-2xl font-display font-bold">Platform Performance</h2>
            <div className="flex items-center gap-4">
              <div className="flex bg-secondary/30 p-1 rounded-xl gap-1">
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => setSelectedPlatform("overview")}
                  className={cn("rounded-lg text-[10px] font-bold uppercase tracking-widest px-4 transition-all", selectedPlatform === "overview" && "bg-white shadow-sm")}
                >
                  Overview
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => setSelectedPlatform("instagram")}
                  className={cn("rounded-lg text-[10px] font-bold uppercase tracking-widest px-4 transition-all", selectedPlatform === "instagram" && "bg-white shadow-sm")}
                >
                  Instagram
                </Button>
                <Button 
                  size="sm" 
                  variant="ghost" 
                  onClick={() => setSelectedPlatform("linkedin")}
                  className={cn("rounded-lg text-[10px] font-bold uppercase tracking-widest px-4 transition-all", selectedPlatform === "linkedin" && "bg-white shadow-sm")}
                >
                  LinkedIn
                </Button>
              </div>
              <div className="flex bg-secondary/30 p-1 rounded-xl gap-1">
                <Button size="sm" variant="ghost" className="rounded-lg text-[10px] font-bold uppercase tracking-widest bg-white shadow-sm px-4">Last 7 Days</Button>
                <Button size="sm" variant="ghost" className="rounded-lg text-[10px] font-bold uppercase tracking-widest px-4 opacity-50">Last 30 Days</Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="bg-white dark:bg-card border-border shadow-sm p-6 rounded-[2rem] hover-elevate transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Impressions</span>
                <Badge className="bg-green-500/10 text-green-600 border-none rounded-lg text-[10px] font-bold">{currentPlatformStats.impressionChange}</Badge>
              </div>
              <div className="text-4xl font-bold mb-6">{currentPlatformStats.impressions}</div>
              <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData.slice(0, 5)}>
                    <Line type="monotone" dataKey="engagement" stroke="#4F7CFF" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="bg-white dark:bg-card border-border shadow-sm p-6 rounded-[2rem] hover-elevate transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Engagement</span>
                <Badge className="bg-green-500/10 text-green-600 border-none rounded-lg text-[10px] font-bold">{currentPlatformStats.engagementChange}</Badge>
              </div>
              <div className="text-4xl font-bold mb-6">{currentPlatformStats.engagement}</div>
              <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <Line type="monotone" dataKey="engagement" stroke="#4F7CFF" strokeWidth={3} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="bg-white dark:bg-card border-border shadow-sm p-6 rounded-[2rem] hover-elevate transition-all">
              <div className="flex justify-between items-start mb-4">
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Followers</span>
                <Badge className="bg-green-500/10 text-green-600 border-none rounded-lg text-[10px] font-bold">{currentPlatformStats.followerChange}</Badge>
              </div>
              <div className="text-4xl font-bold mb-6">{currentPlatformStats.followers}</div>
              <div className="h-24 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <Area type="monotone" dataKey="engagement" stroke="#4F7CFF" fill="#4F7CFF" fillOpacity={0.1} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>

        {/* Top Performing Posts */}
        <div className="space-y-6">
          <h2 className="text-2xl font-display font-bold">Top Performing Posts</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { engagement: "6.88%", impressions: 276, likes: 16, comments: 1, title: "Industry Insight" },
              { engagement: "4.42%", impressions: 249, likes: 10, comments: 0, title: "Product Launch" },
              { engagement: "4.19%", impressions: 167, likes: 6, comments: 0, title: "Behind the Scenes" },
              { engagement: "11.11%", impressions: 18, likes: 2, comments: 0, title: "Team Spotlight" }
            ].map((post, i) => (
              <Card key={i} className="overflow-hidden border-border rounded-[2rem] hover-elevate transition-all">
                <div className="aspect-[4/5] bg-muted relative group">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white text-[10px] font-bold uppercase tracking-widest">View Details</p>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-1">Engagement</p>
                    <p className="text-xl font-bold">{post.engagement}</p>
                  </div>
                  <div className="grid grid-cols-3 gap-2 pt-4 border-t border-border">
                    <div>
                      <p className="text-[8px] font-bold text-muted-foreground uppercase">Impr.</p>
                      <p className="text-xs font-bold">{post.impressions}</p>
                    </div>
                    <div>
                      <p className="text-[8px] font-bold text-muted-foreground uppercase">Likes</p>
                      <p className="text-xs font-bold">{post.likes}</p>
                    </div>
                    <div>
                      <p className="text-[8px] font-bold text-muted-foreground uppercase">Comm.</p>
                      <p className="text-xs font-bold">{post.comments}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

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
