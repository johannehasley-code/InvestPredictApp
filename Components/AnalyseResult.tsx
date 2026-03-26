import { motion } from "framer-motion";
import { RiskMeter } from "./RiskMeter";
import { CheckCircle, AlertTriangle, XCircle, TrendingUp, Shield, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
interface AnalysisResultProps {
  riskScore: number;
  profitability: number;
  recommendations: string[];
}
export const AnalysisResult = ({ riskScore, profitability, recommendations }: AnalysisResultProps) => {
  const getOverallStatus = () => {
    if (riskScore <= 30 && profitability >= 70) return { icon: CheckCircle, label: "Recommandé", color: "text-success" };
    if (riskScore <= 60 || profitability >= 50) return { icon: AlertTriangle, label: "À considérer", color: "text-warning" };
    return { icon: XCircle, label: "Non recommandé", color: "text-danger" };
  };
  const status = getOverallStatus();
  const StatusIcon = status.icon;
  return (
    <motion.div
      className="glass rounded-2xl p-8 space-y-8"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">Résultats de l'analyse</h2>
        <motion.div
          className={cn("flex items-center gap-2 px-4 py-2 rounded-full glass", status.color)}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
        >
          <StatusIcon className="w-5 h-5" />
          <span className="font-medium">{status.label}</span>
        </motion.div>
      </div>
      {/* Risk Meter */}
      <div className="flex flex-col lg:flex-row items-center justify-around gap-8">
        <div className="text-center">
          <RiskMeter score={riskScore} size="lg" />
          <p className="mt-4 text-muted-foreground">Score de risque global</p>
        </div>
        <div className="h-px lg:h-32 w-32 lg:w-px bg-border/50" />
        <div className="text-center">
          <motion.div
            className="relative w-48 h-48 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <div className="absolute inset-0 rounded-full bg-gradient-to-br from-success/20 to-accent/20 blur-xl" />
            <div className="relative">
              <span className="text-5xl font-display font-bold text-success">{profitability}%</span>
              <p className="mt-2 text-sm text-muted-foreground uppercase tracking-wider">Rentabilité estimée</p>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div
          className="p-4 rounded-xl bg-secondary/30 border border-border/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex items-center gap-3">
            <TrendingUp className="w-5 h-5 text-primary" />
            <div>
              <p className="text-sm text-muted-foreground">ROI Projeté</p>
              <p className="text-lg font-semibold">+{(profitability * 1.2).toFixed(1)}%</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="p-4 rounded-xl bg-secondary/30 border border-border/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-accent" />
            <div>
              <p className="text-sm text-muted-foreground">Volatilité</p>
              <p className="text-lg font-semibold">{riskScore < 40 ? "Faible" : riskScore < 70 ? "Moyenne" : "Élevée"}</p>
            </div>
          </div>
        </motion.div>
        <motion.div
          className="p-4 rounded-xl bg-secondary/30 border border-border/30"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-warning" />
            <div>
              <p className="text-sm text-muted-foreground">Horizon optimal</p>
              <p className="text-lg font-semibold">3-5 ans</p>
            </div>
          </div>
        </motion.div>
      </div>
      {/* Recommendations */}
      <motion.div
        className="space-y-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
      >
        <h3 className="text-lg font-display font-semibold">Recommandations</h3>
        <ul className="space-y-2">
          {recommendations.map((rec, index) => (
            <motion.li
              key={index}
              className="flex items-start gap-3 p-3 rounded-lg bg-secondary/20"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1 + index * 0.1 }}
            >
              <div className="w-2 h-2 mt-2 rounded-full bg-primary" />
              <span className="text-muted-foreground">{rec}</span>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  );
};
