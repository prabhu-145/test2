import React, { useEffect, useState } from "react";
import { ServiceEstimate, useCalculatePrice, useListServices } from "@workspace/api-client-react";
import { useCalculator } from "@/lib/calculator-context";
import { getServiceIcon } from "@/lib/icon-map";
import { Trash2, Settings2, Loader2, ChevronDown, ChevronUp } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { motion } from "framer-motion";

export function EstimateCard({ estimate }: { estimate: ServiceEstimate }) {
  const { updateEstimate, removeEstimate } = useCalculator();
  const { data: services } = useListServices();
  const { mutate: calcPrice, isPending } = useCalculatePrice();
  
  const [isOpen, setIsOpen] = useState(true);
  
  // Local state for debouncing inputs
  const [localConfig, setLocalConfig] = useState(estimate.config);

  const serviceSchema = services?.find(s => s.id === estimate.serviceId);

  // Trigger calculation when config changes (debounced)
  useEffect(() => {
    const timer = setTimeout(() => {
      // Only call API if config actually changed relative to what is in the main context
      if (JSON.stringify(localConfig) !== JSON.stringify(estimate.config)) {
        calcPrice(
          { data: { serviceId: estimate.serviceId, config: localConfig } },
          {
            onSuccess: (result) => {
              updateEstimate(estimate.id, {
                config: localConfig,
                hourlyRate: result.hourlyRate,
                monthlyRate: result.monthlyRate,
                breakdown: result.breakdown
              });
            }
          }
        );
      }
    }, 500);
    
    return () => clearTimeout(timer);
  }, [localConfig, estimate.serviceId, calcPrice, updateEstimate, estimate.id, estimate.config]);

  // Initial calculation if cost is 0 and we haven't modified it yet
  useEffect(() => {
    if (estimate.monthlyRate === 0 && Object.keys(estimate.config).length > 0) {
      calcPrice(
        { data: { serviceId: estimate.serviceId, config: estimate.config } },
        {
          onSuccess: (result) => {
            updateEstimate(estimate.id, {
              hourlyRate: result.hourlyRate,
              monthlyRate: result.monthlyRate,
              breakdown: result.breakdown
            });
          }
        }
      );
    }
  }, []); // Run once on mount if cost is 0

  const handleConfigChange = (key: string, value: any) => {
    setLocalConfig(prev => ({ ...prev, [key]: value }));
  };

  if (!serviceSchema) return null;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300">
        <Collapsible open={isOpen} onOpenChange={setIsOpen}>
          <div className="bg-card">
            <div className="flex items-center justify-between p-4 border-b border-border/40">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/5 text-primary rounded-lg border border-primary/10">
                  {getServiceIcon(serviceSchema.icon, "h-5 w-5")}
                </div>
                <div>
                  <h3 className="font-display font-semibold text-lg leading-tight flex items-center gap-2">
                    {estimate.serviceName}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-0.5">{serviceSchema.category}</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Monthly</div>
                  <div className="font-display font-bold text-xl text-primary flex items-center gap-2">
                    ${estimate.monthlyRate.toFixed(2)}
                    {isPending && <Loader2 className="h-3 w-3 animate-spin text-muted-foreground" />}
                  </div>
                </div>
                <div className="h-10 w-px bg-border mx-1 hidden sm:block"></div>
                <div className="flex items-center gap-1">
                  <CollapsibleTrigger asChild>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
                      {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                    </Button>
                  </CollapsibleTrigger>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-8 w-8 text-destructive hover:text-destructive hover:bg-destructive/10 rounded-full"
                    onClick={() => removeEstimate(estimate.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
          
          <CollapsibleContent>
            <CardContent className="p-5 bg-secondary/30 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="flex items-center gap-2 font-medium text-sm text-foreground mb-4">
                  <Settings2 className="h-4 w-4 text-muted-foreground" />
                  Configuration
                </h4>
                {serviceSchema.fields.map(field => (
                  <div key={field.id} className="grid gap-2">
                    <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                      {field.label} {field.unit && `(${field.unit})`}
                    </Label>
                    
                    {field.type === 'select' && field.options && (
                      <Select 
                        value={localConfig[field.id] as string || field.defaultValue}
                        onValueChange={(val) => handleConfigChange(field.id, val)}
                      >
                        <SelectTrigger className="bg-background">
                          <SelectValue placeholder="Select..." />
                        </SelectTrigger>
                        <SelectContent>
                          {field.options.map(opt => (
                            <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                    
                    {field.type === 'number' && (
                      <Input 
                        type="number" 
                        min={field.min} 
                        max={field.max}
                        value={localConfig[field.id] as number || 0}
                        onChange={(e) => handleConfigChange(field.id, parseFloat(e.target.value))}
                        className="bg-background font-mono"
                      />
                    )}

                    {field.type === 'text' && (
                      <Input 
                        type="text" 
                        value={localConfig[field.id] as string || ''}
                        onChange={(e) => handleConfigChange(field.id, e.target.value)}
                        className="bg-background"
                      />
                    )}
                  </div>
                ))}
              </div>
              
              <div className="bg-background rounded-xl p-4 border border-border/50 shadow-sm">
                <h4 className="font-medium text-sm text-foreground mb-4 pb-2 border-b">Cost Breakdown</h4>
                {estimate.breakdown && estimate.breakdown.length > 0 ? (
                  <div className="space-y-3">
                    {estimate.breakdown.map((item, idx) => (
                      <div key={idx} className="flex justify-between text-sm">
                        <span className="text-muted-foreground">{item.label}</span>
                        <span className="font-medium font-mono">${item.cost.toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="pt-3 mt-3 border-t flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="font-mono text-primary">${estimate.monthlyRate.toFixed(2)} / mo</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground text-center py-6">
                    {isPending ? "Calculating..." : "Update configuration to see breakdown"}
                  </div>
                )}
              </div>
            </CardContent>
          </CollapsibleContent>
        </Collapsible>
      </Card>
    </motion.div>
  );
}
