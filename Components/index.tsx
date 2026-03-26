import React from 'react'
import AnalyseResult from "@/Components/AnalyseResult";

import { PerformanceChart } from "@/Components/PerformanceChart";
import { StatCard } from "@/Components/StatCard";
import { Target } from "lucide-react";
function index() {
  return (
    <div><StatCard
  title="Analyses ce mois"
  value="127"
  change="+23% vs mois dernier"
  changeType="positive"
  icon={Target}
  delay={0.1}
/>

<PerformanceChart />

<AnalyseResult {...AnalyseResult} /></div>
  )
}

export default index