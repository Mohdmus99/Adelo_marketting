import { Link } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, BarChart, Users, Sparkles, ChevronRight, ChevronDown } from "lucide-react";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";
import { useAuth } from "@/hooks/use-auth";
import sterlingStarImg from "@/assets/sterling-star.png";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";
import Footer from "@/components/layout/Footer";

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-primary/30 transition-all overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-8 text-left flex items-center justify-between font-bold text-xl md:text-2xl transition-colors hover:text-primary"
      >
        <span>{q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronDown size={24} className="text-slate-500" />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="px-8 pb-8 text-slate-400 text-lg md:text-xl leading-relaxed">
              {a}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function LandingPage() {
  const { user } = useAuth();
  const faqs = [
    {
      q: "Can I change my plan later?",
      a: "Yes, you can upgrade or downgrade your plan at any time from your account settings. Changes are applied immediately."
    },
    {
      q: "What is the 'Annual' discount?",
      a: "By choosing annual billing, you save 20% compared to paying monthly. We bill you once per year for the full amount."
    },
    {
      q: "Does Sterling AI require an API key?",
      a: "No, Sterling AI is fully integrated into Adelo. You don't need to bring your own API key or manage extra subscriptions."
    },
    {
      q: "Is there a free trial available?",
      a: "We offer a 14-day free trial on our Pro plan so you can experience the full power of Sterling before committing."
    },
    {
      q: "Which social platforms do you support?",
      a: "We currently support LinkedIn, Instagram, and TikTok, with more platforms coming soon."
    },
    {
      q: "How secure is my data?",
      a: "We use enterprise-grade encryption and follow security best practices to ensure your brand data and social accounts are protected."
    }
  ];

  const [interactiveResponse, setInteractiveResponse] = useState("");
  const [typing, setTyping] = useState(false);
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <div className="min-h-screen bg-[#0A0C14] text-white selection:bg-primary/30 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0A0C14]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
          <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="flex items-center gap-3 cursor-pointer" data-testid="link-logo-home">
            <img src={logoImg} alt="Adelo" className="h-24 w-auto" />
          </a>
          <div className="hidden md:flex items-center gap-12">
            <Link href="/" className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-primary" data-testid="link-nav-home">Home</Link>
            <a href="#features" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-features">Features</a>
            <Link href="/about" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-about">About</Link>
            <Link href="/pricing" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-pricing">Pricing</Link>
            <div className="flex items-center gap-4">
              {user ? (
                <Link href="/app" className="px-8 py-3 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 transition-all" data-testid="button-dashboard">
                  Dashboard
                </Link>
              ) : (
                <>
                  <Link href="/auth" className="px-8 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-bold text-xs uppercase tracking-widest" data-testid="button-signin">
                    Sign In
                  </Link>
                  <Link href="/auth?tab=register" className="px-8 py-3 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 transition-all" data-testid="button-getstarted">
                    Get Started
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>
      {/* Hero Section */}
      <section className="pt-48 pb-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-primary/20 blur-[120px] rounded-full -z-10 opacity-60" />
        
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-8 tracking-tight pt-12 md:pt-16">
              Marketing Intelligence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">Reimagined.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">AI marketing that knows what to do next. Adelo helps you optimize and convert so you’re not guessing or wasting time.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/auth?tab=register" className="px-10 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center gap-3" data-testid="button-cta-trial">
                Start Your 14-Day Free Trial <ChevronRight size={22} />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Features Grid */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-6">Built for the future of marketing.</h2>
            <p className="text-slate-400 text-lg font-medium">If marketing feels unclear or overwhelming, Adelo gives you clear next steps based on your data and industry trends. Let us handle the heavy lifting while you focus on growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Zap, 
                title: "One-Click Studio", 
                desc: "Turn a single idea into 30+ optimized posts for Instagram, LinkedIn, and TikTok. Sterling handles the creative heavy lifting.",
                color: "bg-blue-500/10 text-blue-400",
                stat: "3x Productivity"
              },
              { 
                icon: Users, 
                title: "Predictive Audience", 
                desc: "Know which content will go viral before you post. Adelo's behavioral mapping predicts engagement with 92% accuracy.",
                color: "bg-purple-500/10 text-purple-400",
                stat: "92% Accuracy"
              },
              { 
                icon: BarChart, 
                title: "Revenue Analytics", 
                desc: "Stop tracking vanity metrics. Sterling connects engagement to revenue, showing you exactly where your ROI comes from.",
                color: "bg-pink-500/10 text-pink-400",
                stat: "40% Higher ROI"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="p-10 rounded-[2.5rem] border border-white/10 bg-white/5 hover:border-primary/20 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                  <feature.icon size={120} />
                </div>
                <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm`}>
                  <feature.icon size={28} />
                </div>
                <div className="text-xs font-bold text-primary uppercase tracking-[0.2em] mb-3">{feature.stat}</div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      {/* Testimonial Section */}
      <section className="py-32 px-6 bg-[transparent]">
        <div className="max-w-5xl mx-auto text-center">
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-10 leading-tight">
            "Adelo has completely transformed our workflow. We've seen a 3x increase in engagement while spending 70% less time on content creation."
          </h3>
          <div className="flex items-center justify-center gap-4">
            <div className="text-left">
              <p className="font-bold text-lg">Sarah Jenkins</p>
              <p className="text-slate-500 font-medium uppercase text-xs tracking-widest">Founder, Luminance Media</p>
            </div>
          </div>
        </div>
      </section>
      {/* Sterling Intelligence Section */}
      <section className="py-32 px-6 bg-slate-950 text-white relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[120px] -z-0" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-[120px] -z-0" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="flex items-center gap-3 mb-8">
                <SterlingLogo size={40} />
                <h2 className="text-4xl md:text-6xl font-display font-bold"><SterlingText /></h2>
              </div>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed font-medium">
                The core engine of your marketing strategy. Sterling doesn't just assist; it anticipates. Experience the first truly proactive marketing intelligence.
              </p>
              
              <div className="space-y-6">
                {[
                  { title: "Predictive Analytics", desc: "Identify trends before they go viral." },
                  { title: "Voice Consistency", desc: "Maintain your brand's unique tone across all channels." },
                  { title: "Automated Strategy", desc: " Sterling generates actionable next steps, not just data." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10">
                    <CheckCircle2 className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <h4 className="font-bold text-white mb-1">{item.title}</h4>
                      <p className="text-sm text-slate-500">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-xl rounded-[3rem] border border-white/10 p-8 shadow-2xl">
              <div className="space-y-4">
                <p className="text-sm text-slate-400 font-medium italic">Try a preset command:</p>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { cmd: "Optimize my LinkedIn engagement", response: "Your LinkedIn reach is currently peaking on Wednesdays. I recommend shifting your 'Thought Leadership' posts to 9:00 AM EST to capture maximum feed velocity." },
                    { cmd: "Generate a viral hook for Instagram", response: "For your current audience profile, a 'Contrarian' hook works best. Try: 'Everything you've been told about [Industry] is 40% wrong. Here is the missing piece...'" },
                    { cmd: "Analyze my audience sentiment", response: "Sentiment is trending 15% more positive this week. Users are specifically responding well to your 'behind-the-scenes' content. Double down on raw, authentic updates." }
                  ].map((item, i) => (
                    <button 
                      key={i}
                      onClick={() => {
                        const targetResponse = item.response;
                        setTyping(true);
                        setInteractiveResponse("");
                        let charIndex = 0;
                        const interval = setInterval(() => {
                          if (charIndex <= targetResponse.length) {
                            setInteractiveResponse(targetResponse.substring(0, charIndex));
                            charIndex++;
                          } else {
                            setTyping(false);
                            clearInterval(interval);
                          }
                        }, 20);
                      }}
                      className="text-left p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-primary/50 transition-all text-sm font-bold group flex justify-between items-center"
                    >
                      {item.cmd}
                      <Sparkles size={14} className="text-primary opacity-0 group-hover:opacity-100 transition-all" />
                    </button>
                  ))}
                </div>
                
                <div className="mt-8 p-6 rounded-2xl bg-primary/5 border border-primary/20 relative overflow-hidden group min-h-[140px]">
                  <AnimatePresence>
                    {typing && (
                      <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest mb-2"
                      >
                        <Sparkles size={14} className="animate-pulse" /> Sterling is typing...
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="text-slate-300 text-sm font-medium leading-relaxed">
                    {interactiveResponse || "Select a command above to see how I can transform your strategy."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-lg mb-8">Choose the plan that fits your growth stage.</p>
            
            <div className="flex items-center justify-center gap-4">
              <span className={`text-sm font-medium transition-colors ${!isAnnual ? 'text-white' : 'text-slate-500'}`}>Monthly</span>
              <button 
                onClick={() => setIsAnnual(!isAnnual)}
                className={`relative w-14 h-7 rounded-full transition-colors ${isAnnual ? 'bg-primary' : 'bg-white/20'}`}
              >
                <div className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-all shadow-sm ${isAnnual ? 'left-8' : 'left-1'}`} />
              </button>
              <span className={`text-sm font-medium transition-colors ${isAnnual ? 'text-white' : 'text-slate-500'}`}>
                Annual <span className="text-primary text-xs font-bold ml-1">Save 20%</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              { name: "Starter", monthlyPrice: 29, features: ["5 Social Profiles", "Basic Analytics", "Sterling AI Access"] },
              { name: "Pro", monthlyPrice: 79, features: ["15 Social Profiles", "Advanced Analytics", "Unlimited AI Generations", "Team Collaboration"], active: true },
              { name: "Agency", monthlyPrice: 199, features: ["Unlimited Profiles", "White-label Reports", "API Access", "Dedicated Support"] },
              { name: "Custom", monthlyPrice: null, features: ["Everything in Agency", "Custom Integrations", "SLA & Priority Support", "Dedicated Account Manager", "Custom AI Training"], isCustom: true }
            ].map((plan, i) => {
              const displayPrice = plan.monthlyPrice 
                ? isAnnual 
                  ? Math.round(plan.monthlyPrice * 0.8) 
                  : plan.monthlyPrice
                : null;
              
              return (
                <div 
                  key={i} 
                  className={`p-6 rounded-[2rem] border ${plan.active ? 'border-primary bg-primary/5 relative' : plan.isCustom ? 'border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-primary/10' : 'border-white/10 bg-white/5'} flex flex-col shadow-sm`}
                >
                  {plan.active && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-primary text-white text-[9px] font-bold uppercase tracking-widest">
                      Most Popular
                    </span>
                  )}
                  <h3 className="text-lg font-bold mb-2">{plan.name}</h3>
                  {plan.isCustom ? (
                    <div className="text-3xl font-display font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-primary">Custom</div>
                  ) : (
                    <div className="text-3xl font-display font-bold mb-4">
                      ${displayPrice}<span className="text-base text-slate-500 font-normal">/{isAnnual ? 'mo' : 'mo'}</span>
                      {isAnnual && (
                        <div className="text-xs text-slate-500 font-normal mt-1">billed annually</div>
                      )}
                    </div>
                  )}
                  
                  <div className="space-y-3 mb-6 flex-1">
                    {plan.features.map((f, j) => (
                      <div key={j} className="flex items-center gap-2 text-slate-400 font-medium text-sm">
                        <CheckCircle2 size={16} className={plan.isCustom ? "text-purple-400" : "text-primary"} />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  {plan.isCustom ? (
                    <Link href="/pricing" className="block w-full py-3 rounded-xl font-bold transition-all bg-gradient-to-r from-purple-500 to-primary text-white hover:opacity-90 shadow-lg shadow-purple-500/20 text-sm text-center" data-testid={`button-plan-${plan.name.toLowerCase()}`}>
                      Contact Us
                    </Link>
                  ) : (
                    <Link href="/auth?tab=register" className={`block w-full py-3 rounded-xl font-bold transition-all text-sm text-center ${plan.active ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-white/5 text-white hover:bg-white/10'}`} data-testid={`button-plan-${plan.name.toLowerCase()}`}>
                      Choose {plan.name}
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
      {/* FAQ Accordion */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">Common Questions</h2>
            <p className="text-slate-400 text-xl font-medium">Everything you need to know about Adelo.</p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
