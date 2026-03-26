// import { motion } from "framer-motion";
// import { LucideIcon } from "lucide-react";
// import { cn } from "@/lib/utils";
// interface StatCardProps {
//   title: string;
//   value: string;
//   change?: string;
//   changeType?: "positive" | "negative" | "neutral";
//   icon: LucideIcon;
//   delay?: number;
// }
// export const StatCard = ({ title, value, change, changeType = "neutral", icon: Icon, delay = 0 }: StatCardProps) => {
//   return (
//     <motion.div
//       className="glass rounded-xl p-6 hover:border-primary/30 transition-all duration-300 group"
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ delay, duration: 0.5 }}
//       whileHover={{ y: -4 }}
//     >
//       <div className="flex items-start justify-between">
//         <div className="space-y-2">
//           <p className="text-sm text-muted-foreground font-medium">{title}</p>
//           <p className="text-2xl font-display font-bold">{value}</p>
//           {change && (
//             <p className={cn(
//               "text-sm font-medium",
//               changeType === "positive" && "text-success",
//               changeType === "negative" && "text-danger",
//               changeType === "neutral" && "text-muted-foreground"
//             )}>
//               {change}
//             </p>
//           )}
//         </div>
//         <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
//           <Icon className="w-6 h-6 text-primary" />
//         </div>
//       </div>
//     </motion.div>
//   );
// };

import * as React from "react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ElementType;
  delay?: number;
}

export const StatCard = ({ title, value, change, changeType, icon: Icon, delay = 0 }: StatCardProps) => {
  const color = changeType === "positive" ? "text-green-500" 
              : changeType === "negative" ? "text-red-500"
              : "text-muted-foreground";

  return (
    <div
      className="glass rounded-2xl p-6 flex flex-col gap-2"
      style={{ animationDelay: `${delay}s`, animationName: "fadeIn", animationDuration: "0.5s", animationFillMode: "forwards", opacity: 0 }}
    >
      <div className="flex items-center gap-3">
        <div className="p-2 rounded-lg bg-primary/10">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <h3 className="text-sm text-muted-foreground">{title}</h3>
      </div>
      <p className="text-2xl font-bold">{value}</p>
      {change && <p className={cn("text-sm", color)}>{change}</p>}
    </div>
  );
};