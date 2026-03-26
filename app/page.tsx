'use client';
import { useState } from "react";
import { motion } from "framer-motion";

import { StatCard } from "@/Components/StatCard";
import { InvestmentForm, InvestmentData } from "@/Components/InvestmentForm";
import { PerformanceChart } from "@/Components/PerformanceChart";
import { AnalysisResult } from "@/Components/AnalyseResult";
import { TrendingUp, Shield, Target, Wallet } from "lucide-react";
const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<{
    riskScore: number;
    profitability: number;
    recommendations: string[];
  } | null>(null);
  const handleAnalyze = async (data: InvestmentData) => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Generate mock analysis based on inputs
    const riskScore = Math.floor(Math.random() * 60) + 20;
    const profitability = Math.floor(Math.random() * 40) + 40;
    
    const recommendations = [
      "Diversifier le portefeuille avec des actifs à faible corrélation pour réduire le risque global.",
      `Le secteur ${data.sector || "sélectionné"} montre des signaux positifs sur le ${data.duration === "court" ? "court" : "moyen/long"} terme.`,
      "Considérer une allocation progressive plutôt qu'un investissement unique pour lisser la volatilité.",
      "Surveiller les indicateurs macroéconomiques clés comme les taux d'intérêt et l'inflation.",
    ];
    setAnalysisResult({ riskScore, profitability, recommendations });
    setIsLoading(false);
  };
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">Welcome to Your Blank App</h1>
        <p className="text-xl text-muted-foreground">Start building your amazing project here!</p>
    <div className="min-h-screen bg-background">
     
      
      {/* Background decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
      <main className="relative container mx-auto px-6 py-8 space-y-8">
        {/* Welcome Section */}
        <motion.div
          className="space-y-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl font-display font-bold">
            Bienvenue sur <span className="gradient-text">InvestPredict</span>
          </h1>
          <p className="text-muted-foreground text-lg">
            Analysez le potentiel de vos investissements avec notre IA prédictive
          </p>
        </motion.div>
        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Analyses ce mois"
            value="127"
            change="+23% vs mois dernier"
            changeType="positive"
            icon={Target}
            delay={0.1}
          />
          <StatCard
            title="Taux de précision"
            value="94.2%"
            change="+2.1% ce trimestre"
            changeType="positive"
            icon={TrendingUp}
            delay={0.2}
          />
          <StatCard
            title="Risque moyen"
            value="32%"
            change="Profil conservateur"
            changeType="neutral"
            icon={Shield}
            delay={0.3}
          />
          <StatCard
            title="Capital analysé"
            value="€2.4M"
            change="+€450k ce mois"
            changeType="positive"
            icon={Wallet}
            delay={0.4}
          />
        </div>
        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="space-y-8">
            <InvestmentForm onAnalyze={handleAnalyze} isLoading={isLoading} />
            <PerformanceChart />
          </div>
          {/* Right Column - Results */}
          <div>
            {analysisResult ? (
              <AnalysisResult {...analysisResult} />
            ) : (
              <motion.div
                className="glass rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <div className="w-24 h-24 rounded-full bg-secondary/50 flex items-center justify-center mb-6">
                  <TrendingUp className="w-12 h-12 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">
                  Prêt à analyser
                </h3>
                <p className="text-muted-foreground max-w-sm">
                  Remplissez le formulaire ci-contre pour obtenir une analyse détaillée 
                  du risque et du potentiel de rentabilité de votre investissement.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
    </div>
    </div>
  );
}
export default Index;