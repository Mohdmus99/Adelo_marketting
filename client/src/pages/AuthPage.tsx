import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import Footer from "@/components/layout/Footer";
import logoImg from "@assets/Adelo.ai_(2)_(1)_1767478867242.png";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const { login, register, isLoggingIn, isRegistering } = useAuth();
  const [, setLocation] = useLocation();

  // Form State
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    businessName: "",
    industry: "",
  });
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      if (isLogin) {
        await login({ username: formData.username, password: formData.password });
      } else {
        await register(formData);
      }
      setLocation("/app"); // Redirect on success
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    }
  };

  const isLoading = isLoggingIn || isRegistering;

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 relative overflow-hidden selection:bg-primary/30">
      {/* Background Hero Image with Dark Wash */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80" 
          alt="Marketing Background" 
          className="w-full h-full object-cover"
        />
      </div>

      <div className="hidden lg:flex flex-col justify-center max-w-2xl mr-12 relative z-20 text-white space-y-8">
        <div className="backdrop-blur-md bg-black/20 p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50 group-hover:opacity-70 transition-opacity" />
          <h1 className="text-7xl font-display font-bold leading-tight mb-6 relative z-10">
            Make your brand <br />
            <span className="text-[#6366F1] italic brightness-125 drop-shadow-[0_0_15px_rgba(99,102,241,0.5)]">extraordinary.</span>
          </h1>
          <p className="text-xl text-slate-200 leading-relaxed font-medium max-w-lg relative z-10">
            The AI marketing platform with taste, power, and speed — turning strategy into content and insights into growth.
          </p>
          
          <div className="flex items-center gap-12 mt-12 relative z-10 border-t border-white/10 pt-8">
            <div>
              <p className="text-4xl font-bold text-white tracking-tighter">2.3x</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Follower Growth</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white tracking-tighter">87%</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Audience Reach</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-white tracking-tighter">99%</p>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em] mt-1">Lower Costs</p>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md bg-white border border-border rounded-[2.5rem] p-10 shadow-2xl relative z-20">
        <div className="text-center mb-10">
          <img src={logoImg} alt="Adelo" className="h-14 w-auto mx-auto mb-8" />
          <h1 className="text-3xl font-display font-bold text-foreground mb-3 tracking-tight">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h1>
          <p className="text-muted-foreground font-medium text-sm">
            {isLogin ? "Manage your brand with Sterling AI." : "Start your 14-day free trial today."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[10px] font-bold text-muted-foreground mb-2 uppercase tracking-[0.2em]">Username</label>
            <input
              required
              type="text"
              value={formData.username}
              onChange={e => setFormData({ ...formData, username: e.target.value })}
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
              placeholder="johndoe"
            />
          </div>

          {!isLogin && (
            <>
              <div>
                <label className="block text-[10px] font-bold text-muted-foreground mb-2 uppercase tracking-[0.2em]">Business Name</label>
                <input
                  required
                  type="text"
                  value={formData.businessName}
                  onChange={e => setFormData({ ...formData, businessName: e.target.value })}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                  placeholder="Acme Inc."
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted-foreground mb-2 uppercase tracking-[0.2em]">Industry</label>
                <input
                  required
                  type="text"
                  value={formData.industry}
                  onChange={e => setFormData({ ...formData, industry: e.target.value })}
                  className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                  placeholder="e.g. Retail, Tech, Food"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-[10px] font-bold text-muted-foreground mb-2 uppercase tracking-[0.2em]">Password</label>
            <input
              required
              type="password"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              className="w-full bg-secondary/50 border border-border rounded-xl px-4 py-3.5 text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="text-red-600 text-xs font-bold bg-red-50 p-4 rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl shadow-xl shadow-primary/20 hover:scale-[1.02] transition-all flex items-center justify-center gap-2 uppercase text-xs tracking-widest"
          >
            {isLoading && <Loader2 size={18} className="animate-spin" />}
            {isLogin ? "Sign In" : "Get Started"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-sm text-muted-foreground hover:text-primary font-semibold transition-colors"
          >
            {isLogin ? "New to Adelo? Create an account" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 z-30 opacity-0 lg:opacity-100 pointer-events-none lg:pointer-events-auto">
        <Footer />
      </div>
    </div>
  );
}
