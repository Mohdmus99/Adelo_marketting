import { AppLayout } from "@/components/layout/AppLayout";
import { useAnalyticsSummary } from "@/hooks/use-analytics";
import { useAuth } from "@/hooks/use-auth";
import { BarChart, Activity, Users, ArrowUpRight, Plus, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Dashboard() {
  const { user } = useAuth();
  const { data: analytics } = useAnalyticsSummary();

  // Mock data for display if analytics is empty
  const stats = [
    { label: "Total Impressions", value: "124.5K", change: "+12%", icon: Users },
    { label: "Engagement Rate", value: "4.8%", change: "+2.1%", icon: Activity },
    { label: "Total Followers", value: "8,940", change: "+450", icon: BarChart },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Welcome Section */}
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-white mb-2">
              Good morning, {user?.username}
            </h1>
            <p className="text-gray-400">Here's what's happening with your brand today.</p>
          </div>
          <button className="px-5 py-2.5 bg-primary text-white rounded-xl font-medium shadow-lg shadow-primary/25 hover:bg-primary/90 transition-all flex items-center gap-2">
            <Plus size={18} /> New Post
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-[#161821] border border-white/5 p-6 rounded-2xl relative overflow-hidden group hover:border-white/10 transition-colors"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <stat.icon size={64} />
              </div>
              <div className="relative z-10">
                <p className="text-gray-400 text-sm font-medium mb-1">{stat.label}</p>
                <div className="text-3xl font-bold text-white mb-3">{stat.value}</div>
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-green-500/10 text-green-400 text-xs font-bold">
                  <ArrowUpRight size={12} />
                  {stat.change}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* AI Insight Card */}
        <div className="bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20 rounded-2xl p-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-purple-500 to-primary" />
          <div className="flex items-start gap-4">
            <div className="p-3 bg-primary/20 rounded-xl text-primary">
              <Sparkles size={24} />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">Sterling's Daily Insight</h3>
              <p className="text-gray-300 leading-relaxed max-w-3xl">
                Your engagement on LinkedIn has spiked by 25% this week, particularly on posts about "Remote Work Culture". 
                I recommend scheduling a follow-up post expanding on your team's remote rituals for Tuesday at 10 AM EST to capitalize on this momentum.
              </p>
              <button className="mt-4 text-primary font-medium hover:text-white transition-colors text-sm">
                Generate this post →
              </button>
            </div>
          </div>
        </div>

        {/* Recent Activity Mockup */}
        <div className="bg-[#161821] border border-white/5 rounded-2xl p-6">
          <h3 className="text-lg font-bold text-white mb-6">Recent Activity</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-gray-700 flex items-center justify-center text-gray-400">
                    <Activity size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-medium text-sm">Scheduled "Q4 Goals" for LinkedIn</h4>
                    <p className="text-gray-500 text-xs">Today at 9:42 AM</p>
                  </div>
                </div>
                <span className="text-xs px-3 py-1 bg-blue-500/10 text-blue-400 rounded-full font-medium">Scheduled</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
