import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { SterlingLogo, SterlingText } from "../sterling/SterlingBrand";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, Layout, Target, Heart, Zap, X } from "lucide-react";

export function OnboardingModal() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    industry: user?.industry || "",
    website: "",
    primaryGoal: "",
    platforms: [] as string[],
    brandVoice: ""
  });

  useEffect(() => {
    if (user && !user.onboardingCompleted) {
      const skipped = localStorage.getItem("adelo_onboarding_skipped");
      if (!skipped) {
        setOpen(true);
      }
    }
  }, [user]);

  const handleSkip = () => {
    localStorage.setItem("adelo_onboarding_skipped", "true");
    setOpen(false);
  };

  const handleComplete = async () => {
    try {
      // Optimistic update
      queryClient.setQueryData(["/api/user"], (old: any) => ({
        ...old,
        industry: data.industry,
        goals: [data.primaryGoal],
        platforms: data.platforms,
        brandTone: [data.brandVoice],
        onboardingCompleted: true
      }));

      await apiRequest("PATCH", "/api/user", {
        industry: data.industry,
        goals: [data.primaryGoal],
        platforms: data.platforms,
        brandTone: [data.brandVoice],
        onboardingCompleted: true
      });
      
      await queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      setOpen(false);
      localStorage.setItem("adelo_onboarding_skipped", "true");
    } catch (error) {
      console.error("Failed to update onboarding data", error);
      // Rollback on error
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
    }
  };

  const goals = [
    { id: "leads", label: "Generate Leads", icon: Target },
    { id: "sales", label: "Drive Sales", icon: Zap },
    { id: "awareness", label: "Brand Awareness", icon: Heart },
  ];

  const platforms = [
    { id: "instagram", label: "Instagram" },
    { id: "linkedin", label: "LinkedIn" },
    { id: "tiktok", label: "TikTok" },
    { id: "twitter", label: "X / Twitter" },
  ];

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[550px] p-0 overflow-hidden border-none bg-slate-50 dark:bg-slate-950 rounded-[2rem]">
        <div className="relative">
          <div className="absolute top-0 left-0 w-full h-1 bg-slate-200 dark:bg-slate-800">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: "0%" }}
              animate={{ width: `${(step / 4) * 100}%` }}
            />
          </div>

          <div className="p-8 pt-12">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-widest">
                      <Sparkles size={12} /> Sterling Onboarding
                    </div>
                    <h2 className="text-3xl font-display font-bold">Let's set up your marketing brain</h2>
                    <p className="text-muted-foreground font-medium">This helps Sterling understand your business and create better campaigns.</p>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">What is your industry?</Label>
                      <Input 
                        placeholder="e.g. Real Estate, SaaS, Fitness" 
                        value={data.industry}
                        onChange={(e) => setData({ ...data, industry: e.target.value })}
                        className="rounded-xl h-12 border-slate-200 dark:border-slate-800"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Business Website (Optional)</Label>
                      <Input 
                        placeholder="https://yourbrand.com" 
                        value={data.website}
                        onChange={(e) => setData({ ...data, website: e.target.value })}
                        className="rounded-xl h-12 border-slate-200 dark:border-slate-800"
                      />
                    </div>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-display font-bold">What's your primary goal?</h2>
                    <p className="text-muted-foreground font-medium">Sterling will prioritize insights based on this objective.</p>
                  </div>

                  <div className="grid grid-cols-1 gap-3 pt-4">
                    {goals.map((goal) => (
                      <button
                        key={goal.id}
                        onClick={() => setData({ ...data, primaryGoal: goal.id })}
                        className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all text-left ${
                          data.primaryGoal === goal.id 
                            ? "border-primary bg-primary/5 shadow-md" 
                            : "border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900 hover:border-primary/20"
                        }`}
                      >
                        <div className={`p-3 rounded-xl ${data.primaryGoal === goal.id ? "bg-primary text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500"}`}>
                          <goal.icon size={20} />
                        </div>
                        <span className="font-bold text-lg">{goal.label}</span>
                        {data.primaryGoal === goal.id && <CheckCircle2 className="ml-auto text-primary" size={20} />}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-display font-bold">Main platforms used?</h2>
                    <p className="text-muted-foreground font-medium">Select where you currently publish or plan to scale.</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-4">
                    {platforms.map((platform) => (
                      <button
                        key={platform.id}
                        onClick={() => {
                          const current = data.platforms;
                          const next = current.includes(platform.id)
                            ? current.filter(id => id !== platform.id)
                            : [...current, platform.id];
                          setData({ ...data, platforms: next });
                        }}
                        className={`flex flex-col gap-3 p-4 rounded-2xl border-2 transition-all text-left ${
                          data.platforms.includes(platform.id)
                            ? "border-primary bg-primary/5 shadow-md" 
                            : "border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900 hover:border-primary/20"
                        }`}
                      >
                        <div className="flex justify-between items-start w-full">
                          <Layout size={20} className={data.platforms.includes(platform.id) ? "text-primary" : "text-slate-400"} />
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${data.platforms.includes(platform.id) ? "bg-primary border-primary" : "border-slate-200 dark:border-slate-800"}`}>
                            {data.platforms.includes(platform.id) && <CheckCircle2 className="text-white" size={12} />}
                          </div>
                        </div>
                        <span className="font-bold">{platform.label}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <div className="space-y-2">
                    <h2 className="text-3xl font-display font-bold">Preferred brand voice?</h2>
                    <p className="text-muted-foreground font-medium">Sterling will adopt this tone when generating your content.</p>
                  </div>

                  <div className="space-y-4 pt-4">
                    <div className="grid grid-cols-2 gap-3">
                      {["Professional", "Casual", "Witty", "Empathetic", "Direct", "Inspirational"].map((tone) => (
                        <button
                          key={tone}
                          onClick={() => setData({ ...data, brandVoice: tone })}
                          className={`p-4 rounded-2xl border-2 transition-all font-bold ${
                            data.brandVoice === tone 
                              ? "border-primary bg-primary/5 text-primary shadow-md" 
                              : "border-slate-100 dark:border-slate-900 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:border-primary/20"
                          }`}
                        >
                          {tone}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <DialogFooter className="p-8 pt-0 flex-row justify-between sm:justify-between items-center bg-transparent border-none">
            <Button variant="ghost" className="text-muted-foreground font-bold hover:bg-transparent p-0" onClick={handleSkip}>
              Skip for now
            </Button>
            <div className="flex gap-3">
              {step > 1 && (
                <Button variant="outline" className="rounded-xl font-bold px-6" onClick={() => setStep(step - 1)}>
                  Back
                </Button>
              )}
              {step < 4 ? (
                <Button 
                  className="bg-slate-900 dark:bg-white dark:text-slate-900 text-white rounded-xl font-bold px-8 shadow-lg h-12 flex items-center gap-2 group"
                  onClick={() => setStep(step + 1)}
                  disabled={step === 1 && !data.industry}
                >
                  Continue <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
              ) : (
                <Button 
                  className="bg-primary hover:bg-primary/90 text-white rounded-xl font-bold px-8 shadow-lg h-12 flex items-center gap-2 shadow-primary/20"
                  onClick={handleComplete}
                  disabled={!data.brandVoice}
                >
                  Finish Setup <CheckCircle2 size={18} />
                </Button>
              )}
            </div>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export function OnboardingReminder() {
  const { user } = useAuth();
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const wasDismissed = localStorage.getItem("adelo_onboarding_banner_dismissed");
    if (wasDismissed) setDismissed(true);
  }, []);

  if (!user || user.onboardingCompleted || dismissed) return null;

  const handleDismiss = () => {
    localStorage.setItem("adelo_onboarding_banner_dismissed", "true");
    setDismissed(true);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-primary text-white py-2 px-8 flex items-center justify-center gap-4 text-xs font-bold uppercase tracking-widest sticky top-0 z-50 shadow-lg"
    >
      <div className="flex items-center gap-2 flex-1 justify-center">
        <SterlingLogo size={14} />
        <span>Complete onboarding to personalize your strategy</span>
        <button 
          className="bg-white/20 hover:bg-white/30 px-3 py-1 rounded-md transition-colors ml-2"
          onClick={() => {
            localStorage.removeItem("adelo_onboarding_skipped");
            window.location.reload();
          }}
          data-testid="button-start-onboarding"
        >
          Start Now
        </button>
      </div>
      <button 
        onClick={handleDismiss}
        className="hover:bg-white/20 p-1 rounded transition-colors"
        data-testid="button-dismiss-banner"
      >
        <X size={16} />
      </button>
    </motion.div>
  );
}
