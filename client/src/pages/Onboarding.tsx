import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { 
  ArrowRight, ArrowLeft, Globe, Building2, Palette, Check, 
  Upload, Search, Podcast, Users, MessageCircle,
  Instagram, Linkedin, Video, Calendar, BarChart3, Zap,
  CheckCircle2, ChevronRight, Image, HelpCircle
} from "lucide-react";
import { SiTiktok, SiLinkedin, SiInstagram } from "react-icons/si";
import { SterlingLogo } from "@/components/sterling/SterlingBrand";
import { useAuth } from "@/hooks/use-auth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import adeloLogo from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

const STORAGE_KEY = "adelo_onboarding_state";

const TOTAL_STEPS = 9;

const businessCategories = [
  { id: "agency", label: "Agency", icon: Building2 },
  { id: "consulting", label: "Consulting", icon: Users },
  { id: "creator", label: "Creator", icon: Video },
  { id: "ecommerce", label: "E-commerce", icon: BarChart3 },
  { id: "finance", label: "Finance", icon: Zap },
  { id: "local", label: "Local Service", icon: Globe },
  { id: "education", label: "Education", icon: MessageCircle },
  { id: "software", label: "Software", icon: Zap },
  { id: "other", label: "Other", icon: HelpCircle },
];

const discoverySources = [
  { id: "google", label: "Google" },
  { id: "linkedin", label: "LinkedIn" },
  { id: "instagram", label: "Instagram" },
  { id: "tiktok", label: "TikTok" },
  { id: "friend", label: "Friend" },
  { id: "blog", label: "Blog" },
  { id: "podcast", label: "Podcast" },
  { id: "other", label: "Other" },
];

const focusAreas = [
  {
    group: "Social Media",
    items: [
      { id: "instagram", label: "Instagram", icon: SiInstagram },
      { id: "linkedin", label: "LinkedIn", icon: SiLinkedin },
      { id: "tiktok", label: "TikTok", icon: SiTiktok },
    ]
  },
  {
    group: "Content",
    items: [
      { id: "reels", label: "Reels", icon: Video },
      { id: "tiktok-video", label: "TikTok Videos", icon: SiTiktok },
      { id: "image-content", label: "Image Content", icon: Image },
    ]
  },
  {
    group: "Strategy",
    items: [
      { id: "calendar", label: "Content Calendar", icon: Calendar },
      { id: "analytics", label: "Analytics", icon: BarChart3 },
    ]
  }
];

const toneChips = [
  { id: "confident", label: "Confident" },
  { id: "friendly", label: "Friendly" },
  { id: "direct", label: "Direct" },
  { id: "playful", label: "Playful" },
  { id: "professional", label: "Professional" },
  { id: "bold", label: "Bold" },
];

