import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Heart, Target, Lightbulb, Shield, Users, Zap, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SterlingLogo } from "@/components/sterling/SterlingBrand";
import { useAuth } from "@/hooks/use-auth";
import Footer from "@/components/layout/Footer";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function AboutPage() {
  const { user } = useAuth();
  const values = [
    {
      icon: Heart,
      title: "Human-First AI",
      description: "AI should amplify your creativity, not replace it. Your unique voice is the most important ingredient.",
      stat: "Human Centric"
    },
    {
      icon: Target,
      title: "Level the Playing Field",
      description: "Success comes from commitment, not capital. We help brands win against companies 10x their size.",
      stat: "SMB Power"
    },
    {
      icon: Lightbulb,
      title: "Pure Clarity",
      description: "No AI slop. Just authentic, effective content that look better than what you could make on your own.",
      stat: "High Quality"
    },
    {
      icon: Shield,
      title: "True Ownership",
      description: "Your brand is yours. Every piece of content feels unmistakably you, backed by total transparency.",
      stat: "Full Control"
    },
    {
      icon: Users,
      title: "Not a Tool, a Community",
      description: "Building is lonely, but Adelo connects you to a community of entrepreneurs supporting each other.",
      stat: "Team Sport"
    }
  ];

  const steps = [
    {
      number: "01",
      title: "Connect Your Brand",
      description: "Tell Sterling about your business, audience, and goals. The onboarding takes minutes, not hours."
    },
    {
      number: "02",
      title: "Create with Confidence",
      description: "Generate content, campaigns, and strategies with AI that understands your unique voice and market."
    },
    {
      number: "03",
      title: "Grow Smarter",
      description: "Track what works, optimize in real-time, and let data-driven insights guide your next move."
    }
  ];

  const trustPoints = [
    { icon: Zap, text: "Enterprise-grade security" },
    { icon: Shield, text: "SOC 2 Type II compliant" },
    { icon: Users, text: "10,000+ businesses trust us" },
    { icon: CheckCircle2, text: "99.9% uptime guarantee" }
  ];

  const team = [
    { role: "CEO & Founder", placeholder: "A.M." },
    { role: "CTO", placeholder: "S.K." },
    { role: "Head of Product", placeholder: "J.L." },
    { role: "Head of AI", placeholder: "R.P." }
  ];

  return (
    <div className="min-h-screen bg-[#060714] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#060714]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
          <Link href="/" data-testid="link-logo-home">
            <img src={logoImg} alt="Adelo" className="h-24 w-auto cursor-pointer" />
          </Link>
          <div className="hidden md:flex items-center gap-12">
            <Link href="/" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-home">Home</Link>
            <Link href="/#features" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-features">Features</Link>
            <Link href="/about" className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-primary" data-testid="link-nav-about">About</Link>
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
      <section className="pt-64 pb-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="md:text-7xl font-display font-bold mb-8 tracking-tight text-[96px]">
              Why We Built <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">Adelo</span>
            </h1>
            <p className="text-slate-400 text-xl md:text-2xl leading-relaxed font-medium max-w-3xl mx-auto">We saw small business owners drowning in marketing complexity: juggling tools, guessing strategies, and burning out trying to compete with bigger budgets. So we built something different: an AI partner that makes enterprise-level marketing accessible to everyone.</p>
          </motion.div>
        </div>
      </section>
      {/* Mission & Values */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Values</h2>
            <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
              The principles that guide everything we build
            </p>
          </motion.div>

          <motion.div 
            className="flex flex-wrap justify-center gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {values.map((value, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="p-10 rounded-[2.5rem] border border-white/10 bg-white/5 hover:border-primary/20 transition-all group relative overflow-hidden w-full md:w-[calc(50%-2rem)] lg:w-[calc(33.333%-2rem)] max-w-sm"
              >
                <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                  <value.icon size={120} />
                </div>
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-8 group-hover:scale-110 transition-transform shadow-sm">
                  <value.icon size={28} className="text-primary" />
                </div>
                {value.stat && (
                  <div className="text-[10px] font-bold text-primary uppercase tracking-[0.2em] mb-3">{value.stat}</div>
                )}
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-slate-400 leading-relaxed font-medium">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
      {/* How Adelo Helps - Timeline */}
      <section className="py-24 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.div 
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">How Adelo Helps</h2>
            <p className="text-slate-400 text-lg font-medium max-w-2xl mx-auto">
              From setup to success in three simple steps
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-purple-500 to-primary/20 hidden md:block" />
            
            <div className="space-y-12 md:space-y-0">
              {steps.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: i * 0.2 }}
                  className={`relative md:flex md:items-center ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} md:mb-16`}
                >
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:pr-16 md:text-right' : 'md:pl-16'}`}>
                    <div className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-primary/30 transition-all">
                      <span className="text-6xl font-display font-bold text-primary/30">{step.number}</span>
                      <h3 className="text-2xl font-bold mt-4 mb-3">{step.title}</h3>
                      <p className="text-slate-400 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                  {/* Timeline dot */}
                  <div className="absolute left-8 md:left-1/2 top-8 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full bg-primary shadow-lg shadow-primary/50 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* CTA Section */}
      <section className="py-32 px-6">
        <motion.div 
          className="max-w-4xl mx-auto text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="p-12 md:p-16 rounded-[3rem] bg-gradient-to-br from-primary/10 via-purple-500/5 to-transparent border border-primary/20">
            <div className="mb-8 flex justify-center">
              <SterlingLogo size={64} />
            </div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to Transform Your Marketing?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">
              Join thousands of businesses already growing smarter with Adelo and Sterling AI.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth?tab=register" className="px-10 py-4 rounded-full bg-primary hover:bg-primary/90 text-white font-bold text-lg shadow-2xl shadow-primary/30 transition-all flex items-center gap-3 justify-center" data-testid="button-cta-trial">
                Start Free Trial <ArrowRight size={20} />
              </Link>
              <Link href="/pricing" className="px-10 py-4 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 font-bold text-lg transition-all text-center" data-testid="button-cta-pricing">
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </section>
      <Footer />
    </div>
  );
}
