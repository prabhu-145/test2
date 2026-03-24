import React from "react";
import { Sidebar } from "@/components/calculator/Sidebar";
import { EstimateCard } from "@/components/calculator/EstimateCard";
import { CostSummary } from "@/components/calculator/CostSummary";
import { useCalculator } from "@/lib/calculator-context";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AnimatePresence } from "framer-motion";
import { PlusCircle } from "lucide-react";

export default function Dashboard() {
  const { estimates } = useCalculator();

  return (
    <div className="flex h-[calc(100vh-4rem)] w-full overflow-hidden bg-background">
      <Sidebar />
      
      <main className="flex-1 bg-secondary/20 relative">
        <ScrollArea className="h-full">
          <div className="max-w-4xl mx-auto p-6 md:p-8">
            <div className="mb-8">
              <h1 className="text-3xl font-display font-bold text-foreground">Current Estimate</h1>
              <p className="text-muted-foreground mt-2">Add services from the catalog to build your architecture cost model.</p>
            </div>
            
            {estimates.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-16 text-center border-2 border-dashed border-border rounded-2xl bg-card">
                <div className="w-16 h-16 bg-primary/5 rounded-full flex items-center justify-center mb-4 text-primary">
                  <PlusCircle className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-semibold mb-2">No services added yet</h2>
                <p className="text-muted-foreground max-w-sm">
                  Select a cloud service from the left catalog to start building your pricing estimate.
                </p>
              </div>
            ) : (
              <div className="space-y-6 pb-20">
                <AnimatePresence>
                  {estimates.map(estimate => (
                    <EstimateCard key={estimate.id} estimate={estimate} />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </ScrollArea>
      </main>

      <CostSummary />
    </div>
  );
}
