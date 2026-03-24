import React, { useMemo } from "react";
import { useCalculator } from "@/lib/calculator-context";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Card, CardContent } from "@/components/ui/card";

export function CostSummary() {
  const { estimates, totalMonthly, totalHourly } = useCalculator();

  const chartData = useMemo(() => {
    // Group by service name for the pie chart
    const groups: Record<string, number> = {};
    estimates.forEach(est => {
      groups[est.serviceName] = (groups[est.serviceName] || 0) + est.monthlyRate;
    });
    
    return Object.entries(groups)
      .map(([name, value]) => ({ name, value }))
      .filter(item => item.value > 0)
      .sort((a, b) => b.value - a.value);
  }, [estimates]);

  const COLORS = [
    'hsl(var(--chart-1))', 
    'hsl(var(--chart-2))', 
    'hsl(var(--chart-3))', 
    'hsl(var(--chart-4))', 
    'hsl(var(--chart-5))',
    'hsl(var(--primary))',
  ];

  if (estimates.length === 0) {
    return (
      <div className="w-96 border-l bg-background hidden lg:flex flex-col items-center justify-center p-8 text-center text-muted-foreground">
        <PieChart className="w-16 h-16 mb-4 text-muted/30" />
        <p>Your estimate summary will appear here</p>
      </div>
    );
  }

  return (
    <div className="w-96 border-l bg-background hidden lg:flex flex-col h-[calc(100vh-4rem)]">
      <div className="p-6 border-b bg-secondary/30">
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-2">Total Estimated Cost</h2>
        <div className="font-display text-4xl font-bold text-foreground mb-1 tracking-tight">
          ${totalMonthly.toFixed(2)} <span className="text-lg font-normal text-muted-foreground">/mo</span>
        </div>
        <div className="text-sm text-muted-foreground font-medium">
          ${totalHourly.toFixed(4)} /hr
        </div>
      </div>
      
      <ScrollArea className="flex-1">
        <div className="p-6 space-y-8">
          
          {chartData.length > 0 && (
            <div>
              <h3 className="font-semibold text-sm mb-4">Cost by Service</h3>
              <div className="h-[240px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="45%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => [`$${value.toFixed(2)}`, 'Monthly']}
                      contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}

          <div>
            <h3 className="font-semibold text-sm mb-4">Line Items</h3>
            <div className="space-y-3">
              {estimates.map(est => (
                <Card key={est.id} className="shadow-none border-border/60">
                  <CardContent className="p-3 flex justify-between items-center text-sm">
                    <div className="font-medium">{est.serviceName}</div>
                    <div className="font-mono text-primary">${est.monthlyRate.toFixed(2)}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          
        </div>
      </ScrollArea>
    </div>
  );
}
