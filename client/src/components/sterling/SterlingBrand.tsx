import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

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
            stroke="currentColor"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="white" />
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

export function SterlingText({ children, className }: { children?: React.ReactNode, className?: string }) {
  return (
    <span className={cn("font-sterling", className)}>
      {children || "Sterling"}
    </span>
  );
}
