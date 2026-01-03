import { useState } from "react";
import { useLocation } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { motion, AnimatePresence } from "framer-motion";
import { Rocket, Target, MessageSquare, Share2, Globe, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";
import adeloLogo from "@assets/Adelo.ai_(2)_(1)_1767478867242.png";

const steps = [
  { id: 1, title: "Foundation", icon: Globe, desc: "Tell us about your brand." },
  { id: 2, title: "Mission", icon: Target, desc: "What are your marketing goals?" },
  { id: 3, title: "Identity", icon: MessageSquare, desc: "Define your brand's unique tone." },
  { id: 4, title: "Presence", icon: Share2, desc: "Where should Sterling focus?" },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    businessName: "",
    website: "",
    goal: "awareness",
    tone: "professional",
    platforms: ["instagram"]
  });

  const next = () => currentStep < 4 ? setCurrentStep(currentStep + 1) : setLocation("/app");
  const prev = () => currentStep > 1 && setCurrentStep(currentStep - 1);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 selection:bg-primary/10">
      <div className="max-w-xl w-full space-y-8">
        <div className="text-center space-y-4">
          <img src={adeloLogo} alt="Adelo Logo" className="h-12 mx-auto mb-8" />
          
          <div className="flex justify-between items-center mb-12 relative px-4">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -z-10 -translate-y-1/2" />
            {steps.map((step) => (
              <div key={step.id} className="relative flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ${
                  currentStep >= step.id ? "bg-primary text-white shadow-lg shadow-primary/20" : "bg-white border-2 border-muted text-muted-foreground"
                }`}>
                  <step.icon size={18} />
                </div>
                <span className={`text-[9px] font-bold uppercase tracking-widest ${
                  currentStep >= step.id ? "text-primary" : "text-muted-foreground"
                }`}>
                  {step.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <Card className="border-border shadow-2xl rounded-[2.5rem] overflow-hidden">
          <CardContent className="p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-8"
              >
                {currentStep === 1 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-3xl font-display font-bold">Your Brand Foundation</h2>
                      <p className="text-muted-foreground font-medium">Sterling needs to understand who you are.</p>
                    </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Business Name</label>
                        <Input className="h-12 rounded-xl" placeholder="e.g. Bloom Digital" value={formData.businessName} onChange={e => setFormData({...formData, businessName: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">Website URL</label>
                        <Input className="h-12 rounded-xl" placeholder="https://bloom.digital" value={formData.website} onChange={e => setFormData({...formData, website: e.target.value})} />
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-3xl font-display font-bold">What's your primary goal?</h2>
                      <p className="text-muted-foreground font-medium">Sterling will optimize all strategy for this objective.</p>
                    </div>
                    <div className="grid grid-cols-1 gap-3">
                      {[
                        { id: "awareness", title: "Brand Awareness", desc: "Maximize reach and impressions." },
                        { id: "leads", title: "Lead Generation", desc: "Drive email signups and inquiries." },
                        { id: "sales", title: "Sales & Conversion", desc: "Focus on bottom-of-funnel ROI." }
                      ].map(g => (
                        <div 
                          key={g.id}
                          onClick={() => setFormData({...formData, goal: g.id})}
                          className={`p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                            formData.goal === g.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/20"
                          }`}
                        >
                          <p className="font-bold text-sm mb-1">{g.title}</p>
                          <p className="text-xs text-muted-foreground font-medium">{g.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <h2 className="text-3xl font-display font-bold">Define your brand tone</h2>
                      <p className="text-muted-foreground font-medium">How should Sterling speak to your audience?</p>
                    </div>
                    <Select value={formData.tone} onValueChange={v => setFormData({...formData, tone: v})}>
                      <SelectTrigger className="h-14 rounded-2xl">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="professional">Professional & Authoritative</SelectItem>
                        <SelectItem value="witty">Bold & Witty</SelectItem>
                        <SelectItem value="friendly">Warm & Friendly</SelectItem>
                        <SelectItem value="minimal">Minimal & Clean</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-6 text-center">
                    <div className="p-6 bg-primary/5 rounded-[2.5rem] w-fit mx-auto mb-6 text-primary">
                      <Sparkles size={48} />
                    </div>
                    <h2 className="text-3xl font-display font-bold">Ready for Sterling</h2>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      Sterling has processed your profile. We're ready to start building your marketing command center.
                    </p>
                    <div className="bg-muted/30 p-4 rounded-2xl border border-border text-left">
                      <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">Strategy Summary</p>
                      <div className="space-y-1">
                        <p className="text-xs font-bold text-foreground">Targeting: {formData.goal === 'awareness' ? 'Broad Awareness' : 'High Intent'}</p>
                        <p className="text-xs font-medium text-muted-foreground">Voice: {formData.tone.charAt(0).toUpperCase() + formData.tone.slice(1)}</p>
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="flex items-center gap-4 mt-12 pt-8 border-t border-border">
              {currentStep > 1 && (
                <Button variant="ghost" onClick={prev} className="font-bold text-xs uppercase tracking-widest gap-2">
                  <ArrowLeft size={14} /> Back
                </Button>
              )}
              <Button onClick={next} className="flex-1 bg-primary hover:bg-primary/90 text-white h-14 rounded-2xl font-bold uppercase text-xs tracking-[0.2em] shadow-xl shadow-primary/20 transition-all gap-2 ml-auto">
                {currentStep === 4 ? "Launch Adelo" : "Continue"} <ArrowRight size={16} />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
