import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Zap, BarChart, Users } from "lucide-react";
import logoImg from "@assets/Adelo.ai_1767125334952.png";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0E0F13] text-white selection:bg-primary/30">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0E0F13]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <img src={logoImg} alt="Adelo" className="h-8 w-auto" />
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-400 hover:text-white transition-colors">Features</a>
            <a href="#pricing" className="text-gray-400 hover:text-white transition-colors">Pricing</a>
            <Link href="/auth">
              <button className="px-6 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all font-medium text-sm">
                Sign In
              </button>
            </Link>
            <Link href="/auth?tab=register">
              <button className="px-6 py-2.5 rounded-full bg-primary hover:bg-primary/90 text-white font-medium text-sm shadow-lg shadow-primary/25 transition-all">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-32 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-primary/10 blur-[120px] rounded-full -z-10 opacity-50" />
        
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-primary text-sm font-medium mb-6">
              AI-Native Marketing Platform
            </span>
            <h1 className="text-6xl md:text-7xl font-display font-bold leading-tight mb-8">
              Make your brand <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">extraordinary.</span>
            </h1>
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Adelo is your intelligent marketing partner. Create, schedule, and analyze content across all channels with the power of Sterling AI.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/auth?tab=register">
                <button className="px-8 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-semibold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/30 transition-all flex items-center gap-2">
                  Start Free Trial <ArrowRight size={20} />
                </button>
              </Link>
              <button className="px-8 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium text-lg transition-all">
                Watch Demo
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-6 bg-[#0B0C10]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Complete Command Center</h2>
            <p className="text-gray-400 text-lg">Everything you need to scale your brand presence.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: Zap, 
                title: "Content Studio", 
                desc: "Create stunning posts with AI assistance in seconds.",
                color: "from-blue-500/20 to-blue-600/5"
              },
              { 
                icon: Users, 
                title: "Audience Intelligence", 
                desc: "Deep insights into who's watching and what they want.",
                color: "from-purple-500/20 to-purple-600/5"
              },
              { 
                icon: BarChart, 
                title: "Predictive Analytics", 
                desc: "Know which posts will perform before you hit publish.",
                color: "from-pink-500/20 to-pink-600/5"
              }
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`p-8 rounded-3xl border border-white/5 bg-gradient-to-b ${feature.color} hover:border-white/10 transition-colors`}
              >
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-6">
                  <feature.icon className="text-white" size={24} />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">Simple, Transparent Pricing</h2>
            <p className="text-gray-400 text-lg">Choose the plan that fits your growth stage.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: "Starter", price: "$29", features: ["5 Social Profiles", "Basic Analytics", "Sterling AI Access"] },
              { name: "Pro", price: "$79", features: ["15 Social Profiles", "Advanced Analytics", "Unlimited AI Generations", "Team Collaboration"], active: true },
              { name: "Agency", price: "$199", features: ["Unlimited Profiles", "White-label Reports", "API Access", "Dedicated Support"] }
            ].map((plan, i) => (
              <div 
                key={i} 
                className={`p-8 rounded-3xl border ${plan.active ? 'border-primary bg-primary/5 relative' : 'border-white/10 bg-white/5'} flex flex-col`}
              >
                {plan.active && (
                  <span className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-primary text-white text-xs font-bold uppercase tracking-wide">
                    Most Popular
                  </span>
                )}
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="text-4xl font-display font-bold mb-6">{plan.price}<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                
                <div className="space-y-4 mb-8 flex-1">
                  {plan.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-3 text-gray-300">
                      <CheckCircle2 size={18} className="text-primary" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>

                <button className={`w-full py-3 rounded-xl font-medium transition-all ${plan.active ? 'bg-primary text-white hover:bg-primary/90' : 'bg-white/10 text-white hover:bg-white/20'}`}>
                  Choose {plan.name}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5 bg-[#0B0C10]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <img src={logoImg} alt="Adelo" className="h-6 w-auto opacity-50" />
          <div className="text-gray-500 text-sm">
            © 2024 Adelo Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
