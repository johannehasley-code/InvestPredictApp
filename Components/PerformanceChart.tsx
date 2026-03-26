// 'use client';
// import { motion } from "framer-motion";
// import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
// import { TrendingUp } from "lucide-react";
// const data = [
//   { month: "Jan", value: 4000, prediction: 4200 },
//   { month: "Fév", value: 3000, prediction: 3400 },
//   { month: "Mar", value: 5000, prediction: 4800 },
//   { month: "Avr", value: 4500, prediction: 5200 },
//   { month: "Mai", value: 6000, prediction: 5800 },
//   { month: "Jun", value: 5500, prediction: 6200 },
//   { month: "Jul", value: 7000, prediction: 6800 },
//   { month: "Aoû", value: 6500, prediction: 7200 },
//   { month: "Sep", value: 8000, prediction: 7800 },
//   { month: "Oct", value: 7500, prediction: 8400 },
//   { month: "Nov", value: 9000, prediction: 8800 },
//   { month: "Déc", value: 8500, prediction: 9500 },
// ];
// const CustomTooltip = ({ active, payload, label }: any) => {
//   if (active && payload && payload.length) {
//     return (
//       <div className="glass rounded-lg p-3 border border-border/50">
//         <p className="text-sm font-medium text-foreground">{label}</p>
//         <p className="text-sm text-primary">
//           Réel: {payload[0].value.toLocaleString()}€
//         </p>
//         <p className="text-sm text-accent">
//           Prédit: {payload[1].value.toLocaleString()}€
//         </p>
//       </div>
//     );
//   }
//   return null;
// };
// export const PerformanceChart = () => {
//   return (
//     <motion.div
//       className="glass rounded-2xl p-6"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay: 0.3, duration: 0.5 }}
//     >
//       <div className="flex items-center justify-between mb-6">
//         <div className="flex items-center gap-3">
//           <div className="p-2 rounded-lg bg-primary/10">
//             <TrendingUp className="w-5 h-5 text-primary" />
//           </div>
//           <div>
//             <h3 className="text-lg font-display font-semibold">Performance historique</h3>
//             <p className="text-sm text-muted-foreground">Comparaison prédictions vs réalité</p>
//           </div>
//         </div>
//         <div className="flex items-center gap-4">
//           <div className="flex items-center gap-2">
//             <div className="w-3 h-3 rounded-full bg-primary" />
//             <span className="text-xs text-muted-foreground">Réel</span>
//           </div>
//           <div className="flex items-center gap-2">
//             <div className="w-3 h-3 rounded-full bg-accent" />
//             <span className="text-xs text-muted-foreground">Prédit</span>
//           </div>
//         </div>
//       </div>
//       <div className="h-[300px] w-full">
//         <ResponsiveContainer width="100%" height="100%">
//           <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
//             <defs>
//               <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
//                 <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
//               </linearGradient>
//               <linearGradient id="colorPrediction" x1="0" y1="0" x2="0" y2="1">
//                 <stop offset="5%" stopColor="hsl(173, 80%, 40%)" stopOpacity={0.3} />
//                 <stop offset="95%" stopColor="hsl(173, 80%, 40%)" stopOpacity={0} />
//               </linearGradient>
//             </defs>
//             <XAxis 
//               dataKey="month" 
//               axisLine={false}
//               tickLine={false}
//               tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
//             />
//             <YAxis 
//               axisLine={false}
//               tickLine={false}
//               tick={{ fill: 'hsl(215, 20%, 65%)', fontSize: 12 }}
//               tickFormatter={(value) => `${value / 1000}k`}
//             />
//             <Tooltip content={<CustomTooltip />} />
//             <Area
//               type="monotone"
//               dataKey="value"
//               stroke="hsl(217, 91%, 60%)"
//               strokeWidth={2}
//               fill="url(#colorValue)"
//             />
//             <Area
//               type="monotone"
//               dataKey="prediction"
//               stroke="hsl(173, 80%, 40%)"
//               strokeWidth={2}
//               strokeDasharray="5 5"
//               fill="url(#colorPrediction)"
//             />
//           </AreaChart>
//         </ResponsiveContainer>
//       </div>
//     </motion.div>
//   );
// };

"use client";

import * as React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const mockData = [
  { month: "Jan", réel: 2000, prédit: 2100 },
  { month: "Fév", réel: 2500, prédit: 2450 },
  { month: "Mar", réel: 3000, prédit: 3100 },
  { month: "Avr", réel: 3500, prédit: 3400 },
  { month: "Mai", réel: 4000, prédit: 3950 },
  { month: "Juin", réel: 4500, prédit: 4600 },
  { month: "Juil", réel: 5000, prédit: 4950 },
  { month: "Aoû", réel: 5500, prédit: 5600 },
  { month: "Sep", réel: 6000, prédit: 5900 },
  { month: "Oct", réel: 6500, prédit: 6550 },
  { month: "Nov", réel: 7000, prédit: 7050 },
  { month: "Déc", réel: 7500, prédit: 7600 },
];

export const PerformanceChart = () => {
  return (
    <div className="glass rounded-2xl p-6 h-72">
      <h3 className="text-lg font-semibold mb-4">Performance historique</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={mockData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2c2f3a" />
          <XAxis dataKey="month" stroke="#9ca3af" />
          <YAxis stroke="#9ca3af" />
          <Tooltip contentStyle={{ backgroundColor: "#1f2029", border: "none" }} />
          <Legend wrapperStyle={{ color: "#9ca3af" }} />
          <Line type="monotone" dataKey="réel" stroke="#4ade80" strokeWidth={2} dot />
          <Line type="monotone" dataKey="prédit" stroke="#22d3ee" strokeWidth={2} dot strokeDasharray="5 5" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};