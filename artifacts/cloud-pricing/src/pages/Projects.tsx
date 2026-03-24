import React from "react";
import { useListProjects, useDeleteProject } from "@workspace/api-client-react";
import { useCalculator } from "@/lib/calculator-context";
import { useLocation } from "wouter";
import { format } from "date-fns";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Calendar, Trash2, ArrowRight, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function Projects() {
  const { data: projects, isLoading } = useListProjects();
  const deleteMutation = useDeleteProject();
  const { loadProject } = useCalculator();
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleLoad = (project: any) => {
    loadProject(project);
    setLocation("/");
    toast({ title: "Project loaded", description: `Loaded "${project.name}"` });
  };

  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete this project?")) {
      deleteMutation.mutate({ id }, {
        onSuccess: () => {
          toast({ title: "Project deleted" });
          // Note: Cache invalidation should happen automatically if hooked correctly, 
          // or we can reload data via standard React Query means.
        }
      });
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-secondary/20 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="p-2 bg-primary/10 text-primary rounded-xl">
            <FolderOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-display font-bold">Saved Projects</h1>
            <p className="text-muted-foreground mt-1">Manage your previously saved architectural cost estimates.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center p-20">
            <Loader2 className="w-8 h-8 animate-spin text-primary" />
          </div>
        ) : !projects || projects.length === 0 ? (
          <div className="text-center p-16 border-2 border-dashed border-border rounded-2xl bg-card">
            <h2 className="text-xl font-semibold mb-2">No projects found</h2>
            <p className="text-muted-foreground mb-6">You haven't saved any estimates yet.</p>
            <Button onClick={() => setLocation("/")}>Go to Calculator</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map(project => (
              <Card key={project.id} className="flex flex-col hover:shadow-lg transition-shadow duration-300 overflow-hidden group">
                <CardHeader className="bg-card pb-4 border-b">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="outline" className="bg-background">
                      {project.estimates.length} Services
                    </Badge>
                    <div className="flex items-center text-xs text-muted-foreground font-medium">
                      <Calendar className="w-3 h-3 mr-1" />
                      {format(new Date(project.createdAt), "MMM d, yyyy")}
                    </div>
                  </div>
                  <CardTitle className="font-display text-xl line-clamp-1">{project.name}</CardTitle>
                  {project.description && (
                    <CardDescription className="line-clamp-2 mt-2">{project.description}</CardDescription>
                  )}
                </CardHeader>
                <CardContent className="pt-6 pb-2 flex-1 bg-background">
                  <div className="flex justify-between items-end">
                    <div>
                      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Monthly Cost</div>
                      <div className="font-display font-bold text-2xl text-foreground">
                        ${project.totalMonthly.toFixed(2)}
                      </div>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="bg-background p-4 pt-2 flex gap-2">
                  <Button 
                    className="flex-1 group-hover:bg-primary" 
                    onClick={() => handleLoad(project)}
                  >
                    Open Project <ArrowRight className="w-4 h-4 ml-2 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon" 
                    className="text-destructive hover:bg-destructive hover:text-destructive-foreground border-destructive/20"
                    onClick={() => handleDelete(project.id)}
                    disabled={deleteMutation.isPending}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
