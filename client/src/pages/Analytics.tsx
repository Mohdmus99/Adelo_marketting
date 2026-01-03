import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart2, TrendingUp, Users, Target, MousePointer2, DollarSign, PieChart, Sparkles, Info, Download, Lightbulb, MessageSquare, Zap, Plus, Calendar, Clock, FileText, AlertTriangle, ArrowUpRight, ChevronRight, TrendingDown, Layers, Search, Filter } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell, AreaChart, Area, BarChart, Bar } from "recharts";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AITooltip } from "@/components/sterling/AITooltip";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const trendData = [
  { day: "Mon", impressions: 4200, clicks: 840, conversion: 2.1, insight: "Steady start. Your morning posts on LinkedIn are performing above average." },
  { day: "Tue", impressions: 5100, clicks: 1020, conversion: 2.4, insight: "Engagement peak. Pain-point hooks are driving 15% more clicks today." },
  { day: "Wed", impressions: 4800, clicks: 960, conversion: 2.2, insight: "Stable performance. Consider testing a new CTA for the afternoon slot." },
  { day: "Thu", impressions: 6200, clicks: 1240, conversion: 3.1, insight: "Conversion surge! The new video creative is resonating with your audience." },
  { day: "Fri", impressions: 5800, clicks: 1160, conversion: 2.8, insight: "High retention. People are spending 30% more time on your carousels." },
  { day: "Sat", impressions: 7100, clicks: 1420, conversion: 3.5, insight: "Weekend momentum. High ROI on lifestyle content today." },
  { day: "Sun", impressions: 6800, clicks: 1360, conversion: 3.2, insight: "Strong finish. Schedule your Q1 teaser for tomorrow morning." },
];

const roiForecastData = [
  { month: "Jan", actual: 2400, predicted: 2400 },
  { month: "Feb", actual: 3200, predicted: 3100 },
  { month: "Mar", actual: 4100, predicted: 4000 },
  { month: "Apr", actual: null, predicted: 5200 },
  { month: "May", actual: null, predicted: 6800 },
  { month: "Jun", actual: null, predicted: 8400 },
];

const marketGapData = [
  { segment: "Video Content", you: 35, competitors: 68, gap: 33, opportunity: "High" },
  { segment: "Email Marketing", you: 72, competitors: 45, gap: -27, opportunity: "Strength" },
  { segment: "Influencer Collabs", you: 15, competitors: 52, gap: 37, opportunity: "Critical" },
  { segment: "User-Gen Content", you: 28, competitors: 61, gap: 33, opportunity: "High" },
  { segment: "Paid Social", you: 55, competitors: 48, gap: -7, opportunity: "Strength" },
];

const reportTemplates = [
  { id: 1, name: "Weekly Performance Summary", description: "Key metrics and insights from the past 7 days", frequency: "Weekly", lastRun: "2 days ago" },
  { id: 2, name: "Monthly ROI Analysis", description: "Comprehensive revenue and cost breakdown", frequency: "Monthly", lastRun: "15 days ago" },
  { id: 3, name: "Campaign Deep-Dive", description: "Detailed analysis of individual campaigns", frequency: "On-demand", lastRun: "Never" },
  { id: 4, name: "Competitor Benchmark", description: "Your performance vs industry averages", frequency: "Monthly", lastRun: "3 days ago" },
];

