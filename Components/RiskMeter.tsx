import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
interface RiskMeterProps {
  score: number; // 0-100
  size?: "sm" | "md" | "lg";
}
export const RiskMeter = ({ score, size = "md" }: RiskMeterProps) => {
  const getColor = () => {
    if (score <= 30) return "text-success";
    if (score <= 60) return "text-warning";
    return "text-danger";
  };
  const getLabel = () => {
    if (score <= 30) return "Faible";
    if (score <= 60) return "Modéré";
    return "Élevé";
  };
  const getGradient = () => {
    if (score <= 30) return "from-success to-accent";
    if (score <= 60) return "from-warning to-warning/70";
    return "from-danger to-warning";
  };
  const sizes = {
    sm: { container: "w-32 h-32", text: "text-2xl", label: "text-xs" },
    md: { container: "w-48 h-48", text: "text-4xl", label: "text-sm" },
    lg: { container: "w-64 h-64", text: "text-5xl", label: "text-base" },
  };
  const radius = size === "sm" ? 50 : size === "md" ? 75 : 100;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  return (
    <div className={cn("relative flex items-center justify-center", sizes[size].container)}>
      {/* Background circle */}
      <svg className="absolute inset-0 w-full h-full -rotate-90">
        <circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="none"
          stroke="hsl(var(--secondary))"
          strokeWidth={size === "sm" ? 8 : size === "md" ? 12 : 16}
        />
        <motion.circle
          cx="50%"
          cy="50%"
          r={radius}
          fill="none"
          stroke="url(#gradient)"
          strokeWidth={size === "sm" ? 8 : size === "md" ? 12 : 16}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{
            strokeDasharray: circumference,
          }}
        />
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={score <= 30 ? "hsl(var(--success))" : score <= 60 ? "hsl(var(--warning))" : "hsl(var(--danger))"} />
            <stop offset="100%" stopColor={score <= 30 ? "hsl(var(--accent))" : score <= 60 ? "hsl(var(--warning) / 0.7)" : "hsl(var(--warning))"} />
          </linearGradient>
        </defs>
      </svg>
      
      {/* Center content */}
      <div className="flex flex-col items-center justify-center z-10">
        <motion.span
          className={cn("font-display font-bold", sizes[size].text, getColor())}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          {score}%
        </motion.span>
        <motion.span
          className={cn("font-medium text-muted-foreground uppercase tracking-wider", sizes[size].label)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Risque {getLabel()}
        </motion.span>
      </div>
      {/* Glow effect */}
      <div className={cn(
        "absolute inset-0 rounded-full blur-xl opacity-20",
        `bg-gradient-to-br ${getGradient()}`
      )} />
    </div>
  );
};