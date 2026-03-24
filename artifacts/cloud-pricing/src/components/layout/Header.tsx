import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { useCalculator } from "@/lib/calculator-context";
import { useCreateProject, useUpdateProject } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { Cloud, Save, FolderOpen, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function Header() {
  const [location, setLocation] = useLocation();
  const { currentProject, estimates, totalMonthly, setProjectContext } = useCalculator();
  const { toast } = useToast();
  
  const createMutation = useCreateProject();
  const updateMutation = useUpdateProject();
  
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [projectName, setProjectName] = useState("");
  const [projectDesc, setProjectDesc] = useState("");

  const handleSave = async () => {
    if (estimates.length === 0) {
      toast({
        title: "No estimates",
        description: "Add some services before saving a project.",
        variant: "destructive"
      });
      return;
    }

    if (currentProject) {
      // Update existing
      updateMutation.mutate(
        { id: currentProject.id, data: { name: currentProject.name, description: currentProject.description, estimates } },
        {
          onSuccess: (updatedProject) => {
            setProjectContext(updatedProject);
            toast({ title: "Project updated", description: "Your estimates have been saved." });
          },
          onError: () => {
            toast({ title: "Error", description: "Failed to update project.", variant: "destructive" });
          }
        }
      );
    } else {
      setIsDialogOpen(true);
    }
  };

  const handleCreateNew = async () => {
    if (!projectName.trim()) return;
    
    createMutation.mutate(
      { data: { name: projectName, description: projectDesc, estimates } },
      {
        onSuccess: (newProject) => {
          setProjectContext(newProject);
          setIsDialogOpen(false);
          setProjectName("");
          setProjectDesc("");
          toast({ title: "Project saved", description: "Your new project has been created successfully." });
        },
        onError: () => {
          toast({ title: "Error", description: "Failed to save project.", variant: "destructive" });
        }
      }
    );
  };

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="flex h-16 items-center px-6">
        <div className="flex items-center gap-2 font-display font-bold text-xl text-primary cursor-pointer" onClick={() => setLocation("/")}>
          <div className="bg-accent text-accent-foreground p-1.5 rounded-lg shadow-inner">
            <Cloud className="h-5 w-5" />
          </div>
          Cloud Pricing
        </div>
        
        <nav className="mx-6 flex items-center gap-6 text-sm font-medium text-muted-foreground">
          <Link 
            href="/" 
            className={`transition-colors hover:text-foreground ${location === "/" ? "text-foreground" : ""}`}
          >
            Calculator
          </Link>
          <Link 
            href="/projects" 
            className={`transition-colors hover:text-foreground ${location === "/projects" ? "text-foreground" : ""}`}
          >
            Saved Projects
          </Link>
        </nav>

        <div className="ml-auto flex items-center space-x-4">
          <div className="flex flex-col items-end mr-4">
            <span className="text-xs text-muted-foreground">Est. Monthly</span>
            <span className="font-display font-bold text-lg leading-none">${totalMonthly.toFixed(2)}</span>
          </div>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <Button onClick={handleSave} disabled={isPending} className="shadow-md shadow-accent/20">
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
              {currentProject ? "Save Changes" : "Save Project"}
            </Button>

            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Save New Project</DialogTitle>
                <DialogDescription>
                  Save your current estimate configuration to return to it later.
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Project Name</Label>
                  <Input 
                    id="name" 
                    placeholder="e.g. Q3 Production Infra" 
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="desc">Description (Optional)</Label>
                  <Textarea 
                    id="desc" 
                    placeholder="Notes about these estimates..." 
                    value={projectDesc}
                    onChange={(e) => setProjectDesc(e.target.value)}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                <Button onClick={handleCreateNew} disabled={!projectName.trim() || createMutation.isPending}>
                  {createMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                  Save Estimate
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </header>
  );
}
