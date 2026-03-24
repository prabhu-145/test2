import React, { useState, useMemo } from "react";
import { useListServices } from "@workspace/api-client-react";
import { useCalculator } from "@/lib/calculator-context";
import { getServiceIcon } from "@/lib/icon-map";
import { Search, Plus, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function Sidebar() {
  const { data: services, isLoading } = useListServices();
  const { addEstimate } = useCalculator();
  const [searchTerm, setSearchTerm] = useState("");

  const groupedServices = useMemo(() => {
    if (!services) return {};
    
    const filtered = services.filter(s => 
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
      s.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const groups: Record<string, typeof services> = {};
    filtered.forEach(s => {
      if (!groups[s.category]) groups[s.category] = [];
      groups[s.category].push(s);
    });
    
    return groups;
  }, [services, searchTerm]);

  return (
    <div className="w-80 border-r bg-sidebar text-sidebar-foreground flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-4 border-b border-sidebar-border/50">
        <h2 className="font-display font-semibold mb-3 text-sidebar-foreground/90">Service Catalog</h2>
        <div className="relative">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-sidebar-foreground/50" />
          <Input 
            placeholder="Find services..." 
            className="pl-9 bg-sidebar-accent border-none text-sidebar-foreground placeholder:text-sidebar-foreground/50 focus-visible:ring-sidebar-ring"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-4 space-y-6">
          {isLoading && (
            <div className="flex justify-center p-8 text-sidebar-foreground/50">
              <Loader2 className="h-6 w-6 animate-spin" />
            </div>
          )}
          
          {!isLoading && Object.entries(groupedServices).map(([category, items]) => (
            <div key={category} className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="outline" className="text-[10px] uppercase tracking-wider font-semibold border-sidebar-border text-sidebar-foreground/70 bg-sidebar-accent/50">
                  {category}
                </Badge>
              </div>
              <div className="grid gap-2">
                {items.map(service => (
                  <button
                    key={service.id}
                    onClick={() => addEstimate(service)}
                    className="flex items-start gap-3 p-3 text-left rounded-xl bg-sidebar-accent/40 border border-sidebar-border/50 hover:bg-sidebar-accent hover:border-sidebar-ring/50 transition-all group"
                  >
                    <div className="p-2 rounded-lg bg-sidebar bg-opacity-50 text-sidebar-primary group-hover:bg-sidebar-primary group-hover:text-sidebar-primary-foreground transition-colors shadow-sm">
                      {getServiceIcon(service.icon, "h-4 w-4")}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm truncate text-sidebar-foreground">{service.name}</h4>
                      <p className="text-xs text-sidebar-foreground/60 line-clamp-1 mt-0.5">{service.description}</p>
                    </div>
                    <Plus className="h-4 w-4 text-sidebar-foreground/30 group-hover:text-sidebar-foreground self-center opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          {!isLoading && Object.keys(groupedServices).length === 0 && (
            <div className="text-center p-6 text-sidebar-foreground/50 text-sm">
              No services found matching "{searchTerm}"
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
