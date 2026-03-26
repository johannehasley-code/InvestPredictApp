// import { motion } from "framer-motion";
// import { BarChart3, Bell, Settings, User } from "lucide-react";
// import { Button } from "@/Components/button";
// export const Header = () => {
//   return (
//     <motion.header
//       className="glass sticky top-0 z-50 border-b border-border/30"
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       <div className="container mx-auto px-6 py-4 flex items-center justify-between">
//         <div className="flex items-center gap-3">
//           <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent">
//             <BarChart3 className="w-6 h-6 text-primary-foreground" />
//           </div>
//           <div>
//             <h1 className="text-xl font-display font-bold gradient-text">InvestPredict</h1>
//             <p className="text-xs text-muted-foreground">Analyse de risque intelligente</p>
//           </div>
//         </div>
//         <nav className="hidden md:flex items-center gap-8">
//           <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
//             Dashboard
//           </a>
//           <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
//             Portefeuille
//           </a>
//           <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
//             Historique
//           </a>
//           <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
//             Rapports
//           </a>
//         </nav>
//         <div className="flex items-center gap-2">
//           <Button variant="ghost" size="icon">
//             <Bell className="w-5 h-5" />
//           </Button>
//           <Button variant="ghost" size="icon">
//             <Settings className="w-5 h-5" />
//           </Button>
//           <Button variant="glass" size="icon" className="ml-2">
//             <User className="w-5 h-5" />
//           </Button>
//         </div>
//       </div>
//     </motion.header>
'use client';
import { motion } from "framer-motion";
import { BarChart3, Bell, Settings, User } from "lucide-react";
import Button from "@/Components/button";

 const Header = () => {
  return (
    <motion.header
      className="glass sticky top-0 z-50 border-b border-border/30"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-primary to-accent">
            <BarChart3 className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-display font-bold gradient-text">InvestPredict</h1>
            <p className="text-xs text-muted-foreground">Analyse de risque intelligente</p>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Dashboard
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Portefeuille
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Historique
          </a>
          <a href="#" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
            Rapports
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon">
            <Bell className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon">
            <Settings className="w-5 h-5" />
          </Button>
          <Button variant="glass" size="icon" className="ml-2">
            <User className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
};
export default Header;