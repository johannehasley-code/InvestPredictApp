// "use client";

// import * as React from "react";
// import { cn } from "@/lib/utils";
// import { ChevronDown } from "lucide-react";

// interface SelectContextType {
//   value: string;
//   setValue: (value: string) => void;
// }

// const SelectContext = React.createContext<SelectContextType | null>(null);

// // --- ROOT ---
// export const Select = ({
//   children,
//   onValueChange,
// }: {
//   children: React.ReactNode;
//   onValueChange: (value: string) => void;
// }) => {
//   const [value, setValue] = React.useState("");

//   const handleChange = (val: string) => {
//     setValue(val);
//     onValueChange(val);
//   };

//   return (
//     <SelectContext.Provider value={{ value, setValue: handleChange }}>
//       <div className="relative">{children}</div>
//     </SelectContext.Provider>
//   );
// };

// // --- TRIGGER ---
// export const SelectTrigger = ({
//   children,
//   className,
// }: {
//   children: React.ReactNode;
//   className?: string;
// }) => {
//   const [open, setOpen] = React.useState(false);

//   return (
//     <div className="relative">
//       <button
//         type="button"
//         onClick={() => setOpen(!open)}
//         className={cn(
//           "flex h-10 w-full items-center justify-between rounded-lg border border-border/50 bg-secondary/50 px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary",
//           className
//         )}
//       >
//         {children}
//         <ChevronDown className="w-4 h-4 opacity-50" />
//       </button>

//       {open && (
//         <div className="absolute z-50 mt-2 w-full rounded-lg border border-border/50 bg-card shadow-lg backdrop-blur-xl">
//           {children}
//         </div>
//       )}
//     </div>
//   );
// };

// // --- VALUE ---
// export const SelectValue = ({ placeholder }: { placeholder: string }) => {
//   const context = React.useContext(SelectContext);
//   if (!context) return null;
//   return <span className="text-muted-foreground">{context.value || placeholder}</span>;
// };

// // --- CONTENT ---
// export const SelectContent = ({ children }: { children: React.ReactNode }) => {
//   return <div className="p-1">{children}</div>;
// };

// // --- ITEM ---
// export const SelectItem = ({
//   value,
//   children,
//   onClick,
// }: {
//   value: string;
//   children: React.ReactNode;
//   onClick?: () => void;
// }) => {
//   const context = React.useContext(SelectContext);
//   if (!context) return null;

//   return (
//     <div
//       onClick={() => {
//         context.setValue(value);
//         onClick?.();
//       }}
//       className="cursor-pointer px-3 py-2 text-sm rounded-md hover:bg-secondary transition-colors"
//     >
//       {children}
//     </div>
//   );
// };

"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

// CONTEXTE GLOBAL DU SELECT
interface SelectContextType {
  value: string;
  setValue: (val: string) => void;
}

const SelectContext = React.createContext<SelectContextType | null>(null);

interface SelectProps {
  children: React.ReactNode;
  onValueChange: (val: string) => void;
}

export const Select = ({ children, onValueChange }: SelectProps) => {
  const [value, setValue] = React.useState("");

  const handleChange = (val: string) => {
    setValue(val);
    onValueChange(val);
  };

  return (
    <SelectContext.Provider value={{ value, setValue: handleChange }}>
      <div className="relative">{children}</div>
    </SelectContext.Provider>
  );
};

// TRIGGER
interface SelectTriggerProps {
  children: React.ReactNode;
  className?: string;
}

export const SelectTrigger = ({ children, className }: SelectTriggerProps) => {
  return (
    <div>{children}</div>
  );
};

// VALUE
interface SelectValueProps {
  placeholder: string;
}

export const SelectValue = ({ placeholder }: SelectValueProps) => {
  const context = React.useContext(SelectContext);
  if (!context) return null;

  return (
    <span className={cn("text-foreground")}>
      {context.value || placeholder}
    </span>
  );
};

// CONTENT
interface SelectContentProps {
  children: React.ReactNode;
}

export const SelectContent = ({ children }: SelectContentProps) => {
  return (
    <div className="absolute mt-1 w-full rounded-lg border border-border/50 bg-card shadow-lg backdrop-blur-xl z-50">
      {children}
    </div>
  );
};

// ITEM
interface SelectItemProps {
  value: string;
  children: React.ReactNode;
}

export const SelectItem = ({ value, children }: SelectItemProps) => {
  const context = React.useContext(SelectContext);
  if (!context) return null;

  return (
    <div
      onClick={() => context.setValue(value)}
      className="cursor-pointer px-3 py-2 text-sm rounded-md hover:bg-secondary transition-colors"
    >
      {children}
    </div>
  );
};