export default function Analytics() {
  const [activeTab, setActiveTab] = useState("overview");
  const [reportDialogOpen, setReportDialogOpen] = useState(false);

  const stats = [
    { 
      title: "Total Impressions", 
      value: "48.2K", 
      change: "+14.2%", 
      icon: Users,
      info: "Impressions measure how often your content is shown. Your 48.2K impressions are 14.2% above average. To improve, focus on high-engagement hooks in your first 3 lines."
    },
    { 
      title: "Total Clicks", 
      value: "9,640", 
      change: "+8.4%", 
      icon: MousePointer2,
      info: "Total Clicks show direct interest. With 9,640 clicks (+8.4%), your CTAs are working. Try A/B testing 'Learn More' vs 'Get Started' to boost this further."
    },
    { 
      title: "Avg. CTR", 
      value: "20.0%", 
      change: "+2.1%", 
      icon: Target,
      info: "CTR (20.0%) indicates relevance. This is a strong metric for your profile. To maintain growth, ensure your visuals match your brand tone consistently."
    },
    { 
      title: "Est. ROI", 
      value: "324%", 
      change: "+18.5%", 
      icon: DollarSign,
      info: "ROI of 324% demonstrates campaign efficiency. Your current strategy is highly profitable. Consider scaling your top-performing video ad set."
    },
    { 
      title: "Conversions", 
      value: "412", 
      change: "+12.8%", 
      icon: TrendingUp,
      info: "Conversions (412) are your ultimate goal. Your 12.8% growth shows strong funnel performance. Optimize your landing page load speed to reduce bounce rate."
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
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Analytics Intelligence</h1>
            <p className="text-muted-foreground font-medium">AI-powered insights, forecasting, and market analysis.</p>
          </div>
          <div className="flex gap-3">
            <Dialog open={reportDialogOpen} onOpenChange={setReportDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="outline" className="border-border hover:bg-secondary text-foreground font-bold rounded-xl h-11 px-6 flex items-center gap-2">
                  <FileText size={18} /> Generate Report
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-display">Generate Custom Report</DialogTitle>
                  <DialogDescription>Choose a template and customize your report settings.</DialogDescription>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    {reportTemplates.map((template) => (
                      <button
                        key={template.id}
                        className="p-4 rounded-2xl border border-border bg-card hover:border-primary/50 transition-all text-left group"
                        data-testid={`report-template-${template.id}`}
                      >
                        <div className="flex items-start justify-between mb-2">
                          <FileText size={20} className="text-primary" />
                          <Badge variant="secondary" className="text-[8px]">{template.frequency}</Badge>
                        </div>
                        <h4 className="font-bold text-sm mb-1 group-hover:text-primary transition-colors">{template.name}</h4>
                        <p className="text-xs text-muted-foreground">{template.description}</p>
                        <p className="text-[10px] text-muted-foreground/60 mt-2">Last run: {template.lastRun}</p>
                      </button>
                    ))}
                  </div>
                  
                  <div className="border-t border-border pt-6 space-y-4">
                    <h4 className="font-bold text-sm">Schedule Delivery</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Frequency</label>
                        <Select defaultValue="weekly">
                          <SelectTrigger className="rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="daily">Daily</SelectItem>
                            <SelectItem value="weekly">Weekly</SelectItem>
                            <SelectItem value="monthly">Monthly</SelectItem>
                            <SelectItem value="manual">Manual Only</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Time</label>
                        <Select defaultValue="9am">
                          <SelectTrigger className="rounded-xl">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="6am">6:00 AM</SelectItem>
                            <SelectItem value="9am">9:00 AM</SelectItem>
                            <SelectItem value="12pm">12:00 PM</SelectItem>
                            <SelectItem value="5pm">5:00 PM</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end gap-3">
                    <Button variant="outline" className="rounded-xl" onClick={() => setReportDialogOpen(false)}>Cancel</Button>
                    <Button className="rounded-xl bg-primary">Generate Now</Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
            <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl h-11 px-6 flex items-center gap-2 shadow-lg shadow-primary/20">
              <Download size={18} /> Export Data
            </Button>
          </div>
        </div>

        {/* Tab Navigation */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-secondary/30 rounded-2xl p-1.5 h-auto flex-wrap gap-1">
            <TabsTrigger value="overview" className="rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-slate-800">Overview</TabsTrigger>
            <TabsTrigger value="forecasting" className="rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-slate-800">
              <Sparkles size={14} className="mr-2" /> Predictive ROI
            </TabsTrigger>
            <TabsTrigger value="market-gaps" className="rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-slate-800">
              <Search size={14} className="mr-2" /> Market Gaps
            </TabsTrigger>
            <TabsTrigger value="reports" className="rounded-xl px-6 py-2.5 text-xs font-bold uppercase tracking-widest data-[state=active]:bg-white data-[state=active]:shadow-sm dark:data-[state=active]:bg-slate-800">
              <FileText size={14} className="mr-2" /> Reports
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8 mt-6">
            <SterlingIntelligenceBox 
              title="Strategic Performance Insight"
              description="Video content on Instagram is currently your strongest funnel driver, converting at 3.5% vs your LinkedIn static average of 1.2%. Scale up Instagram Reels production for Q1."
              actionText="Optimize current strategy"
            />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {stats.map((stat, i) => (
                <Card key={i} className="shadow-sm border-border hover-elevate transition-all bg-card/50 backdrop-blur-sm">
                  <CardHeader className="flex flex-row items-center justify-between gap-1 space-y-0 pb-2">
                    <div className="flex items-center gap-2">
                      <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.title}</CardTitle>
                      <TooltipProvider>
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Info size={12} className="text-muted-foreground/40 cursor-help" />
                          </TooltipTrigger>
                          <TooltipContent className="max-w-[200px] p-3 text-xs leading-relaxed z-[100]">
                            {stat.info}
                          </TooltipContent>
                        </Tooltip>
                      </TooltipProvider>
                    </div>
                    <stat.icon className="h-3 w-3 text-primary" />
                  </CardHeader>
                  <CardContent>
                    <div className="text-xl font-bold">{stat.value}</div>
                    <p className="text-[10px] text-green-600 font-bold mt-1 flex items-center gap-1">
                      {stat.change} <span className="text-muted-foreground font-medium">vs LW</span>
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Platform Comparison & Funnel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-sm border-border rounded-[2rem] p-6">
                <CardHeader className="px-0 pt-0 pb-6">
                  <CardTitle className="text-xl font-display font-bold">Platform Comparison</CardTitle>
                  <CardDescription>Engagement efficiency across your connected channels.</CardDescription>
                </CardHeader>
                <div className="space-y-4">
                  {[
                    { platform: "Instagram", reach: "24.2K", engagement: "5.2%", color: "bg-pink-500" },
                    { platform: "LinkedIn", reach: "18.1K", engagement: "3.1%", color: "bg-blue-600" },
                    { platform: "TikTok", reach: "5.9K", engagement: "8.4%", color: "bg-black" },
                  ].map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-secondary/20 rounded-2xl">
                      <div className="flex items-center gap-3">
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold", p.color)}>
                          {p.platform[0]}
                        </div>
                        <div>
                          <p className="font-bold text-sm">{p.platform}</p>
                          <p className="text-xs text-muted-foreground">{p.reach} Reach</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-primary">{p.engagement}</p>
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Engagement</p>
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground mt-4 italic">
                    <Sparkles size={12} className="inline mr-1 text-primary" />
                    Sterling: TikTok is showing early explosive engagement potential; prioritize short-form video experiment.
                  </p>
                </div>
              </Card>

              <Card className="shadow-sm border-border rounded-[2rem] p-6">
                <CardHeader className="px-0 pt-0 pb-6">
                  <CardTitle className="text-xl font-display font-bold">Marketing Funnel</CardTitle>
                  <CardDescription>Conversion efficiency from discovery to action.</CardDescription>
                </CardHeader>
                <div className="space-y-6 pt-2">
                  {[
                    { label: "Impressions", value: "48.2K", percentage: 100, color: "bg-primary/40" },
                    { label: "Clicks", value: "9,640", percentage: 20, color: "bg-primary/70" },
                    { label: "Conversions", value: "412", percentage: 4.2, color: "bg-primary" },
                  ].map((step, i) => (
                    <div key={i} className="space-y-2">
                      <div className="flex justify-between text-sm font-bold">
                        <span>{step.label}</span>
                        <span>{step.value}</span>
                      </div>
                      <div className="h-8 bg-secondary/30 rounded-lg overflow-hidden relative">
                        <div 
                          className={cn("h-full transition-all duration-1000", step.color)}
                          style={{ width: `${step.percentage}%` }}
                        />
                        {i > 0 && (
                          <div className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-white">
                            {step.percentage}%
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground mt-4 italic">
                    <Sparkles size={12} className="inline mr-1 text-primary" />
                    Sterling: Click-to-conversion rate is 4.2%. Improving landing page mobile speed could boost this to 6%.
                  </p>
                </div>
              </Card>
            </div>

            {/* Content Type & Best Time */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-sm border-border rounded-[2rem] p-6">
                <CardHeader className="px-0 pt-0 pb-6">
                  <CardTitle className="text-xl font-display font-bold">Content Type Breakdown</CardTitle>
                  <CardDescription>Which formats are resonating most with your audience.</CardDescription>
                </CardHeader>
                <div className="h-[250px] mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <RePie>
                      <Pie
                        data={[
                          { name: 'Video', value: 45 },
                          { name: 'Carousel', value: 30 },
                          { name: 'Static', value: 25 },
                        ]}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        <Cell fill="#4F7CFF" />
                        <Cell fill="#8b5cf6" />
                        <Cell fill="#cbd5e1" />
                      </Pie>
                      <ChartTooltip />
                    </RePie>
                  </ResponsiveContainer>
                </div>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="p-2 bg-secondary/20 rounded-xl">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Video</p>
                    <p className="font-bold text-primary">45%</p>
                  </div>
                  <div className="p-2 bg-secondary/20 rounded-xl">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Carousel</p>
                    <p className="font-bold text-purple-500">30%</p>
                  </div>
                  <div className="p-2 bg-secondary/20 rounded-xl">
                    <p className="text-[10px] text-muted-foreground uppercase font-bold">Static</p>
                    <p className="font-bold text-slate-400">25%</p>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-4 italic">
                  <Sparkles size={12} className="inline mr-1 text-primary" />
                  Sterling: Carousels have the highest save rate (12%); use them for educational 'how-to' content.
                </p>
              </Card>

              <Card className="shadow-sm border-border rounded-[2rem] p-6">
                <CardHeader className="px-0 pt-0 pb-6">
                  <CardTitle className="text-xl font-display font-bold">Best Time to Post</CardTitle>
                  <CardDescription>Engagement peaks by day and hour.</CardDescription>
                </CardHeader>
                <div className="space-y-4">
                  {[
                    { day: "Tuesday", time: "9:00 AM", score: 95 },
                    { day: "Thursday", time: "2:00 PM", score: 88 },
                    { day: "Wednesday", time: "11:00 AM", score: 82 },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 p-3 bg-secondary/20 rounded-2xl">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                        <Clock size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{item.day} @ {item.time}</p>
                        <div className="w-full bg-secondary/40 h-1.5 rounded-full mt-2">
                          <div className="bg-primary h-full rounded-full" style={{ width: `${item.score}%` }} />
                        </div>
                      </div>
                      <div className="text-xs font-bold text-primary">{item.score}%</div>
                    </div>
                  ))}
                  <p className="text-xs text-muted-foreground mt-4 italic">
                    <Sparkles size={12} className="inline mr-1 text-primary" />
                    Sterling: Your audience is most active during mid-morning coffee breaks on Tuesdays.
                  </p>
                </div>
              </Card>
            </div>

            {/* Top Posts with "Why it worked" */}
            <div className="space-y-6">
              <h2 className="text-2xl font-display font-bold">Performance Deep Dive</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  {
                    title: "The Future of Marketing",
                    platform: "LinkedIn",
                    metric: "8.4% CTR",
                    why: "The pain-point driven hook in the first sentence directly addressed Q1 budget anxieties.",
                    recommendation: "Replicate this 'controversial but helpful' tone in future LinkedIn posts."
                  },
                  {
                    title: "Our New Product Launch",
                    platform: "Instagram",
                    metric: "12K Reach",
                    why: "High-contrast visuals combined with a trending audio track boosted Discover visibility.",
                    recommendation: "Use similar color palettes for upcoming product announcement reels."
                  }
                ].map((post, i) => (
                  <Card key={i} className="shadow-sm border-border rounded-[2rem] overflow-hidden bg-card/50">
                    <div className="h-32 bg-secondary/30 flex items-center justify-center">
                      <FileText size={48} className="text-muted-foreground/20" />
                    </div>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <h4 className="font-bold">{post.title}</h4>
                        <Badge variant="secondary" className="bg-primary/10 text-primary">{post.metric}</Badge>
                      </div>
                      <div className="space-y-3">
                        <div className="p-3 bg-green-500/5 border border-green-500/10 rounded-xl">
                          <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest mb-1">Why this worked</p>
                          <p className="text-xs text-foreground/80">{post.why}</p>
                        </div>
                        <div className="p-3 bg-primary/5 border border-primary/10 rounded-xl">
                          <p className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">Sterling Recommendation</p>
                          <p className="text-xs text-foreground/80">{post.recommendation}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Historical Performance Trend</CardTitle>
                  <CardDescription>Visualizing impressions and clicks over the last 7 days.</CardDescription>
                </div>
                <div className="flex gap-4 flex-wrap">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Impressions</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-purple-500" />
                    <span className="text-[10px] font-bold text-muted-foreground uppercase">Clicks</span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="h-[300px] pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trendData}>
                    <defs>
                      <linearGradient id="colorImp" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#4F7CFF" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#4F7CFF" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                    <ChartTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                    <Area type="monotone" dataKey="impressions" stroke="#4F7CFF" fillOpacity={1} fill="url(#colorImp)" strokeWidth={3} />
                    <Line type="monotone" dataKey="clicks" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 5, fill: "#8b5cf6" }} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Predictive ROI Tab */}
          <TabsContent value="forecasting" className="space-y-6 mt-6">
            <SterlingIntelligenceBox 
              title="Q2 Revenue Forecast: $84K"
              description="Based on current growth trajectory and seasonal patterns, Sterling predicts a 108% increase in ROI by end of Q2. Key drivers: video content momentum and improved email open rates."
              actionText="View detailed forecast"
            />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-2 shadow-sm border-border">
                <CardHeader>
                  <div className="flex items-center gap-2">
                    <Sparkles size={20} className="text-primary" />
                    <CardTitle>ROI Forecast (Next 6 Months)</CardTitle>
                  </div>
                  <CardDescription>Actual performance vs AI-predicted trajectory</CardDescription>
                </CardHeader>
                <CardContent className="h-[350px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={roiForecastData}>
                      <defs>
                        <linearGradient id="predictedGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#22c55e" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#22c55e" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                      <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} tickFormatter={(v) => `$${v/1000}K`} />
                      <ChartTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                      <Area type="monotone" dataKey="predicted" stroke="#22c55e" fillOpacity={1} fill="url(#predictedGrad)" strokeWidth={2} strokeDasharray="5 5" name="Predicted" />
                      <Line type="monotone" dataKey="actual" stroke="#4F7CFF" strokeWidth={3} dot={{ r: 5 }} name="Actual" />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="space-y-4">
                <Card className="shadow-sm border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <TrendingUp size={16} className="text-green-500" /> Predicted Growth
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold text-green-600">+108%</p>
                    <p className="text-xs text-muted-foreground mt-1">By end of Q2 2026</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-border">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2">
                      <Target size={16} className="text-primary" /> Confidence Level
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">87%</p>
                    <p className="text-xs text-muted-foreground mt-1">Based on 12 months data</p>
                  </CardContent>
                </Card>

                <Card className="shadow-sm border-border bg-amber-50/50 dark:bg-amber-900/10 border-amber-200/50">
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm flex items-center gap-2 text-amber-700 dark:text-amber-500">
                      <AlertTriangle size={16} /> Risk Factor
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm font-bold text-amber-800 dark:text-amber-400">Q2 market volatility</p>
                    <p className="text-xs text-amber-600/80 dark:text-amber-500/80 mt-1">Consider diversifying channels</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          {/* Market Gaps Tab */}
          <TabsContent value="market-gaps" className="space-y-6 mt-6">
            <SterlingIntelligenceBox 
              title="3 Critical Market Opportunities Found"
              description="Sterling analyzed your competitors and identified untapped segments. Influencer collaborations and user-generated content represent your biggest growth opportunities with 37% and 33% gaps respectively."
              actionText="Create gap-closing strategy"
            />

            <Card className="shadow-sm border-border">
              <CardHeader>
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Search size={20} className="text-primary" /> Market Gap Analysis
                    </CardTitle>
                    <CardDescription>Your performance vs industry competitors</CardDescription>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">AI-Powered Analysis</Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {marketGapData.map((item, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-border bg-card hover:border-primary/30 transition-all">
                      <div className="flex items-center justify-between mb-3 gap-4 flex-wrap">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-10 h-10 rounded-xl flex items-center justify-center",
                            item.opportunity === "Critical" ? "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" :
                            item.opportunity === "High" ? "bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400" :
                            "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
                          )}>
                            {item.gap > 0 ? <TrendingDown size={20} /> : <TrendingUp size={20} />}
                          </div>
                          <div>
                            <p className="font-bold text-sm">{item.segment}</p>
                            <p className="text-[10px] text-muted-foreground uppercase tracking-widest">{item.opportunity}</p>
                          </div>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={cn(
                            "text-xs",
                            item.opportunity === "Strength" ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                          )}
                        >
                          {item.gap > 0 ? `${item.gap}% behind` : `${Math.abs(item.gap)}% ahead`}
                        </Badge>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between text-[10px] mb-1">
                            <span className="font-bold text-muted-foreground uppercase tracking-widest">You</span>
                            <span className="font-bold">{item.you}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${item.you}%` }} />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex justify-between text-[10px] mb-1">
                            <span className="font-bold text-muted-foreground uppercase tracking-widest">Competitors</span>
                            <span className="font-bold">{item.competitors}%</span>
                          </div>
                          <div className="h-2 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-slate-400 rounded-full transition-all" style={{ width: `${item.competitors}%` }} />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports" className="space-y-6 mt-6">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h2 className="text-xl font-bold">Scheduled Reports</h2>
                <p className="text-sm text-muted-foreground">Automated reports delivered to your inbox</p>
              </div>
              <Button className="bg-primary rounded-xl" onClick={() => setReportDialogOpen(true)}>
                <Plus size={18} className="mr-2" /> New Report
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {reportTemplates.map((template) => (
                <Card key={template.id} className="shadow-sm border-border hover:border-primary/30 transition-all group">
                  <CardHeader className="flex flex-row items-start justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-xl bg-primary/10 text-primary">
                        <FileText size={24} />
                      </div>
                      <div>
                        <CardTitle className="text-base group-hover:text-primary transition-colors">{template.name}</CardTitle>
                        <CardDescription className="mt-1">{template.description}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="secondary">{template.frequency}</Badge>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Clock size={14} />
                        <span>Last run: {template.lastRun}</span>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm" className="text-xs">Edit</Button>
                        <Button variant="outline" size="sm" className="text-xs">Run Now</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="shadow-sm border-border bg-muted/30">
              <CardContent className="p-8 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                  <Calendar size={32} className="text-primary" />
                </div>
                <h3 className="font-bold text-lg mb-2">Schedule Custom Reports</h3>
                <p className="text-sm text-muted-foreground max-w-md mx-auto mb-6">
                  Set up automated reports to track your marketing performance. Sterling will analyze and summarize key insights for you.
                </p>
                <Button className="bg-primary rounded-xl" onClick={() => setReportDialogOpen(true)}>
                  Create Scheduled Report
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </motion.div>
    </AppLayout>
  );
}
