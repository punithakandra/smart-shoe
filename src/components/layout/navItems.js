import { Activity, BookOpen, Box, BrainCircuit, Home } from "lucide-react";

export const NAV_ITEMS = [
  { to: "/", label: "Overview", icon: Home },
  { to: "/twin", label: "Twin lab", icon: Box },
  { to: "/monitor", label: "Monitor", icon: Activity },
  { to: "/analysis", label: "Analysis", icon: BrainCircuit },
  { to: "/case-study", label: "Case study", icon: BookOpen },
];