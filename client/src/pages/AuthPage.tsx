import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Loader2 } from "lucide-react";
import logoImg from "@assets/Adelo.ai_1767125334952.png";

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
      {/* Background Ambience */}
      <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-500/5 rounded-full blur-[100px]" />

      <div className="w-full max-w-md bg-white border border-border rounded-[2.5rem] p-10 shadow-2xl relative z-10">
        <div className="text-center mb-10">
          <img src={logoImg} alt="Adelo" className="h-10 w-auto mx-auto mb-8" />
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
    </div>
  );
}
