import { Badge } from "@/components/ui/badge";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart2, TrendingUp, Users, Target, MousePointer2, DollarSign, PieChart, Sparkles, Info, Download, Lightbulb, MessageSquare, Zap, Plus } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell, AreaChart, Area } from "recharts";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { SterlingLogo, SterlingText, SterlingIntelligenceBox } from "@/components/sterling/SterlingBrand";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { AITooltip } from "@/components/sterling/AITooltip";

const trendData = [
  { day: "Mon", impressions: 4200, clicks: 840, conversion: 2.1, insight: "Steady start. Your morning posts on LinkedIn are performing above average." },
  { day: "Tue", impressions: 5100, clicks: 1020, conversion: 2.4, insight: "Engagement peak. Pain-point hooks are driving 15% more clicks today." },
  { day: "Wed", impressions: 4800, clicks: 960, conversion: 2.2, insight: "Stable performance. Consider testing a new CTA for the afternoon slot." },
  { day: "Thu", impressions: 6200, clicks: 1240, conversion: 3.1, insight: "Conversion surge! The new video creative is resonating with your audience." },
  { day: "Fri", impressions: 5800, clicks: 1160, conversion: 2.8, insight: "High retention. People are spending 30% more time on your carousels." },
  { day: "Sat", impressions: 7100, clicks: 1420, conversion: 3.5, insight: "Weekend momentum. High ROI on lifestyle content today." },
  { day: "Sun", impressions: 6800, clicks: 1360, conversion: 3.2, insight: "Strong finish. Schedule your Q1 teaser for tomorrow morning." },
];

const hookPerformance = [
  { hook: "Stop wasting 10 hours per week on...", perf: "4.2x", color: "text-green-600 bg-green-50" },
  { hook: "This one change saved our team...", perf: "3.8x", color: "text-green-600 bg-green-50" },
  { hook: "Why most marketing agencies fail...", perf: "3.1x", color: "text-green-600 bg-green-50" },
];

const bestCTAs = [
  { cta: "Start Free Trial", cvr: "8.4%", color: "text-blue-600 bg-blue-50" },
  { cta: "Get Started", cvr: "6.2%", color: "text-blue-600 bg-blue-50" },
  { cta: "Book Demo", cvr: "5.8%", color: "text-blue-600 bg-blue-50" },
];

const platformData = [
  { name: "Instagram", value: 45, color: "#4F7CFF" },
  { name: "LinkedIn", value: 30, color: "#0077B5" },
  { name: "TikTok", value: 25, color: "#000000" },
];

