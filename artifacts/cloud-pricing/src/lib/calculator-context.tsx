import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { ServiceEstimate, CloudService, Project } from "@workspace/api-client-react";
import { v4 as uuidv4 } from "uuid";

interface CalculatorState {
  currentProject: Project | null;
  estimates: ServiceEstimate[];
  totalMonthly: number;
  totalHourly: number;
  addEstimate: (service: CloudService) => void;
  updateEstimate: (id: string, updates: Partial<ServiceEstimate>) => void;
  removeEstimate: (id: string) => void;
  clearEstimates: () => void;
  loadProject: (project: Project) => void;
  setProjectContext: (project: Project | null) => void;
}

const CalculatorContext = createContext<CalculatorState | undefined>(undefined);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [estimates, setEstimates] = useState<ServiceEstimate[]>([]);

  const totalMonthly = estimates.reduce((sum, est) => sum + (est.monthlyRate || 0), 0);
  const totalHourly = estimates.reduce((sum, est) => sum + (est.hourlyRate || 0), 0);

  const addEstimate = (service: CloudService) => {
    // Generate initial config with default values
    const initialConfig: Record<string, any> = {};
    service.fields.forEach(f => {
      initialConfig[f.id] = f.defaultValue !== undefined ? f.defaultValue : 
        (f.type === 'number' ? (f.min || 0) : '');
    });

    const newEstimate: ServiceEstimate = {
      id: uuidv4(), // Temporary client-side ID
      serviceId: service.id,
      serviceName: service.name,
      config: initialConfig,
      hourlyRate: 0,
      monthlyRate: 0,
      breakdown: []
    };
    
    setEstimates(prev => [...prev, newEstimate]);
  };

  const updateEstimate = (id: string, updates: Partial<ServiceEstimate>) => {
    setEstimates(prev => prev.map(est => est.id === id ? { ...est, ...updates } : est));
  };

  const removeEstimate = (id: string) => {
    setEstimates(prev => prev.filter(est => est.id !== id));
  };

  const clearEstimates = () => {
    setEstimates([]);
    setCurrentProject(null);
  };

  const loadProject = (project: Project) => {
    setCurrentProject(project);
    // Project estimates should already have their valid IDs and configs
    setEstimates(project.estimates || []);
  };

  const setProjectContext = (project: Project | null) => {
    setCurrentProject(project);
  }

  return (
    <CalculatorContext.Provider
      value={{
        currentProject,
        estimates,
        totalMonthly,
        totalHourly,
        addEstimate,
        updateEstimate,
        removeEstimate,
        clearEstimates,
        loadProject,
        setProjectContext
      }}
    >
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator() {
  const context = useContext(CalculatorContext);
  if (!context) {
    throw new Error("useCalculator must be used within a CalculatorProvider");
  }
  return context;
}
