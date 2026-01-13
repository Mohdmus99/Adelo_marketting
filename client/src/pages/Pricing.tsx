import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, ChevronDown, Sparkles, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import Footer from "@/components/layout/Footer";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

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

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(false);
  const { user } = useAuth();

  const plans = [
    {
      name: "Starter",
      monthlyPrice: 29,
      description: "Perfect for solopreneurs getting started with AI marketing.",
      features: [
        "5 Social Profiles",
        "Basic Analytics",
        "Sterling AI Access",
        "Standard Templates",
        "Community Support"
      ]
    },
    {
      name: "Pro",
      monthlyPrice: 79,
      description: "Advanced tools for growing businesses and serious marketers.",
      features: [
        "15 Social Profiles",
        "Advanced Analytics",
        "Unlimited AI Generations",
        "Team Collaboration (3 seats)",
        "Priority Support",
        "Custom Brand Voice",
        "Bulk Scheduling"
      ],
      active: true
    },
    {
      name: "Agency",
      monthlyPrice: 199,
      description: "Scale your marketing efforts across multiple clients.",
      features: [
        "Unlimited Profiles",
        "White-label Reports",
        "API Access",
        "Dedicated Support",
        "Custom Integrations",
        "Unlimited Team Seats",
        "Advanced Security"
      ]
    },
    {
      name: "Custom",
      monthlyPrice: null,
      description: "Bespoke solutions for global enterprises.",
      features: [
        "Everything in Agency",
        "Custom AI Training",
        "On-premise Options",
        "SLA & Priority Response",
        "Dedicated Account Team",
        "Custom Data Residency",
        "SSO & Advanced Governance"
      ],
      isCustom: true
    }
  ];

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

  return (
    <div className="min-h-screen bg-[#0A0C14] text-white selection:bg-primary/30 overflow-x-hidden font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-[#0A0C14]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-28 flex items-center justify-between">
          <Link href="/" data-testid="link-logo-home">
            <img src={logoImg} alt="Adelo" className="h-24 w-auto cursor-pointer" />
          </Link>
          <div className="hidden md:flex items-center gap-12">
            <Link href="/" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-home">Home</Link>
            <Link href="/#features" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-features">Features</Link>
            <Link href="/about" className="text-slate-400 hover:text-primary transition-colors font-bold text-xs uppercase tracking-widest" data-testid="link-nav-about">About</Link>
            <Link href="/pricing" className="text-primary font-bold text-xs uppercase tracking-widest border-b-2 border-primary" data-testid="link-nav-pricing">Pricing</Link>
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
      <section className="pt-64 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-6xl md:text-8xl font-display font-bold mb-8 leading-[1] tracking-tight">
              Invest in your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">Growth</span>
            </h1>
            <p className="text-slate-400 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed font-medium">
              Transparent pricing designed to scale with your business. Choose the plan that fits your current stage and unlock Sterling's full potential.
            </p>
          </motion.div>

          <div className="mt-16 flex flex-col items-center">
            <div className="flex items-center gap-6 bg-white/5 p-2 rounded-3xl border border-white/10">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all ${!isAnnual ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-8 py-3 rounded-xl text-lg font-bold transition-all relative ${isAnnual ? 'bg-primary text-white shadow-xl shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Annual
                <span className="absolute -top-8 -right-4 px-3 py-1 bg-purple-500 text-xs text-white rounded-full font-bold shadow-lg">Save 20%</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-32 px-6">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {plans.map((plan, i) => {
            const price = plan.monthlyPrice 
              ? isAnnual ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice
              : null;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`p-6 md:p-8 rounded-[2.5rem] border flex flex-col relative transition-all duration-500 ${
                  plan.active 
                    ? 'border-primary bg-primary/5 shadow-[0_0_80px_-20px_rgba(var(--primary-rgb),0.2)] lg:scale-[1.03] z-10' 
                    : plan.isCustom 
                      ? 'border-purple-500/30 bg-gradient-to-br from-purple-500/10 to-primary/10'
                      : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                {plan.active && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full flex items-center gap-2 shadow-xl shadow-primary/30 whitespace-nowrap">
                    <Sparkles size={12} /> Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed font-medium min-h-[3rem]">{plan.description}</p>
                <div className="mb-8">
                  {plan.isCustom ? (
                    <span className="text-4xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-primary">Custom</span>
                  ) : (
                    <div className="flex items-baseline gap-1">
                      <span className="text-5xl font-display font-bold tracking-tight">${price}</span>
                      <span className="text-slate-500 text-xl font-medium">/mo</span>
                    </div>
                  )}
                  {isAnnual && !plan.isCustom && <p className="text-primary text-[10px] mt-2 font-bold uppercase tracking-widest">Billed annually</p>}
                </div>
                <div className="space-y-3.5 mb-8 flex-1">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className={`${plan.isCustom ? "text-purple-400" : "text-primary"} shrink-0 mt-0.5`} />
                      <span className="text-slate-300 text-[13px] font-medium leading-normal">{feature}</span>
                    </div>
                  ))}
                </div>
                {plan.isCustom ? (
                  <a href="mailto:enterprise@adelo.ai" className="block w-full py-4 rounded-xl font-bold transition-all text-sm bg-gradient-to-r from-purple-500 to-primary text-white hover:opacity-90 shadow-2xl shadow-purple-500/30 text-center" data-testid="button-plan-custom">
                    Contact Us
                  </a>
                ) : (
                  <Link href="/auth?tab=register" className={`block w-full py-4 rounded-xl font-bold transition-all text-sm text-center ${
                    plan.active 
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-2xl shadow-primary/30' 
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`} data-testid={`button-plan-${plan.name.toLowerCase()}`}>
                    Get Started
                  </Link>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-32 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">Plan Comparison</h2>
            <p className="text-slate-400 text-xl font-medium">Detailed breakdown of features across all our tiers.</p>
          </div>
          
          <div className="overflow-x-auto rounded-[3rem] border border-white/10 bg-[#0A0C14] shadow-2xl">
            <table className="w-full text-left border-collapse min-w-[900px]">
              <thead>
                <tr className="bg-white/5">
                  <th className="py-10 px-8 text-slate-500 font-bold uppercase text-sm tracking-[0.2em]">Feature</th>
                  <th className="py-10 px-8 font-bold text-2xl">Starter</th>
                  <th className="py-10 px-8 font-bold text-2xl relative">
                    <div className="absolute inset-0 bg-primary/10 -z-10" />
                    <span className="text-primary">Pro</span>
                  </th>
                  <th className="py-10 px-8 font-bold text-2xl">Agency</th>
                </tr>
              </thead>
              <tbody className="text-lg">
                {[
                  ["Social Profiles", "5", "15", "Unlimited"],
                  ["Monthly Posts", "100", "Unlimited", "Unlimited"],
                  ["Sterling AI Access", "Yes", "Yes", "Yes"],
                  ["Analytics", "Basic", "Advanced", "White-label"],
                  ["Custom Brand Voice", "No", "Yes", "Yes"],
                  ["Team Collaboration", "No", "3 Seats", "Unlimited"],
                  ["Priority Support", "No", "Yes", "Yes"],
                  ["Dedicated Manager", "No", "No", "Yes"],
                  ["Custom Integrations", "No", "No", "Yes"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03] transition-colors group">
                    <td className="py-8 px-8 text-slate-300 font-bold group-hover:text-white transition-colors">
                      <div className="flex items-center gap-3">
                        <HelpCircle size={20} className="text-slate-600 group-hover:text-primary transition-colors" />
                        {row[0]}
                      </div>
                    </td>
                    <td className="py-8 px-8 text-slate-400 font-medium">{row[1]}</td>
                    <td className="py-8 px-8 relative font-bold">
                      <div className="absolute inset-0 bg-primary/[0.03] -z-10" />
                      <span className="text-primary">{row[2]}</span>
                    </td>
                    <td className="py-8 px-8 text-slate-400 font-medium">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-display font-bold mb-6">Common Questions</h2>
            <p className="text-slate-400 text-xl font-medium">Everything you need to know about Adelo pricing.</p>
          </div>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto rounded-[4rem] bg-gradient-to-br from-primary via-purple-600 to-primary p-1 md:p-1 shadow-2xl shadow-primary/20">
          <div className="bg-[#0A0C14] rounded-[3.9rem] p-16 md:p-24 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-display font-bold mb-8 leading-[1.1]">
                Ready to transform <br /> your brand?
              </h2>
              <p className="text-slate-400 text-xl md:text-2xl mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
                Join thousands of businesses already using Sterling to scale their marketing. No credit card required to start.
              </p>
              <Link href="/auth?tab=register" className="px-12 py-6 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all text-xl shadow-2xl shadow-primary/40 hover:scale-[1.02] inline-block" data-testid="button-cta-trial">
                Start Your 14-Day Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
