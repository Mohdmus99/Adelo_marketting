import { Link } from "wouter";
import { SiLinkedin, SiInstagram } from "react-icons/si";
import logoImg from "@assets/Adelo.ai_(3)_(1)_1767479597913.png";

export default function Footer() {
  return (
    <footer className="py-24 px-6 border-t border-white/5 bg-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
          <div className="max-w-xs">
            <div className="flex items-center gap-3 mb-6">
              <img src={logoImg} alt="Adelo" className="h-24 w-auto" />
            </div>
            <p className="text-slate-500 font-medium leading-relaxed">The AI-marketing platform for extraordinary growth.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
            <div>
              <h4 className="font-bold mb-4 uppercase text-[10px] tracking-widest text-primary">Product</h4>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li><Link href="/#features" className="hover:text-primary transition-colors">Features</Link></li>
                <li><Link href="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                <li><Link href="/auth?tab=register" className="hover:text-primary transition-colors">Studio</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 uppercase text-[10px] tracking-widest text-primary">Company</h4>
              <ul className="space-y-2 text-sm text-slate-500 font-medium">
                <li><Link href="/about" className="hover:text-primary transition-colors">About</Link></li>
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
            <a 
              href="https://www.linkedin.com/company/adeloai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-primary transition-colors"
              aria-label="LinkedIn"
            >
              <SiLinkedin size={20} />
            </a>
            <a 
              href="https://www.instagram.com/adelo.ai/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-slate-500 hover:text-primary transition-colors"
              aria-label="Instagram"
            >
              <SiInstagram size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
