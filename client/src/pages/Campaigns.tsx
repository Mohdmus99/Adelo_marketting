import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Megaphone, Target, ArrowUpRight, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function Campaigns() {
  const campaigns = [
    { name: "Winter Collection Launch", status: "active", spend: "$1,240", impressions: "45K", ctr: "3.2%" },
    { name: "Brand Awareness Q4", status: "planning", spend: "$0", impressions: "0", ctr: "0%" },
    { name: "Holiday Flash Sale", status: "completed", spend: "$3,500", impressions: "120K", ctr: "4.8%" },
  ];

  return (
    <AppLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-end justify-between">
          <div>
            <h1 className="text-3xl font-display font-bold text-foreground">Marketing Campaigns</h1>
            <p className="text-muted-foreground">Manage and optimize your paid and organic marketing efforts.</p>
          </div>
          <button className="px-5 py-2.5 bg-primary text-white rounded-xl font-bold shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all text-sm uppercase tracking-wider">
            Create Campaign
          </button>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {campaigns.map((camp, i) => (
            <Card key={i} className="shadow-sm border-border hover:border-primary/20 transition-colors">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl text-primary">
                      <Megaphone size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">{camp.name}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant={camp.status === "active" ? "default" : "secondary"} className="text-[10px] font-bold uppercase tracking-wider">
                          {camp.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground flex items-center gap-1">
                          <Clock size={12} /> Last updated 2h ago
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-12 text-right">
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Spend</p>
                      <p className="text-lg font-bold">{camp.spend}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">Impressions</p>
                      <p className="text-lg font-bold">{camp.impressions}</p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1">CTR</p>
                      <p className="text-lg font-bold text-primary flex items-center justify-end gap-1">
                        {camp.ctr} <ArrowUpRight size={14} />
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
