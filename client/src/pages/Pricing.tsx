import { useState } from "react";
import { Link } from "wouter";
import { CheckCircle2, ChevronDown, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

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
      {/* Navigation (Simplified for Pricing Page) */}
      <nav className="fixed w-full z-50 bg-[#0A0C14]/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/">
            <img src={logoImg} alt="Adelo" className="h-16 w-auto cursor-pointer" />
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-slate-400 hover:text-primary transition-colors font-medium text-sm uppercase tracking-widest">Home</Link>
            <Link href="/pricing" className="text-primary font-medium text-sm uppercase tracking-widest border-b-2 border-primary">Pricing</Link>
            <Link href="/auth">
              <button className="px-6 py-2.5 bg-primary text-white rounded-xl font-bold hover:bg-primary/90 transition-all text-sm shadow-lg shadow-primary/20">
                Get Started
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Invest in your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">Growth</span>
            </h1>
            <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
              Transparent pricing designed to scale with your business. Choose the plan that fits your current stage and unlock Sterling's full potential.
            </p>
          </motion.div>

          <div className="mt-12 flex flex-col items-center">
            <div className="flex items-center gap-4 bg-white/5 p-1 rounded-2xl border border-white/10">
              <button
                onClick={() => setIsAnnual(false)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${!isAnnual ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Monthly
              </button>
              <button
                onClick={() => setIsAnnual(true)}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all relative ${isAnnual ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-400 hover:text-white'}`}
              >
                Annual
                <span className="absolute -top-6 -right-4 px-2 py-0.5 bg-purple-500 text-[10px] text-white rounded-full font-bold">Save 20%</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => {
            const price = isAnnual ? Math.round(plan.monthlyPrice * 0.8) : plan.monthlyPrice;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`p-8 rounded-[2.5rem] border flex flex-col relative transition-all duration-300 ${
                  plan.active 
                    ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/10 scale-105 z-10' 
                    : 'border-white/10 bg-white/5 hover:border-white/20'
                }`}
              >
                {plan.active && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 bg-primary text-white text-[10px] font-bold uppercase tracking-widest rounded-full flex items-center gap-1.5">
                    <Sparkles size={12} /> Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">{plan.description}</p>
                <div className="mb-8">
                  <span className="text-5xl font-display font-bold">${price}</span>
                  <span className="text-slate-500 text-lg">/mo</span>
                  {isAnnual && <p className="text-slate-500 text-xs mt-2 italic">Billed annually</p>}
                </div>
                <div className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, j) => (
                    <div key={j} className="flex items-start gap-3">
                      <CheckCircle2 size={20} className="text-primary shrink-0 mt-0.5" />
                      <span className="text-slate-300 text-sm font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href="/auth">
                  <button className={`w-full py-4 rounded-2xl font-bold transition-all ${
                    plan.active 
                      ? 'bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20' 
                      : 'bg-white/10 text-white hover:bg-white/20'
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
      <section className="py-24 px-6 bg-white/5 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-16 text-center">Compare Plans</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-6 px-4 text-slate-500 font-bold uppercase text-xs tracking-widest">Feature</th>
                  <th className="py-6 px-4 font-bold">Starter</th>
                  <th className="py-6 px-4 font-bold text-primary">Pro</th>
                  <th className="py-6 px-4 font-bold">Agency</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  ["Social Profiles", "5", "15", "Unlimited"],
                  ["Monthly Posts", "100", "Unlimited", "Unlimited"],
                  ["Sterling AI Access", "Yes", "Yes", "Yes"],
                  ["Analytics", "Basic", "Advanced", "White-label"],
                  ["Custom Brand Voice", "No", "Yes", "Yes"],
                  ["Team Collaboration", "No", "3 Seats", "Unlimited"],
                  ["Priority Support", "No", "Yes", "Yes"],
                ].map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="py-6 px-4 text-slate-400 font-medium">{row[0]}</td>
                    <td className="py-6 px-4">{row[1]}</td>
                    <td className="py-6 px-4 text-primary font-bold">{row[2]}</td>
                    <td className="py-6 px-4">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-display font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all">
                <details className="w-full">
                  <summary className="list-none flex items-center justify-between cursor-pointer font-bold">
                    {faq.q}
                    <ChevronDown size={20} className="text-slate-500 group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="mt-4 text-slate-400 text-sm leading-relaxed">
                    {faq.a}
                  </div>
                </details>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-r from-primary/20 to-purple-500/20 border border-primary/20 p-12 md:p-20 text-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Ready to transform your brand?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Join thousands of businesses already using Sterling to scale their marketing. No credit card required to start.
            </p>
            <Link href="/auth">
              <button className="px-10 py-5 bg-primary text-white rounded-2xl font-bold hover:bg-primary/90 transition-all text-lg shadow-xl shadow-primary/30">
                Start Your 14-Day Free Trial
              </button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer (Simplified) */}
      <footer className="py-12 px-6 border-t border-white/5 text-center">
        <img src={logoImg} alt="Adelo" className="h-12 w-auto mx-auto mb-6 opacity-50" />
        <p className="text-slate-600 text-sm font-medium">© 2026 Adelo.ai. All rights reserved.</p>
      </footer>
    </div>
  );
}
