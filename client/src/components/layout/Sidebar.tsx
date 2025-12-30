import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Calendar, 
  PenTool, 
  BarChart3, 
  Megaphone, 
  Lightbulb, 
  Bot, 
  Settings,
  LogOut
} from "lucide-react";
import { useAuth } from "@/hooks/use-auth";
import logoImg from "@assets/Adelo.ai_1767125334952.png";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/app" },
  { icon: Calendar, label: "Calendar", href: "/app/calendar" },
  { icon: PenTool, label: "Studio", href: "/app/studio" },
  { icon: BarChart3, label: "Analytics", href: "/app/analytics" },
  { icon: Megaphone, label: "Campaigns", href: "/app/campaigns" },
  { icon: Lightbulb, label: "Strategist", href: "/app/strategist" },
  { icon: Bot, label: "Sterling", href: "/app/sterling" },
  { icon: Settings, label: "Settings", href: "/app/settings" },
];

export function Sidebar() {
  const [location] = useLocation();
  const { logout } = useAuth();

  return (
    <aside className="w-64 h-screen bg-[#0B0C10] border-r border-white/5 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 flex items-center gap-3">
        <img src={logoImg} alt="Adelo" className="h-8 w-auto" />
      </div>

      <nav className="flex-1 px-4 py-6 space-y-1">
        {navItems.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.href} href={item.href}>
              <div
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group
                  ${isActive 
                    ? "bg-primary/10 text-primary font-medium" 
                    : "text-gray-400 hover:text-white hover:bg-white/5"}
                `}
              >
                <item.icon 
                  size={20} 
                  className={isActive ? "text-primary" : "text-gray-500 group-hover:text-white transition-colors"} 
                />
                <span>{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/5">
        <button
          onClick={() => logout()}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
        >
          <LogOut size={20} />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
