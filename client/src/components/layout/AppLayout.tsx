import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Bell, Search, User } from "lucide-react";
import { SterlingDock } from "../sterling/SterlingDock";
import { useAuth } from "@/hooks/use-auth";
import { SterlingLogo, SterlingText } from "../sterling/SterlingBrand";

interface AppLayoutProps {
  children: ReactNode;
}

import logoImg from "@assets/Adelo.ai_1767125334952.png";

export function AppLayout({ children }: AppLayoutProps) {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col relative">
        <header className="h-16 px-8 border-b border-border flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-4 text-muted-foreground">
            <Search size={18} />
            <input 
              type="text" 
              placeholder="Search anything..." 
              className="bg-transparent border-none focus:ring-0 placeholder:text-muted-foreground/60 text-sm w-64"
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-muted-foreground hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold text-foreground flex items-center justify-end gap-1">
                  {user?.username || "User"}
                  <SterlingLogo size={12} />
                </p>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{user?.businessName || "Pro Plan"}</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                {user?.username?.[0]?.toUpperCase() || "A"}
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
        
        <SterlingDock />
      </main>
    </div>
  );
}