export default function Analytics() {
  const stats = [
    { 
      title: "Total Impressions", 
      value: "48.2K", 
      change: "+14.2%", 
      icon: Users,
      info: "The total number of times your content was displayed on screen. To improve, focus on high-engagement hooks."
    },
    { 
      title: "Total Clicks", 
      value: "9,640", 
      change: "+8.4%", 
      icon: MousePointer2,
      info: "The total number of clicks on your content and links. Use compelling CTAs to drive more traffic."
    },
    { 
      title: "Avg. CTR", 
      value: "20.0%", 
      change: "+2.1%", 
      icon: Target,
      info: "Click-Through Rate: The percentage of people who clicked after seeing your content. Higher CTR means higher relevance."
    },
    { 
      title: "Total Spend", 
      value: "$1,240", 
      change: "+5.2%", 
      icon: DollarSign,
      info: "The total budget spent across all active paid campaigns this period."
    },
    { 
      title: "Conversions", 
      value: "412", 
      change: "+12.8%", 
      icon: TrendingUp,
      info: "The number of users who completed a desired action (e.g., sign up). Optimize your landing page to increase this."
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
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Analytics Intelligence</h1>
            <p className="text-muted-foreground font-medium">Deep-dive into your cross-platform performance metrics.</p>
          </div>
          <Button variant="outline" className="border-border hover:bg-secondary text-foreground font-bold rounded-xl h-11 px-6 flex items-center gap-2">
            <Download size={18} /> Export Data
          </Button>
        </div>

        {/* Sterling Strategic Insight */}
        <SterlingIntelligenceBox 
          title="High ROI on Video Content"
          description="Your LinkedIn engagement is peaking on Wednesday mornings. Reels are driving 2.4x more clicks than static posts this week. Focus your budget on video creative for the upcoming product launch."
          actionText="Optimize current strategy"
          onAction={() => console.log("Optimize")}
        />

        {/* KPI Grid */}
        <TooltipProvider>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stats.map((stat, i) => (
              <Card key={i} className="shadow-sm border-border hover-elevate transition-all">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.title}</CardTitle>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Info size={12} className="text-muted-foreground/40 cursor-help" />
                      </TooltipTrigger>
                      <TooltipContent className="max-w-[200px] p-3 text-xs leading-relaxed">
                        {stat.info}
                      </TooltipContent>
                    </Tooltip>
                  </div>
                  <stat.icon className="h-3 w-3 text-primary" />
                </CardHeader>
                <CardContent>
                  <div className="text-xl font-bold">{stat.value}</div>
                  <p className="text-[10px] text-green-600 font-bold mt-1">
                    {stat.change} <span className="text-muted-foreground font-medium">vs LW</span>
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </TooltipProvider>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Performance Intelligence */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center gap-2">
                <Lightbulb size={18} className="text-primary" />
                <CardTitle className="text-lg">Performance Intelligence</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-4">
                  <div className="p-2 bg-green-50 text-green-600 rounded-lg">
                    <TrendingUp size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Hook Performance</p>
                    <p className="text-xs text-muted-foreground mt-1">Your pain-point hooks are converting 34% better than generic headlines</p>
                    <button className="mt-2 text-primary font-bold text-[10px] uppercase tracking-wider">→ Continue using problem-focused opening lines</button>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-4">
                  <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
                    <Info size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">CTA Engagement</p>
                    <p className="text-xs text-muted-foreground mt-1">Direct CTAs like "Start Free Trial" outperform soft CTAs by 28%</p>
                    <button className="mt-2 text-primary font-bold text-[10px] uppercase tracking-wider">→ Replace "Learn More" with action-oriented CTAs</button>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-border bg-card flex items-start gap-4">
                  <div className="p-2 bg-purple-50 text-purple-600 rounded-lg">
                    <Zap size={16} />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Content Angle</p>
                    <p className="text-xs text-muted-foreground mt-1">Educational content generates 2x more engagement than promotional posts</p>
                    <button className="mt-2 text-primary font-bold text-[10px] uppercase tracking-wider">→ Increase educational content ratio to 60/40</button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-2 gap-4">
              <Card className="shadow-sm border-border">
                <CardHeader>
                  <CardTitle className="text-sm">Top Hooks</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {hookPerformance.slice(0, 2).map((item, i) => (
                    <div key={i} className="space-y-1">
                      <p className="text-xs font-medium truncate">"{item.hook}"</p>
                      <Badge variant="secondary" className={cn("text-[10px] px-2 py-0", item.color)}>{item.perf} performance</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
              <Card className="shadow-sm border-border">
                <CardHeader>
                  <CardTitle className="text-sm">Best CTAs</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {bestCTAs.slice(0, 2).map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <p className="text-xs font-medium">"{item.cta}"</p>
                      <Badge variant="secondary" className={cn("text-[10px] px-2 py-0", item.color)}>{item.cvr} CVR</Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Hooks & CTA Library */}
          <div className="lg:col-span-6 space-y-6">
            <Card className="shadow-sm border-border h-full">
              <CardHeader className="flex flex-row items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-primary" />
                  <CardTitle className="text-lg">Your Hook & CTA Library</CardTitle>
                </div>
                <Tabs defaultValue="hooks">
                  <TabsList className="bg-secondary/50 rounded-lg p-1 h-8">
                    <TabsTrigger value="hooks" className="text-[10px] h-6 px-3 rounded-md">Hooks</TabsTrigger>
                    <TabsTrigger value="ctas" className="text-[10px] h-6 px-3 rounded-md">CTAs</TabsTrigger>
                  </TabsList>
                </Tabs>
              </CardHeader>
              <CardContent className="flex flex-col h-[400px]">
                <div className="flex gap-2 mb-6">
                  <input placeholder="Add a new hook..." className="flex-1 bg-muted/30 border border-border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-primary outline-none" />
                  <Button size="icon" className="h-8 w-8 bg-primary/10 text-primary hover:bg-primary/20"><Plus size={14} /></Button>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center text-center opacity-40">
                  <Sparkles size={48} className="text-muted-foreground mb-4" />
                  <p className="text-sm font-medium">No hooks yet. Add your first one or let Sterling suggest some.</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart */}
          <Card className="lg:col-span-7 shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>Performance Trend</CardTitle>
                <CardDescription>Visualizing impressions and clicks over the last 7 days.</CardDescription>
              </div>
              <div className="flex gap-2">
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
                  <ChartTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Area type="monotone" dataKey="impressions" stroke="#4F7CFF" fillOpacity={1} fill="url(#colorImp)" strokeWidth={3} />
                  <Line 
                    type="monotone" 
                    dataKey="clicks" 
                    stroke="#8b5cf6" 
                    strokeWidth={3} 
                    dot={(props: any) => {
                      const { cx, cy, payload } = props;
                      return (
                        <AITooltip 
                          key={`dot-${payload.day}`}
                          label={`${payload.day} Clicks`} 
                          value={payload.clicks} 
                          insight={payload.insight}
                        >
                          <circle cx={cx} cy={cy} r={6} fill="#8b5cf6" className="cursor-pointer hover:fill-primary transition-colors" />
                        </AITooltip>
                      );
                    }} 
                    activeDot={{ r: 8 }} 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top Performing Campaigns */}
          <Card className="lg:col-span-5 shadow-sm border-border">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Top Performing Campaigns</CardTitle>
              <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">View all</button>
            </CardHeader>
            <CardContent className="space-y-6">
              {[
                { name: "Q1 Lead Generation", type: "Leads", metrics: "145,200", color: "bg-orange-400" },
                { name: "Brand Awareness Push", type: "Awareness", metrics: "89,500", color: "bg-slate-400" },
                { name: "Holiday Flash Sale", type: "Conversion", metrics: "76,400", color: "bg-orange-700" }
              ].map((campaign, i) => (
                <div key={i} className="flex items-center justify-between group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold", campaign.color)}>{i+1}</div>
                    <div>
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">{campaign.name}</p>
                      <p className="text-xs text-muted-foreground">{campaign.type}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold">{campaign.metrics}</p>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">impressions</p>
                  </div>
                </div>
              ))}

              <div className="pt-6 border-t border-border">
                <SterlingIntelligenceBox 
                  className="bg-primary border-none shadow-none text-white rounded-[1.5rem]"
                  title="CTR Improving Strong"
                  description="Your click-through rate jumped 15% week-over-week. Creative refresh is working. Next: Test 2 more creative variations this week to sustain momentum."
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </AppLayout>
  );
}
