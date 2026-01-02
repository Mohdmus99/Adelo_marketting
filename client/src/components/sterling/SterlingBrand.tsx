import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Card, CardContent } from "@/components/ui/card";
import React, { ReactNode } from "react";

interface SterlingLogoProps {
  className?: string;
  size?: number;
}

export function SterlingLogo({ className, size = 24 }: SterlingLogoProps) {
  return (
    <div className={cn("relative flex items-center justify-center", className)}>
      <motion.div
        animate={{
          rotate: [0, 90, 180, 270, 360],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "linear"
        }}
        className="sterling-star-glow text-primary"
      >
        <svg
          width={size}
          height={size}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5L12 2Z"
            fill="currentColor"
          />
        </svg>
      </motion.div>
      <motion.div
        animate={{
          opacity: [0, 1, 0],
          scale: [0.5, 1.2, 0.5],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
        className="absolute"
      >
        <svg
          width={size * 0.4}
          height={size * 0.4}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10L12 2Z"
            fill="white"
          />
        </svg>
      </motion.div>
    </div>
  );
}

export function SterlingText({ children, className, isSelected }: { children?: React.ReactNode, className?: string, isSelected?: boolean }) {
  return (
    <span className={cn("font-sterling", isSelected && "font-sterling-selected", className)}>
      {children || "Sterling"}
    </span>
  );
}

export function SterlingIntelligenceBox({ 
  title, 
  description, 
  actionText, 
  onAction,
  className 
}: { 
  title: string; 
  description: string; 
  actionText?: string;
  onAction?: () => void;
  className?: string;
}) {
  return (
    <Card className={cn("bg-slate-950 border-white/10 shadow-2xl relative overflow-hidden text-white", className)}>
      <div className="absolute top-0 right-0 -mr-12 -mt-12 w-40 h-40 bg-primary/10 rounded-full blur-[60px]" />
      <CardContent className="p-6 flex items-start gap-4 relative z-10">
        <div className="p-3 bg-white/5 border border-white/10 rounded-xl flex-shrink-0">
          <SterlingLogo size={24} />
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em]"><SterlingText>Intelligence</SterlingText></span>
          </div>
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <p className="text-sm text-slate-400 leading-relaxed font-medium">
            {description}
          </p>
          {actionText && (
            <button 
              onClick={onAction}
              className="mt-2 text-primary font-bold hover:underline transition-all text-xs uppercase tracking-widest flex items-center gap-2"
            >
              {actionText} →
            </button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
