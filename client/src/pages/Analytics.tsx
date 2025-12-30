import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart2, TrendingUp, Users, Target, MousePointer2, DollarSign, PieChart, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RePie, Pie, Cell } from "recharts";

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
    { title: "Total Impressions", value: "48.2K", change: "+14.2%", icon: Users },
    { title: "Total Clicks", value: "9,640", change: "+8.4%", icon: MousePointer2 },
    { title: "Avg. CTR", value: "20.0%", change: "+2.1%", icon: Target },
    { title: "Total Spend", value: "$1,240", change: "+5.2%", icon: DollarSign },
    { title: "Conversions", value: "412", change: "+12.8%", icon: TrendingUp },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Analytics Intelligence</h1>
          <p className="text-muted-foreground">Comprehensive insights into your brand performance across all channels.</p>
        </div>

        {/* AI Insight Bar */}
        <Card className="bg-gradient-to-r from-primary/5 to-purple-500/5 border-primary/20 shadow-sm">
          <CardContent className="p-6 flex items-start gap-4">
            <div className="p-3 bg-primary/10 rounded-xl text-primary">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-2">Sterling's Daily Insight</h3>
              <div className="space-y-2 text-sm text-muted-foreground leading-relaxed">
                <p>• Your LinkedIn engagement is peaking on Wednesday mornings—consider shifting your high-value authority posts to 9:00 AM EST.</p>
                <p>• Reels are driving 2.4x more clicks than static posts this week. Focus your budget on video creative for the upcoming product launch.</p>
                <p>• Audience sentiment is trending positive (+15%) following the latest customer success stories series.</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {stats.map((stat, i) => (
            <Card key={i} className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.title}</CardTitle>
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Main Chart */}
          <Card className="lg:col-span-8 shadow-sm border-border">
            <CardHeader>
              <CardTitle>Performance Trend</CardTitle>
              <CardDescription>Impressions and clicks over the last 7 days.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                  <Tooltip 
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
              <CardDescription>Audience distribution across platforms.</CardDescription>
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