const strategySteps = [
  { text: "Analyzing your brand", duration: 2000 },
  { text: "Mapping competitors", duration: 2500 },
  { text: "Generating content pillars", duration: 3000 },
  { text: "Finalizing strategy", duration: 2000 },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  
  const getSavedStep = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.currentStep || 1;
      } catch {
        return 1;
      }
    }
    return 1;
  };

  const [currentStep, setCurrentStep] = useState(getSavedStep);
  const [hasWebsite, setHasWebsite] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const getInitialFormData = () => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...parsed.formData,
          currentStep: parsed.currentStep || 1,
        };
      } catch {
        return null;
      }
    }
    return null;
  };

  const savedState = getInitialFormData();

  const [formData, setFormData] = useState({
    websiteUrl: savedState?.websiteUrl || "",
    businessDescription: savedState?.businessDescription || "",
    language: savedState?.language || "en",
    category: savedState?.category || "",
    categoryOther: savedState?.categoryOther || "",
    discoverySource: savedState?.discoverySource || "",
    discoveryOther: savedState?.discoveryOther || "",
    focusAreas: savedState?.focusAreas || ["instagram", "linkedin", "calendar"] as string[],
    brandName: savedState?.brandName || "",
    positioning: savedState?.positioning || "",
    audience: savedState?.audience || "",
    tone: savedState?.tone || "",
    contentPillars: savedState?.contentPillars || [] as string[],
    logoUrl: savedState?.logoUrl || "",
    colors: savedState?.colors || ["#6366F1", "#8B5CF6", "#EC4899", "#F59E0B", "#10B981"],
    headingFont: savedState?.headingFont || "Outfit",
    bodyFont: savedState?.bodyFont || "DM Sans",
    brandVoice: savedState?.brandVoice || "",
    toneChips: savedState?.toneChips || ["confident", "friendly"] as string[],
  });

  const [strategyProgress, setStrategyProgress] = useState(0);
  const [strategyText, setStrategyText] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    if (currentStep !== 6) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ formData, currentStep }));
    }
  }, [formData, currentStep]);

  useEffect(() => {
    if (currentStep === 6 && !isGenerating) {
      runStrategyGeneration();
    }
  }, [currentStep]);

  const runStrategyGeneration = async () => {
    setIsGenerating(true);
    let progress = 0;
    
    for (const step of strategySteps) {
      setStrategyText(step.text);
      await new Promise(resolve => setTimeout(resolve, step.duration));
      progress += 25;
      setStrategyProgress(progress);
    }
    
    setFormData(prev => ({
      ...prev,
      brandName: prev.websiteUrl ? extractDomain(prev.websiteUrl) : "Your Brand",
      positioning: "Premium AI-powered marketing solution for growth-focused businesses",
      audience: "Small to medium business owners seeking efficient marketing automation",
      tone: "Professional yet approachable, confident and data-driven",
      contentPillars: ["Industry Insights", "Success Stories", "How-To Guides", "Behind the Scenes"],
    }));
    
    setTimeout(() => setCurrentStep(7), 500);
    setIsGenerating(false);
  };

  const extractDomain = (url: string) => {
    try {
      const hostname = new URL(url.startsWith('http') ? url : `https://${url}`).hostname;
      return hostname.replace('www.', '').split('.')[0];
    } catch {
      return "Your Brand";
    }
  };

  const validateUrl = (url: string) => {
    if (!url) return true;
    const pattern = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return pattern.test(url);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return true;
      case 2: return hasWebsite ? (formData.websiteUrl && validateUrl(formData.websiteUrl)) : formData.businessDescription.length > 10;
      case 3: return !!formData.category && (formData.category !== 'other' || formData.categoryOther.length > 2);
      case 4: return !!formData.discoverySource && (formData.discoverySource !== 'other' || formData.discoveryOther.length > 0);
      case 5: return formData.focusAreas.length > 0;
      case 6: return false;
      case 7: return true;
      case 8: return true;
      case 9: return true;
      default: return true;
    }
  };

  const completeOnboarding = async () => {
    try {
      await apiRequest("/api/onboarding/complete", {
        method: "POST",
        body: JSON.stringify({
          websiteUrl: formData.websiteUrl,
          businessDescription: formData.businessDescription,
          category: formData.category,
          categoryOther: formData.categoryOther,
          discoverySource: formData.discoverySource === 'other' ? formData.discoveryOther : formData.discoverySource,
          focusAreas: formData.focusAreas,
          brandProfile: {
            positioning: formData.positioning,
            audience: formData.audience,
            tone: formData.tone,
            contentPillars: formData.contentPillars,
          },
          brandKit: {
            colors: formData.colors,
            headingFont: formData.headingFont,
            bodyFont: formData.bodyFont,
            brandVoice: formData.brandVoice,
            toneChips: formData.toneChips,
          },
        }),
      });
      localStorage.removeItem(STORAGE_KEY);
      queryClient.invalidateQueries({ queryKey: ["/api/user"] });
      setLocation("/app");
    } catch (error) {
      console.error("Failed to complete onboarding:", error);
    }
  };

  const next = () => {
    if (currentStep < TOTAL_STEPS && canProceed()) {
      setCurrentStep(currentStep + 1);
    } else if (currentStep === TOTAL_STEPS) {
      completeOnboarding();
    }
  };

  const prev = () => {
    if (currentStep > 1 && currentStep !== 6) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleFocusArea = (id: string) => {
    setFormData(prev => ({
      ...prev,
      focusAreas: prev.focusAreas.includes(id)
        ? prev.focusAreas.filter((a: string) => a !== id)
        : [...prev.focusAreas, id]
    }));
  };

  const toggleToneChip = (id: string) => {
    setFormData(prev => ({
      ...prev,
      toneChips: prev.toneChips.includes(id)
        ? prev.toneChips.filter((t: string) => t !== id)
        : [...prev.toneChips, id]
    }));
  };

  const updateColor = (index: number, color: string) => {
    setFormData(prev => {
      const newColors = [...prev.colors];
      newColors[index] = color;
      return { ...prev, colors: newColors };
    });
  };

  const progressPercentage = ((currentStep - 1) / (TOTAL_STEPS - 1)) * 100;

  return (
    <div className="min-h-screen bg-[#060714] text-white flex flex-col selection:bg-primary/30">
      {currentStep !== 1 && currentStep !== 6 && currentStep !== 9 && (
        <header className="fixed top-0 left-0 right-0 z-50 bg-[#060714]/90 backdrop-blur-xl border-b border-white/5">
          <div className="max-w-4xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <img src={adeloLogo} alt="Adelo" className="h-10 w-auto" />
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                Step {currentStep} of {TOTAL_STEPS}
              </span>
            </div>
            <div className="h-1 bg-white/10 rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </header>
      )}

      <main className={`flex-1 flex items-center justify-center px-6 ${currentStep !== 1 && currentStep !== 6 && currentStep !== 9 ? 'pt-32 pb-32' : ''}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl"
          >
            {currentStep === 1 && (
              <div className="text-center space-y-12">
                <img src={adeloLogo} alt="Adelo" className="h-20 w-auto mx-auto" />
                <div className="space-y-6">
                  <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight">
                    Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Adelo</span>
                  </h1>
                  <p className="text-xl text-slate-400 font-medium max-w-lg mx-auto leading-relaxed">
                    Let's set up your brand so Sterling can start creating marketing magic for you.
                  </p>
                </div>
                <div className="flex flex-col items-center gap-4 pt-8">
                  <button
                    onClick={() => { setHasWebsite(true); next(); }}
                    className="px-12 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center gap-3"
                    data-testid="button-get-started"
                  >
                    Get Started <ArrowRight size={20} />
                  </button>
                  <button
                    onClick={() => { setHasWebsite(false); next(); }}
                    className="text-slate-500 hover:text-slate-300 font-medium text-sm transition-colors"
                    data-testid="button-continue-without-website"
                  >
                    Continue without a website
                  </button>
                </div>
              </div>
            )}

            {currentStep === 2 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">Tell us about your business</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    {hasWebsite 
                      ? "We'll analyze your website to understand your brand better." 
                      : "Describe what your business does so Sterling can help you."}
                  </p>
                </div>

                {hasWebsite ? (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Website URL</label>
                      <div className="relative">
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
                        <input
                          type="url"
                          value={formData.websiteUrl}
                          onChange={e => setFormData({ ...formData, websiteUrl: e.target.value })}
                          placeholder="https://yourwebsite.com"
                          className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium"
                          data-testid="input-website-url"
                        />
                      </div>
                      {formData.websiteUrl && !validateUrl(formData.websiteUrl) && (
                        <p className="text-red-400 text-sm font-medium">Please enter a valid URL</p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Language (Optional)</label>
                      <select
                        value={formData.language}
                        onChange={e => setFormData({ ...formData, language: e.target.value })}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white focus:outline-none focus:border-primary transition-all font-medium appearance-none cursor-pointer"
                        data-testid="select-language"
                      >
                        <option value="en">English</option>
                        <option value="es">Spanish</option>
                        <option value="fr">French</option>
                        <option value="de">German</option>
                        <option value="pt">Portuguese</option>
                      </select>
                    </div>

                    <button
                      onClick={() => setHasWebsite(false)}
                      className="text-slate-500 hover:text-slate-300 font-medium text-sm transition-colors"
                      data-testid="button-no-website"
                    >
                      I don't have a website yet
                    </button>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Describe Your Business</label>
                      <textarea
                        value={formData.businessDescription}
                        onChange={e => setFormData({ ...formData, businessDescription: e.target.value })}
                        placeholder="What does your business do? Who are your customers? What makes you unique?"
                        rows={5}
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all font-medium resize-none"
                        data-testid="textarea-business-description"
                      />
                    </div>

                    <button
                      onClick={() => setHasWebsite(true)}
                      className="text-slate-500 hover:text-slate-300 font-medium text-sm transition-colors"
                      data-testid="button-has-website"
                    >
                      I have a website
                    </button>
                  </div>
                )}
              </div>
            )}

            {currentStep === 3 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">What type of business are you?</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    This helps Sterling tailor strategies for your industry.
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  {businessCategories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setFormData({ ...formData, category: cat.id })}
                      className={`p-6 rounded-2xl border-2 transition-all flex flex-col items-center gap-3 text-center hover:scale-[1.02] ${
                        formData.category === cat.id
                          ? "border-primary bg-primary/10 text-white"
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                      }`}
                      data-testid={`button-category-${cat.id}`}
                    >
                      <cat.icon size={28} className={formData.category === cat.id ? "text-primary" : ""} />
                      <span className="font-bold text-sm">{cat.label}</span>
                    </button>
                  ))}
                </div>

                {formData.category === "other" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-3"
                  >
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">What type of business?</label>
                    <input
                      type="text"
                      value={formData.categoryOther}
                      onChange={e => setFormData({ ...formData, categoryOther: e.target.value })}
                      placeholder="Enter your business type"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary transition-all font-medium"
                      data-testid="input-category-other"
                    />
                  </motion.div>
                )}
              </div>
            )}

            {currentStep === 4 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">How did you hear about us?</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    We'd love to know what brought you here.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  {discoverySources.map(source => (
                    <button
                      key={source.id}
                      onClick={() => setFormData({ ...formData, discoverySource: source.id })}
                      className={`px-6 py-3 rounded-full border-2 transition-all font-bold text-sm hover:scale-[1.02] ${
                        formData.discoverySource === source.id
                          ? "border-primary bg-primary/10 text-white"
                          : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                      }`}
                      data-testid={`button-discovery-${source.id}`}
                    >
                      {source.label}
                    </button>
                  ))}
                </div>

                {formData.discoverySource === "other" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="space-y-3"
                  >
                    <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Please specify</label>
                    <input
                      type="text"
                      value={formData.discoveryOther}
                      onChange={e => setFormData({ ...formData, discoveryOther: e.target.value })}
                      placeholder="Where did you hear about us?"
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary transition-all font-medium"
                      data-testid="input-discovery-other"
                    />
                  </motion.div>
                )}
              </div>
            )}

            {currentStep === 5 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">What would you like to focus on?</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    Select the areas where Sterling can help you most.
                  </p>
                </div>

                <div className="space-y-8">
                  {focusAreas.map(group => (
                    <div key={group.group} className="space-y-4">
                      <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{group.group}</h3>
                      <div className="flex flex-wrap gap-3">
                        {group.items.map(item => (
                          <button
                            key={item.id}
                            onClick={() => toggleFocusArea(item.id)}
                            className={`px-5 py-3 rounded-2xl border-2 transition-all font-bold text-sm flex items-center gap-2 hover:scale-[1.02] ${
                              formData.focusAreas.includes(item.id)
                                ? "border-primary bg-primary/10 text-white"
                                : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                            }`}
                            data-testid={`button-focus-${item.id}`}
                          >
                            <item.icon size={18} className={formData.focusAreas.includes(item.id) ? "text-primary" : ""} />
                            {item.label}
                            {formData.focusAreas.includes(item.id) && <Check size={16} className="text-primary" />}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                <p className="text-slate-600 text-sm font-medium">
                  You can always change these later in settings.
                </p>
              </div>
            )}

            {currentStep === 6 && (
              <div className="text-center space-y-12 py-20">
                <div className="relative w-32 h-32 mx-auto">
                  <motion.div
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-primary to-purple-500"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-2 rounded-full bg-[#060714] flex items-center justify-center">
                    <SterlingLogo size={48} />
                  </div>
                </div>

                <div className="space-y-6">
                  <h2 className="text-4xl font-display font-bold">Sterling is working...</h2>
                  <motion.p
                    key={strategyText}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xl text-slate-400 font-medium"
                  >
                    {strategyText}
                  </motion.p>
                </div>

                <div className="max-w-md mx-auto space-y-3">
                  <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-primary to-purple-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={{ width: `${strategyProgress}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                  <p className="text-slate-600 text-sm font-bold">{strategyProgress}% complete</p>
                </div>
              </div>
            )}

            {currentStep === 7 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">Your Brand Profile</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    Here's what Sterling learned about your brand.
                  </p>
                </div>

                <div className="p-8 rounded-3xl bg-white/5 border border-white/10 space-y-6">
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Brand Name</h3>
                    <p className="text-xl font-bold capitalize">{formData.brandName}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Positioning</h3>
                    <p className="text-slate-300 font-medium">{formData.positioning}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Target Audience</h3>
                    <p className="text-slate-300 font-medium">{formData.audience}</p>
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tone</h3>
                    <p className="text-slate-300 font-medium">{formData.tone}</p>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Content Pillars</h3>
                    <div className="flex flex-wrap gap-2">
                      {formData.contentPillars.map((pillar: string, i: number) => (
                        <span key={i} className="px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-sm">
                          {pillar}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={next}
                    className="flex-1 px-8 py-4 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-2"
                    data-testid="button-looks-good"
                  >
                    Looks Good <Check size={18} />
                  </button>
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="px-8 py-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 font-bold transition-all"
                    data-testid="button-edit-profile"
                  >
                    Edit
                  </button>
                </div>
              </div>
            )}

            {currentStep === 8 && (
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-4xl font-display font-bold">Build Your Brand Kit</h2>
                  <p className="text-slate-400 font-medium text-lg">
                    Customize your brand's visual identity.
                  </p>
                </div>

                <div className="space-y-8">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Logo</h3>
                    <div className="flex items-center gap-4">
                      <label 
                        className="w-20 h-20 rounded-2xl bg-white/10 border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
                        data-testid="button-upload-logo"
                      >
                        <Upload size={24} className="text-slate-500" />
                        <input type="file" accept="image/*" className="hidden" />
                      </label>
                      <p className="text-slate-500 text-sm font-medium">Click to upload your logo (optional)</p>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Color Palette</h3>
                    <div className="flex gap-4">
                      {formData.colors.map((color: string, i: number) => (
                        <div key={i} className="relative group">
                          <input
                            type="color"
                            value={color}
                            onChange={e => updateColor(i, e.target.value)}
                            className="w-14 h-14 rounded-xl cursor-pointer border-2 border-white/10 overflow-hidden"
                            style={{ backgroundColor: color }}
                            data-testid={`input-color-${i}`}
                          />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Typography</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs text-slate-500 font-medium">Heading Font</label>
                        <select
                          value={formData.headingFont}
                          onChange={e => setFormData({ ...formData, headingFont: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-medium appearance-none cursor-pointer"
                          data-testid="select-heading-font"
                        >
                          <option value="Outfit">Outfit</option>
                          <option value="Inter">Inter</option>
                          <option value="Poppins">Poppins</option>
                          <option value="Montserrat">Montserrat</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs text-slate-500 font-medium">Body Font</label>
                        <select
                          value={formData.bodyFont}
                          onChange={e => setFormData({ ...formData, bodyFont: e.target.value })}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-medium appearance-none cursor-pointer"
                          data-testid="select-body-font"
                        >
                          <option value="DM Sans">DM Sans</option>
                          <option value="Inter">Inter</option>
                          <option value="Open Sans">Open Sans</option>
                          <option value="Roboto">Roboto</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Brand Media Gallery</h3>
                    <p className="text-slate-500 text-sm font-medium">Upload images that represent your brand (optional)</p>
                    <div className="flex gap-3 flex-wrap">
                      {[0, 1, 2, 3].map(i => (
                        <label
                          key={i}
                          className="w-24 h-24 rounded-xl bg-white/5 border-2 border-dashed border-white/20 flex items-center justify-center cursor-pointer hover:border-primary/50 transition-colors"
                          data-testid={`button-upload-media-${i}`}
                        >
                          <Upload size={20} className="text-slate-600" />
                          <input type="file" accept="image/*" className="hidden" />
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Brand Voice</h3>
                    <textarea
                      value={formData.brandVoice}
                      onChange={e => setFormData({ ...formData, brandVoice: e.target.value })}
                      placeholder="Describe how your brand communicates (e.g., We speak to our audience like trusted advisors, using clear language and actionable insights...)"
                      rows={3}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:border-primary transition-all font-medium resize-none"
                      data-testid="textarea-brand-voice"
                    />
                    <div className="flex flex-wrap gap-2 pt-2">
                      {toneChips.map(chip => (
                        <button
                          key={chip.id}
                          onClick={() => toggleToneChip(chip.id)}
                          className={`px-4 py-2 rounded-full border transition-all font-bold text-xs ${
                            formData.toneChips.includes(chip.id)
                              ? "border-primary bg-primary/10 text-primary"
                              : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20"
                          }`}
                          data-testid={`button-tone-${chip.id}`}
                        >
                          {chip.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {currentStep === 9 && (
              <div className="text-center space-y-12 py-12">
                <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center shadow-2xl shadow-primary/30">
                  <CheckCircle2 size={48} className="text-white" />
                </div>

                <div className="space-y-4">
                  <h1 className="text-5xl md:text-6xl font-display font-bold">You're ready!</h1>
                  <p className="text-xl text-slate-400 font-medium max-w-lg mx-auto">
                    Your brand is set up and Sterling is ready to help you grow.
                  </p>
                </div>

                <div className="max-w-md mx-auto p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4 text-left">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Next Steps</h3>
                  <div className="space-y-3">
                    {[
                      { icon: Zap, text: "Generate your first content" },
                      { icon: Calendar, text: "Plan your content calendar" },
                      { icon: MessageCircle, text: "Talk to Sterling" },
                    ].map((step, i: number) => (
                      <div key={i} className="flex items-center gap-3 text-slate-300 font-medium">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <step.icon size={16} className="text-primary" />
                        </div>
                        {step.text}
                      </div>
                    ))}
                  </div>
                </div>

                  <button
                    onClick={completeOnboarding}
                    className="px-12 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center gap-3 mx-auto"
                    data-testid="button-finish-onboarding"
                  >
                    Go to Dashboard <ChevronRight size={22} />
                  </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {currentStep !== 1 && currentStep !== 6 && currentStep !== 9 && (
        <footer className="fixed bottom-0 left-0 right-0 bg-[#060714]/90 backdrop-blur-xl border-t border-white/5">
          <div className="max-w-2xl mx-auto px-6 py-6 flex items-center justify-between gap-4">
            <button
              onClick={prev}
              className="px-6 py-3 rounded-xl text-slate-400 hover:text-white font-bold text-sm flex items-center gap-2 transition-colors"
              data-testid="button-back"
            >
              <ArrowLeft size={16} /> Back
            </button>

            {currentStep === 5 && (
              <button
                onClick={next}
                className="text-slate-500 hover:text-slate-300 font-medium text-sm transition-colors"
                data-testid="button-skip"
              >
                Skip for now
              </button>
            )}

            <button
              onClick={next}
              disabled={!canProceed()}
              className={`px-8 py-4 rounded-2xl font-bold text-sm flex items-center gap-2 transition-all ${
                canProceed()
                  ? "bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"
                  : "bg-white/5 text-slate-600 cursor-not-allowed"
              }`}
              data-testid="button-continue"
            >
              Continue <ArrowRight size={16} />
            </button>
          </div>
        </footer>
      )}
    </div>
  );
}
