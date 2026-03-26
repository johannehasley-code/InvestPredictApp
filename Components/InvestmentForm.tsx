'use client';
import { useState } from "react";
import { motion } from "framer-motion";
import  Button  from "@/Components/button";
import { Input } from "@/Components/input";
import { Label } from "@/Components/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/Components/select";
import { Calculator, TrendingUp, ChevronDown} from "lucide-react";
interface InvestmentFormProps {
  onAnalyze: (data: InvestmentData) => void;
  isLoading?: boolean;
}
export interface InvestmentData {
  amount: number;
  sector: string;
  duration: string;
  riskTolerance: string;
}
export const InvestmentForm = ({ onAnalyze, isLoading }: InvestmentFormProps) => {
  const [formData, setFormData] = useState<InvestmentData>({
    amount: 10000,
    sector: "",
    duration: "",
    riskTolerance: "",
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze(formData);
  };
  return (
    <motion.form
      onSubmit={handleSubmit}
      className="glass rounded-2xl p-8 space-y-6"
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 rounded-lg bg-primary/10">
          <Calculator className="w-5 h-5 text-primary" />
        </div>
        <h2 className="text-xl font-display font-semibold">Analyser un investissement</h2>
      </div>
      <div className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="amount">Montant de l'investissement (€)</Label>
          <Input
            id="amount"
            type="number"
            placeholder="10 000"
            value={formData.amount}
            onChange={(e) => setFormData({ ...formData, amount: Number(e.target.value) })}
            className="bg-secondary/50 border-border/50 focus:border-primary"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="sector">Secteur d'activité</Label>
          <Select onValueChange={(value) => setFormData({ ...formData, sector: value })}>
            <SelectTrigger className="bg-secondary/50 border-border/50">
              <SelectValue placeholder="Sélectionner un secteur" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="tech">Technologie</SelectItem>
              <SelectItem value="finance">Finance</SelectItem>
              <SelectItem value="sante">Santé</SelectItem>
              <SelectItem value="energie">Énergie</SelectItem>
              <SelectItem value="immobilier">Immobilier</SelectItem>
              <SelectItem value="consommation">Biens de consommation</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="duration">Durée de l'investissement</Label>
          <Select onValueChange={(value) => setFormData({ ...formData, sector: value })}>
  <SelectTrigger>
    <SelectValue placeholder="Sélectionner un secteur" />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="tech">Technologie</SelectItem>
    <SelectItem value="finance">Finance</SelectItem>
    <SelectItem value="sante">Santé</SelectItem>
    <SelectItem value="energie">Énergie</SelectItem>
  </SelectContent>
</Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="risk">Tolérance au risque</Label>
          <Select onValueChange={(value) => setFormData({ ...formData, riskTolerance: value })}>
            <SelectTrigger className="bg-secondary/50 border-border/50">
              <SelectValue placeholder="Votre profil de risque" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="conservateur">Conservateur</SelectItem>
              <SelectItem value="modere">Modéré</SelectItem>
              <SelectItem value="agressif">Agressif</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <Button 
        type="submit" 
        variant="gradient" 
        size="lg" 
        className="w-full mt-6"
        disabled={isLoading}
      >
        {isLoading ? (
          <span className="flex items-center gap-2">
            <motion.div
              className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            />
            Analyse en cours...
          </span>
        ) : (
          <span className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Analyser le risque
          </span>
        )}
      </Button>
    </motion.form>
  );
};