import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { BarChart2, TrendingUp, Users, Target } from "lucide-react";

export default function Analytics() {
  const stats = [
    { title: "Total Reach", value: "48.2K", change: "+14.2%", icon: Users },
    { title: "Engagement", value: "5.4%", change: "+2.1%", icon: Target },
    { title: "Avg. ROI", value: "3.2x", change: "+0.4x", icon: TrendingUp },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">Analytics Intelligence</h1>
          <p className="text-muted-foreground">Deep insights into your brand performance across all channels.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="shadow-sm border-border">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-bold text-muted-foreground uppercase tracking-wider">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-green-600 font-bold mt-1">
                  {stat.change} <span className="text-muted-foreground font-medium">from last month</span>
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="shadow-sm border-border">
            <CardHeader>
              <CardTitle>Platform Distribution</CardTitle>
              <CardDescription>Engagement breakdown by social channel.</CardDescription>
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center text-muted-foreground bg-muted/20 rounded-xl m-4 border border-dashed border-border">
              <BarChart2 className="w-8 h-8 opacity-20 mr-2" /> [Chart Placeholder]
            </CardContent>
          </Card>
          <Card className="shadow-sm border-border">
            <CardHeader>
              <CardTitle>Audience Sentiment</CardTitle>
              <CardDescription>How users are reacting to your content.</CardDescription>
            </CardHeader>
            <CardContent className="h-64 flex items-center justify-center text-muted-foreground bg-muted/20 rounded-xl m-4 border border-dashed border-border">
              <TrendingUp className="w-8 h-8 opacity-20 mr-2" /> [Sentiment Placeholder]
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
