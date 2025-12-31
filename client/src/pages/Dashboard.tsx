import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalyticsSummary } from "@/hooks/use-analytics";
import { useAuth } from "@/hooks/use-auth";
import { BarChart, Activity, Users, ArrowUpRight, Plus, Sparkles, Target, MousePointer2 } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { motion } from "framer-motion";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const trendData = [
  { day: "Mon", engagement: 420 },
  { day: "Tue", engagement: 510 },
  { day: "Wed", engagement: 480 },
  { day: "Thu", engagement: 620 },
  { day: "Fri", engagement: 580 },
  { day: "Sat", engagement: 710 },
  { day: "Sun", engagement: 680 },
];

export default function Dashboard() {
  const { user } = useAuth();
  
  const stats = [
    { label: "Reach", value: "124.5K", change: "+12%", icon: Users },
    { label: "Engagement", value: "4.8%", change: "+2.1%", icon: Activity },
    { label: "Total Clicks", value: "9,640", change: "+450", icon: MousePointer2 },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8 pb-12">
        
        {/* Welcome Section */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-4xl font-display font-bold text-foreground mb-2">
              Welcome back, {user?.username}
            </h1>
            <p className="text-muted-foreground font-medium">Here's a quick overview of your brand performance today.</p>
          </div>
          <div className="flex gap-3">
            <button className="px-5 py-2.5 bg-secondary text-foreground rounded-xl font-bold border border-border hover:bg-secondary/80 transition-all flex items-center gap-2 text-sm uppercase tracking-wider">
              View Reports
            </button>
            <button className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center gap-2 text-sm uppercase tracking-wider">
              <Plus size={18} /> New Post
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="shadow-sm border-border hover:border-primary/20 transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">{stat.label}</CardTitle>
                <stat.icon size={16} className="text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="inline-flex items-center gap-1 text-green-600 text-xs font-bold">
                  <ArrowUpRight size={12} />
                  {stat.change} <span className="text-muted-foreground font-medium ml-1">vs last week</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart Overview */}
          <Card className="lg:col-span-8 shadow-sm border-border">
            <CardHeader>
              <CardTitle className="text-lg">Engagement Snapshot</CardTitle>
              <CardDescription>Daily engagement trend across all channels.</CardDescription>
            </CardHeader>
            <CardContent className="h-[300px] pt-4">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 600}} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="engagement" stroke="#4F7CFF" strokeWidth={4} dot={{ r: 0 }} activeDot={{ r: 6, strokeWidth: 0 }} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* AI Insight Card */}
          <Card className="lg:col-span-4 bg-gradient-to-br from-primary/5 to-purple-500/5 border-primary/10 shadow-sm relative overflow-hidden">
             <CardHeader>
               <div className="flex items-center gap-2 text-primary mb-1">
                 <Sparkles size={16} />
                 <span className="text-[10px] font-bold uppercase tracking-widest">Sterling's Daily Focus</span>
               </div>
               <CardTitle className="text-lg">Drive More Clicks</CardTitle>
             </CardHeader>
             <CardContent className="space-y-4">
               <p className="text-sm text-muted-foreground leading-relaxed font-medium">
                 Your LinkedIn engagement is peaking on Wednesday mornings. Shift your high-value authority posts to 9:00 AM EST to maximize reach.
               </p>
               <button className="w-full py-2.5 bg-primary text-white font-bold rounded-xl text-[10px] uppercase tracking-widest shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all">
                 Apply Recommendation
               </button>
             </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <Card className="border-border shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-border">
              {[1, 2, 3].map((_, i) => (
                <div key={i} className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                      <Activity size={20} />
                    </div>
                    <div>
                      <h4 className="text-foreground font-bold text-sm">Scheduled "Q4 Strategic Goals" for LinkedIn</h4>
                      <p className="text-muted-foreground text-xs font-medium uppercase tracking-wider mt-0.5">Jan 02 at 9:42 AM</p>
                    </div>
                  </div>
                  <span className="text-[10px] px-3 py-1 bg-primary/10 text-primary rounded-full font-bold uppercase tracking-widest">Scheduled</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

      </div>
    </AppLayout>
  );
}
