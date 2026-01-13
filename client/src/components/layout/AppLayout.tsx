import { ReactNode, useState } from "react";
import { Sidebar } from "./Sidebar";
import { Bell, Search, User, ChevronLeft, MessageSquare, Sparkles, Settings, CreditCard, LogOut } from "lucide-react";
import { SterlingDock } from "../sterling/SterlingDock";
import { useAuth } from "@/hooks/use-auth";
import { SterlingLogo, SterlingText } from "../sterling/SterlingBrand";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { OnboardingModal, OnboardingReminder } from "../onboarding/OnboardingModal";
import logoImg from "@assets/Adelo.ai_(2)_(1)_1767478867242.png";
import { useLocation } from "wouter";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const { user, logout } = useAuth();
  const [fabOpen, setFabOpen] = useState(false);
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <Sidebar />
      
      <main className="flex-1 ml-64 min-h-screen flex flex-col relative">
        <OnboardingReminder />
        <header className="h-16 px-8 border-b border-border flex items-center justify-between bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 shadow-sm">
          <div className="flex items-center gap-4 text-muted-foreground">
            {/* Search bar removed */}
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-muted-foreground hover:text-primary transition-colors">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-primary rounded-full border-2 border-white" />
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-3 hover:opacity-80 transition-opacity focus:outline-none">
                    <div className="text-right hidden sm:block">
                      <div className="text-sm font-semibold text-foreground flex items-center justify-end gap-1">
                        {user?.username || "User"}
                        <Sparkles size={12} className="text-primary" />
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-white font-bold shadow-md">
                      {user?.username?.[0]?.toUpperCase() || "A"}
                    </div>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl">
                  <DropdownMenuLabel>My Account</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="cursor-pointer gap-2" onClick={() => setLocation("/app/settings?tab=profile")}>
                    <User size={16} />
                    <span>Your profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer gap-2" onClick={() => setLocation("/app/settings?tab=general")}>
                    <Settings size={16} />
                    <span>Settings</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="cursor-pointer gap-2" onClick={() => setLocation("/app/settings?tab=billing")}>
                    <CreditCard size={16} />
                    <span>Billing</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="cursor-pointer gap-2 text-destructive focus:text-destructive"
                    onClick={() => logout()}
                  >
                    <LogOut size={16} />
                    <span>Sign out</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </header>

        <div className="flex-1 p-8 overflow-y-auto bg-slate-50 dark:bg-black">
          {children}
        </div>
        
        {/* Sterling Floating Action Button */}
        <div className="fixed bottom-8 right-8 z-50">
          <AnimatePresence>
            {fabOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="absolute bottom-20 right-0 w-80 bg-white dark:bg-card border border-border rounded-3xl shadow-2xl overflow-hidden"
              >
                <div className="p-4 bg-primary text-white flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <SterlingLogo size={20} />
                    <span className="font-bold">Consult Sterling</span>
                  </div>
                  <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-8 w-8" onClick={() => setFabOpen(false)}>
                    <ChevronLeft size={18} />
                  </Button>
                </div>
                <div className="h-96 p-4 overflow-y-auto text-sm space-y-4">
                  <div className="p-3 bg-secondary rounded-2xl border border-border">
                    <p className="font-medium italic">"I've analyzed your current campaign. We should shift budget to your highest performing ad set."</p>
                  </div>
                </div>
                <div className="p-4 border-t border-border">
                  <div className="relative">
                    <input 
                      placeholder="Ask Sterling..." 
                      className="w-full bg-secondary border border-border rounded-xl px-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
          <Button 
            onClick={() => setFabOpen(!fabOpen)}
            className="w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-white shadow-2xl shadow-primary/40 flex items-center justify-center p-0 hover:scale-110 transition-transform active:scale-95"
          >
            <SterlingLogo size={32} />
          </Button>
        </div>
        <OnboardingModal />
      </main>
    </div>
  );
}
