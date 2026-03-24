import React, { useState, useMemo } from "react";
import { useListServices } from "@workspace/api-client-react";
import { useCalculator } from "@/lib/calculator-context";
import { getServiceIcon } from "@/lib/icon-map";
import { Search, Plus, Minus, Loader2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";

export function Sidebar() {
  const { data: services, isLoading } = useListServices();
  const { addEstimate } = useCalculator();
  const [searchTerm, setSearchTerm] = useState("");
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  const getQty = (id: string) => quantities[id] ?? 1;

  const setQty = (id: string, val: number) => {
    setQuantities(prev => ({ ...prev, [id]: Math.max(1, Math.min(99, val)) }));
  };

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

  const handleAdd = (service: { id: string } & Parameters<typeof addEstimate>[0]) => {
    const count = getQty(service.id);
    for (let i = 0; i < count; i++) {
      addEstimate(service);
    }
  };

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
                {items.map(service => {
                  const qty = getQty(service.id);
                  return (
                    <div
                      key={service.id}
                      className="flex items-center gap-2 p-3 rounded-xl bg-sidebar-accent/40 border border-sidebar-border/50 hover:bg-sidebar-accent hover:border-sidebar-ring/50 transition-all group"
                    >
                      <div className="p-2 rounded-lg bg-sidebar bg-opacity-50 text-sidebar-primary group-hover:bg-sidebar-primary group-hover:text-sidebar-primary-foreground transition-colors shadow-sm shrink-0">
                        {getServiceIcon(service.icon, "h-4 w-4")}
                      </div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate text-sidebar-foreground">{service.name}</h4>
                        <p className="text-xs text-sidebar-foreground/60 line-clamp-1 mt-0.5">{service.description}</p>
                      </div>

                      <div className="flex items-center gap-0.5 shrink-0 ml-1">
                        <button
                          onClick={(e) => { e.stopPropagation(); setQty(service.id, qty - 1); }}
                          className="w-5 h-5 rounded flex items-center justify-center text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-border/40 transition-colors"
                          title="Decrease"
                        >
                          <Minus className="h-2.5 w-2.5" />
                        </button>

                        <input
                          type="number"
                          min={1}
                          max={99}
                          value={qty}
                          onClick={(e) => e.stopPropagation()}
                          onChange={(e) => setQty(service.id, parseInt(e.target.value) || 1)}
                          className="w-7 text-center text-xs font-bold bg-sidebar border border-sidebar-border/60 rounded text-sidebar-foreground focus:outline-none focus:ring-1 focus:ring-sidebar-ring py-0.5 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        />

                        <button
                          onClick={(e) => { e.stopPropagation(); setQty(service.id, qty + 1); }}
                          className="w-5 h-5 rounded flex items-center justify-center text-sidebar-foreground/50 hover:text-sidebar-foreground hover:bg-sidebar-border/40 transition-colors"
                          title="Increase"
                        >
                          <Plus className="h-2.5 w-2.5" />
                        </button>

                        <button
                          onClick={() => handleAdd(service)}
                          className="ml-1 w-7 h-7 rounded-lg flex items-center justify-center bg-sidebar-primary text-sidebar-primary-foreground hover:opacity-90 transition-opacity"
                          title={`Add ${qty} × ${service.name}`}
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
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
