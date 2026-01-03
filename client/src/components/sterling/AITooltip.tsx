import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { SterlingLogo } from "./SterlingBrand";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface AITooltipProps {
  label: string;
  value: string | number;
  insight: string;
  children: React.ReactNode;
}

export function AITooltip({ label, value, insight, children }: AITooltipProps) {
  return (
    <TooltipProvider delayDuration={0}>
      <Tooltip>
        <TooltipTrigger asChild>
          {children}
        </TooltipTrigger>
        <TooltipContent 
          side="top" 
          className="p-0 border-none bg-slate-950 text-white rounded-2xl shadow-2xl w-64 overflow-hidden"
        >
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-primary/20 flex items-center justify-center">
                  <SterlingLogo size={14} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary">Sterling Insight</span>
              </div>
              <Sparkles size={12} className="text-primary animate-pulse" />
            </div>
            
            <div className="space-y-1">
              <div className="text-[10px] text-slate-400 uppercase tracking-wider font-bold">{label}</div>
              <div className="text-xl font-bold">{value}</div>
            </div>

            <div className="pt-2 border-t border-white/10">
              <p className="text-xs leading-relaxed text-slate-300 italic font-medium">
                "{insight}"
              </p>
            </div>
          </div>
          <div className="bg-primary/10 px-4 py-2 border-t border-white/5">
            <button className="text-[10px] font-bold uppercase tracking-widest text-primary hover:underline flex items-center gap-1">
              Apply Optimization →
            </button>
          </div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
