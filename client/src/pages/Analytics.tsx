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
          <TabsContent value="overview" className="space-y-6 mt-6">
            <SterlingIntelligenceBox 
              title="High ROI on Video Content"
              description="Your LinkedIn engagement is peaking on Wednesday mornings. Reels are driving 2.4x more clicks than static posts this week. Focus your budget on video creative for the upcoming product launch."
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

            <Card className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between gap-4">
                <div>
                  <CardTitle>Performance Trend</CardTitle>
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
