import { Link } from "wouter";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, BarChart, Users, Sparkles, ChevronRight } from "lucide-react";
import { SterlingLogo, SterlingText } from "@/components/sterling/SterlingBrand";
import sterlingStarImg from "@/assets/sterling-star.png";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

export default function LandingPage() {
  const [interactiveResponse, setInteractiveResponse] = useState("");
  const [typing, setTyping] = useState(false);
  
  return (
    <div className="min-h-screen bg-[#0A0C14] text-white selection:bg-primary/30 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0A0C14]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={logoImg} alt="Adelo" className="h-16 w-auto" />
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-slate-400 hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest">Features</a>
            <a href="#pricing" className="text-slate-400 hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest">Pricing</a>
            <Link href="/auth">
              <button className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-bold text-xs uppercase tracking-widest">
                Sign In
              </button>
            </Link>
            <Link href="/auth?tab=register">
              <button className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-xs uppercase tracking-widest shadow-lg shadow-primary/25 transition-all">
                Get Started
              </button>
            </Link>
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
            <h1 className="text-6xl md:text-8xl font-display font-bold leading-[1.1] mb-8 tracking-tight pt-4">
              Marketing Intelligence <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">Reimagined.</span>
            </h1>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed font-medium">AI marketing that knows what to do next. Adelo helps you optimize and convert so you’re not guessing or wasting time.</p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/auth?tab=register">
                <button className="px-10 py-5 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-2xl shadow-primary/30 hover:scale-[1.02] transition-all flex items-center gap-3">
                  Start Your 14-Day Free Trial <ChevronRight size={22} />
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Social Proof / Adelo Value Prop */}
      <section className="py-24 bg-[#0A0C14] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -mr-48 -mt-48 opacity-50" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <h2 className="text-3xl md:text-5xl font-display font-bold leading-tight mb-16">
              Sterling brings AI into every step of marketing—from strategy to cross-channel performance—so your brand can grow with confidence.
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { 
                  text: "A central hub for balancing your platforms, creative, channels and metrics.",
                  svg: (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 mx-auto mb-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <circle cx="50" cy="50" r="10" stroke="currentColor" />
                      <path d="M50 20v20M50 60v20M20 50h20M60 50h20M28 28l15 15M57 57l15 15M72 28l-15 15M43 57l-15 15" strokeLinecap="round" strokeDasharray="2 4" />
                      <circle cx="50" cy="20" r="4" fill="currentColor" stroke="none" />
                      <circle cx="50" cy="80" r="4" fill="currentColor" stroke="none" />
                      <circle cx="20" cy="50" r="4" fill="currentColor" stroke="none" />
                      <circle cx="80" cy="50" r="4" fill="currentColor" stroke="none" />
                    </svg>
                  )
                },
                { 
                  text: "Less chaos. Better strategy. Fewer breakdowns. Quicker turn around.",
                  svg: (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 mx-auto mb-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M50 80V20M50 20l-15 15M50 20l15 15" strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M30 60h40M35 50h30M40 40h20" strokeLinecap="round" strokeDasharray="3 3" />
                      <path d="M20 75h60" strokeLinecap="round" />
                    </svg>
                  )
                },
                { 
                  text: "A reality where media and creative finally act like they've met.",
                  svg: (
                    <svg viewBox="0 0 100 100" className="w-16 h-16 mx-auto mb-6 text-primary" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M30 50c0-15 15-25 20-25s20 10 20 25-15 25-20 25-20-10-20-25z" strokeLinecap="round" />
                      <path d="M70 50c0-15-15-25-20-25s-20 10-20 25 15 25 20 25 20-10 20-25z" strokeLinecap="round" opacity="0.4" />
                      <circle cx="50" cy="50" r="8" fill="currentColor" stroke="none" />
                    </svg>
                  )
                }
              ].map((item, i) => (
                <motion.div 
                  key={i} 
                  whileHover={{ y: -5 }}
                  className="p-10 rounded-[2.5rem] bg-white/[0.03] border border-white/[0.08] backdrop-blur-md relative group overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative z-10">
                    <div className="mb-8 p-4 rounded-2xl bg-white/[0.05] border border-white/[0.05] inline-block shadow-inner">
                      {item.svg}
                    </div>
                    <p className="text-lg font-medium leading-relaxed text-slate-300 group-hover:text-white transition-colors">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              ))}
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
      <section className="py-32 px-6 bg-white/5">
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
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-slate-400 text-lg">Choose the plan that fits your growth stage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "$29", features: ["5 Social Profiles", "Basic Analytics", "Sterling AI Access"] },
              { name: "Pro", price: "$79", features: ["15 Social Profiles", "Advanced Analytics", "Unlimited AI Generations", "Team Collaboration"], active: true },
              { name: "Agency", price: "$199", features: ["Unlimited Profiles", "White-label Reports", "API Access", "Dedicated Support"] }
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`p-8 rounded-[2.5rem] border ${plan.active ? 'border-primary bg-primary/5 relative' : 'border-white/10 bg-white/5'} flex flex-col shadow-sm`}
              >
                {plan.active && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-display font-bold mb-6">{plan.price}<span className="text-lg text-slate-500 font-normal">/mo</span></div>
                
                <div className="space-y-4 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3 text-slate-400 font-medium">
                      <CheckCircle2 size={18} className="text-primary" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-4 rounded-2xl font-bold transition-all ${plan.active ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20' : 'bg-white/5 text-white hover:bg-white/10'}`}>
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 bg-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
            <div className="max-w-xs">
              <div className="flex items-center gap-3 mb-6">
                <img src={logoImg} alt="Adelo" className="h-16 w-auto" />
              </div>
              <p className="text-slate-500 font-medium leading-relaxed">
                The AI-native marketing platform for extraordinary brands.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
              <div>
                <h4 className="font-bold mb-4 uppercase text-[10px] tracking-widest text-primary">Product</h4>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li><a href="#" className="hover:text-primary transition-colors">Features</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Pricing</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Studio</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4 uppercase text-[10px] tracking-widest text-primary">Company</h4>
                <ul className="space-y-2 text-sm text-slate-500 font-medium">
                  <li><a href="#" className="hover:text-primary transition-colors">About</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-primary transition-colors">Privacy</a></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-slate-500 text-xs font-medium">
              © 2026 Adelo Inc. All rights reserved.
            </div>
            <div className="flex gap-6">
              <div className="text-slate-500 hover:text-primary cursor-pointer transition-colors"><Users size={20} /></div>
              <div className="text-slate-500 hover:text-primary cursor-pointer transition-colors"><BarChart size={20} /></div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
