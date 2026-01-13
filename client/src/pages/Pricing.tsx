import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, ChevronDown, Sparkles, HelpCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

const FAQItem = ({ q, a }: { q: string; a: string }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-primary/30 transition-all overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full p-10 text-left flex items-center justify-between font-bold text-2xl md:text-3xl transition-colors hover:text-primary"
      >
        <span>{q}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <ChevronDown size={32} className="text-slate-500" />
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
            <div className="px-10 pb-10 text-slate-400 text-xl md:text-2xl leading-relaxed">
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
      a: "No, Sterling AI is fully integrated into Adelo. You don't need to bring your own OpenAI API key or manage extra subscriptions."
    },
    {
      q: "Is there a free trial available?",
      a: "We offer a 14-day free trial on our Pro plan so you can experience the full power of Sterling before committing."
    },
    {
      q: "Which social platforms do you support?",
      a: "We currently support LinkedIn, X (Twitter), Instagram, Facebook, and Threads, with more platforms coming soon."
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
          <Link href="/">
            <img src={logoImg} alt="Adelo" className="h-24 w-auto cursor-pointer" />
          </Link>
          <div className="hidden md:flex items-center gap-12">
            <Link href="/" className="text-slate-400 hover:text-primary transition-colors font-bold text-base uppercase tracking-widest">Home</Link>
            <Link href="/pricing" className="text-primary font-bold text-base uppercase tracking-widest border-b-2 border-primary">Pricing</Link>
            <Link href="/auth">
              <button className="px-8 py-3.5 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all text-base shadow-lg shadow-primary/20">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-64 pb-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-7xl md:text-[10rem] font-display font-bold mb-10 leading-[0.9] tracking-tight">
              Invest in your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-primary">Growth</span>
            </h1>
            <p className="text-slate-400 text-2xl md:text-4xl max-w-4xl mx-auto leading-relaxed font-medium">
              Transparent pricing designed to scale with your business. Choose the plan that fits your current stage and unlock Sterling's full potential.
            </p>
          </motion.div>

          <div className="mt-20 flex flex-col items-center">
            <div className="flex items-center gap-8 bg-white/5 p-3 rounded-[2.5rem] border border-white/10">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-12 py-5 rounded-2xl text-xl font-bold transition-all ${!isAnnual ? 'bg-primary text-white shadow-2xl shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-12 py-5 rounded-2xl text-xl font-bold transition-all relative ${isAnnual ? 'bg-primary text-white shadow-2xl shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Annual
                <span className="absolute -top-10 -right-4 px-4 py-1.5 bg-purple-500 text-sm text-white rounded-full font-bold shadow-2xl">Save 20%</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-40 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {plans.map((plan, i) => {
            const price = isAnnual ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`p-12 rounded-[4rem] border flex flex-col relative transition-all duration-700 ${
                  plan.active 
                    ? 'border-primary bg-primary/5 shadow-[0_0_100px_-20px_rgba(var(--primary-rgb),0.25)] scale-105 z-10' 
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                {plan.active && (
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 px-8 py-2.5 bg-primary text-white text-sm font-bold uppercase tracking-widest rounded-full flex items-center gap-2 shadow-2xl shadow-primary/40">
                    <Sparkles size={16} /> Most Popular
                  </div>
                )}
                <h3 className="text-4xl font-bold mb-4">{plan.name}</h3>
                <p className="text-slate-400 text-xl mb-10 leading-relaxed font-medium">{plan.description}</p>
                <div className="mb-12">
                  <span className="text-8xl font-display font-bold tracking-tighter">${price}</span>
                  <span className="text-slate-500 text-3xl font-medium ml-2">/mo</span>
                  {isAnnual && <p className="text-primary text-base mt-4 font-bold uppercase tracking-[0.2em]">Billed annually</p>}
                </div>
                <div className="space-y-6 mb-16 flex-1">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-5">
                      <CheckCircle2 size={28} className="text-primary shrink-0 mt-1" />
                      <span className="text-slate-200 text-xl font-semibold leading-tight">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href="/auth">
                  <button className={`w-full py-6 rounded-3xl font-bold transition-all text-xl ${
                    plan.active 
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-2xl shadow-primary/40 hover:scale-[1.02]' 
                      : 'bg-white/10 text-white hover:bg-white/20 hover:scale-[1.01]'
                  }`}>
                    Get Started with {plan.name}
                  </button>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-40 px-6 bg-white/[0.02] border-y border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-display font-bold mb-8">Plan Comparison</h2>
            <p className="text-slate-400 text-2xl font-medium max-w-3xl mx-auto">Detailed breakdown of features across all our tiers.</p>
          </div>
          
          <div className="overflow-x-auto rounded-[4rem] border border-white/10 bg-[#0A0C14] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)]">
            <table className="w-full text-left border-collapse min-w-[1000px]">
              <thead>
                <tr className="bg-white/[0.03]">
                  <th className="py-12 px-10 text-slate-500 font-bold uppercase text-base tracking-[0.25em]">Feature</th>
                  <th className="py-12 px-10 font-bold text-3xl">Starter</th>
                  <th className="py-12 px-10 font-bold text-3xl relative">
                    <div className="absolute inset-0 bg-primary/10 -z-10" />
                    <span className="text-primary">Pro</span>
                  </th>
                  <th className="py-12 px-10 font-bold text-3xl">Agency</th>
                </tr>
              </thead>
              <tbody className="text-xl">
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
                  ["Advanced Security", "No", "No", "Yes"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.04] transition-all group">
                    <td className="py-10 px-10 text-slate-300 font-bold group-hover:text-white transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                          <HelpCircle size={22} className="text-slate-600 group-hover:text-primary transition-colors" />
                        </div>
                        {row[0]}
                      </div>
                    </td>
                    <td className="py-10 px-10 text-slate-400 font-medium">{row[1]}</td>
                    <td className="py-10 px-10 relative font-bold">
                      <div className="absolute inset-0 bg-primary/[0.03] -z-10" />
                      <span className="text-primary">{row[2]}</span>
                    </td>
                    <td className="py-10 px-10 text-slate-400 font-medium">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-40 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-6xl md:text-8xl font-display font-bold mb-8">FAQ</h2>
            <p className="text-slate-400 text-2xl font-medium">Clear answers for your brand journey.</p>
          </div>
          <div className="space-y-8">
            {faqs.map((faq, i) => (
              <FAQItem key={i} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="py-40 px-6">
        <div className="max-w-7xl mx-auto rounded-[5rem] bg-gradient-to-br from-primary via-purple-600 to-primary p-1.5 md:p-1.5 shadow-3xl shadow-primary/20">
          <div className="bg-[#0A0C14] rounded-[4.9rem] p-20 md:p-32 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/15 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
            <div className="relative z-10">
              <h2 className="text-5xl md:text-[8rem] font-display font-bold mb-10 leading-[0.85] tracking-tighter">
                Ready to transform <br /> your brand?
              </h2>
              <p className="text-slate-400 text-2xl md:text-4xl mb-16 max-w-4xl mx-auto leading-relaxed font-medium">
                Join thousands of businesses already using Sterling to scale their marketing. No credit card required to start.
              </p>
              <Link href="/auth">
                <button className="px-16 py-8 bg-primary text-white rounded-3xl font-bold hover:bg-primary/90 transition-all text-2xl shadow-2xl shadow-primary/50 hover:scale-[1.03] active:scale-[0.98]">
                  Start Your 14-Day Free Trial
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t border-white/5 text-center bg-white/[0.01]">
        <img src={logoImg} alt="Adelo" className="h-20 w-auto mx-auto mb-10 opacity-40 hover:opacity-100 transition-opacity cursor-pointer" />
        <p className="text-slate-600 text-lg font-bold uppercase tracking-[0.3em]">© 2026 Adelo.ai. All rights reserved.</p>
      </footer>
    </div>
  );
}
