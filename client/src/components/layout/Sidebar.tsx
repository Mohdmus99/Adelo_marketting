import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import logoImg from "@assets/Adelo.ai_1767125334952.png";
import { 
  LayoutDashboard, 
  Calendar, 
  PenTool, 
  BarChart2, 
  MessageSquare, 
  Settings, 
  LogOut,
  Sparkles,
  Megaphone,
  Lightbulb
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SterlingLogo, SterlingText } from "../sterling/SterlingBrand";

const sidebarItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/app" },
  { icon: Calendar, label: "Content Calendar", href: "/app/calendar" },
  { icon: PenTool, label: "Content Studio", href: "/app/studio" },
  { icon: BarChart2, label: "Analytics", href: "/app/analytics" },
  { icon: Megaphone, label: "Campaigns", href: "/app/campaigns" },
  { icon: Lightbulb, label: "Strategist", href: "/app/strategist" },
  { icon: MessageSquare, label: "Sterling AI", href: "/app/sterling" },
  { icon: Settings, label: "Settings", href: "/app/settings" },
];

export function Sidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-card border-r border-border flex flex-col fixed h-screen z-50 shadow-sm">
      <div className="p-8">
        <img src={logoImg} alt="Adelo" className="h-8 w-auto" />
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group cursor-pointer",
                isActive 
                  ? "bg-primary text-white shadow-lg shadow-primary/10" 
                  : "text-muted-foreground hover:text-primary hover:bg-primary/5"
              )}>
                {item.label === "Sterling AI" ? (
                  <SterlingLogo size={20} className={isActive ? "text-white" : "text-primary"} />
                ) : (
                  <item.icon size={20} className={cn(isActive ? "text-white" : "text-muted-foreground group-hover:text-primary transition-colors")} />
                )}
                <span className="font-semibold text-sm">
                  {item.label === "Sterling AI" ? <SterlingText className={cn(isActive && "text-white brightness-200")} /> : item.label}
                </span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4">
        <div className="bg-gradient-to-br from-primary/10 to-purple-500/10 border border-primary/20 rounded-2xl p-5 relative overflow-hidden group shadow-sm">
          <div className="relative z-10">
            <div className="flex items-center gap-2 text-primary mb-2">
              <Sparkles size={14} />
              <span className="text-[10px] font-bold uppercase tracking-wider">Pro Insight</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4 font-medium">
              Unlock Sterling's full potential with advanced analytics.
            </p>
            <button className="w-full py-2 bg-white hover:bg-muted text-primary text-[10px] font-bold rounded-lg transition-colors border border-border shadow-sm uppercase tracking-wider">
              Upgrade Plan
            </button>
          </div>
        </div>

        <button 
          onClick={() => logout()}
          className="w-full mt-4 flex items-center gap-3 px-4 py-3 text-muted-foreground hover:text-red-500 hover:bg-red-500/5 rounded-xl transition-all text-sm font-semibold"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
