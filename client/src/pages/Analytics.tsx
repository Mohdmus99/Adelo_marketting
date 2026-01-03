import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart2, TrendingUp, Users, Target, MousePointer2, DollarSign, PieChart, Sparkles, Info, Download } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as ChartTooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell } from "recharts";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";

const trendData = [
  { day: "Mon", impressions: 4200, clicks: 840 },
  { day: "Tue", impressions: 5100, clicks: 1020 },
  { day: "Wed", impressions: 4800, clicks: 960 },
  { day: "Thu", impressions: 6200, clicks: 1240 },
  { day: "Fri", impressions: 5800, clicks: 1160 },
  { day: "Sat", impressions: 7100, clicks: 1420 },
  { day: "Sun", impressions: 6800, clicks: 1360 },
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
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">Analytics Intelligence</h1>
            <p className="text-muted-foreground font-medium">Deep-dive into your cross-platform performance metrics.</p>
          </div>
          <Button variant="outline" className="border-border hover:bg-secondary text-foreground font-bold rounded-xl h-11 px-6 flex items-center gap-2">
            <Download size={18} /> Export Data
          </Button>
        </div>

        {/* AI Insight Bar */}
        <Card className="bg-gradient-to-r from-primary/10 via-purple-500/10 to-transparent border-primary/30 shadow-md relative overflow-hidden">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl text-primary flex-shrink-0 shadow-sm">
              <Sparkles size={24} />
            </div>
            <div>
              <div className="flex items-center gap-2 text-primary mb-1">
                <SterlingLogo size={16} />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em]"><SterlingText /> Daily Insight</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-2">High ROI on Video Content</h3>
              <div className="space-y-2 text-sm text-muted-foreground leading-relaxed font-medium max-w-3xl">
                <p>• Your LinkedIn engagement is peaking on Wednesday mornings—consider shifting your high-value authority posts to 9:00 AM EST.</p>
                <p>• Reels are driving 2.4x more clicks than static posts this week. Focus your budget on video creative for the upcoming product launch.</p>
                <p>• Audience sentiment is trending positive (+15%) following the latest customer success stories series.</p>
              </div>
              <button className="mt-4 text-primary font-bold hover:underline transition-all text-xs uppercase tracking-widest">
                Optimize current strategy →
              </button>
            </div>
          </CardContent>
        </Card>

        {/* KPI Grid */}
        <TooltipProvider>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stats.map((stat, i) => (
              <Card key={i} className="shadow-sm border-border">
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
          {/* Main Chart */}
          <Card className="lg:col-span-8 shadow-sm border-border">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Visualizing impressions and clicks over the last 7 days.</CardDescription>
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
                  <Line type="monotone" dataKey="impressions" stroke="#4F7CFF" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  <Line type="monotone" dataKey="clicks" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Pie Chart */}
          <Card className="lg:col-span-4 shadow-sm border-border">
            <CardHeader>
              <CardTitle>Channel Mix</CardTitle>
              <CardDescription>Audience distribution across social platforms.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] flex flex-col items-center justify-center">
              <ResponsiveContainer width="100%" height={200}>
                <RePie>
                  <Pie
                    data={platformData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {platformData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </RePie>
              </ResponsiveContainer>
              <div className="w-full space-y-2 mt-4">
                {platformData.map((entry) => (
                  <div key={entry.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                      <span className="font-medium text-muted-foreground">{entry.name}</span>
                    </div>
                    <span className="font-bold">{entry.value}%</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
