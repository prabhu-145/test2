import { 
  Server, Database, HardDrive, Network, Shield, Zap, PieChart, Bot, 
  Cloud, Box, Globe, Lock, Code, Activity, Cpu
} from "lucide-react";
import React from "react";

export function getServiceIcon(iconName: string, className?: string) {
  const icons: Record<string, React.ElementType> = {
    "Server": Server,
    "Database": Database,
    "HardDrive": HardDrive,
    "Network": Network,
    "Shield": Shield,
    "Zap": Zap,
    "PieChart": PieChart,
    "Bot": Bot,
    "Cloud": Cloud,
    "Box": Box,
    "Globe": Globe,
    "Lock": Lock,
    "Code": Code,
    "Activity": Activity,
    "Cpu": Cpu
  };

  const IconComponent = icons[iconName] || Cloud;
  return <IconComponent className={className} />;
}
