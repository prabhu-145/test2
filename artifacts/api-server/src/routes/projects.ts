import { Router, type IRouter } from "express";
import { db, projectsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  try {
    const projects = await db.select().from(projectsTable).orderBy(projectsTable.updatedAt);
    res.json(
      projects.map((p) => ({
        ...p,
        totalMonthly: parseFloat(p.totalMonthly),
        estimates: p.estimates,
        createdAt: p.createdAt.toISOString(),
        updatedAt: p.updatedAt.toISOString(),
      }))
    );
  } catch (err) {
    req.log.error({ err }, "Failed to list projects");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, description, estimates } = req.body;

    if (!name || !Array.isArray(estimates)) {
      res.status(400).json({ error: "name and estimates are required" });
      return;
    }

    const totalMonthly = estimates.reduce((sum: number, e: { monthlyRate?: number }) => sum + (e.monthlyRate || 0), 0);

    const [project] = await db
      .insert(projectsTable)
      .values({
        name,
        description: description || null,
        estimates: estimates,
        totalMonthly: totalMonthly.toFixed(4),
      })
      .returning();

    res.status(201).json({
      ...project,
      totalMonthly: parseFloat(project.totalMonthly),
      estimates: project.estimates,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to create project");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid project ID" });
      return;
    }

    const [project] = await db.select().from(projectsTable).where(eq(projectsTable.id, id));
    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({
      ...project,
      totalMonthly: parseFloat(project.totalMonthly),
      estimates: project.estimates,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to get project");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid project ID" });
      return;
    }

    const { name, description, estimates } = req.body;
    if (!name || !Array.isArray(estimates)) {
      res.status(400).json({ error: "name and estimates are required" });
      return;
    }

    const totalMonthly = estimates.reduce((sum: number, e: { monthlyRate?: number }) => sum + (e.monthlyRate || 0), 0);

    const [project] = await db
      .update(projectsTable)
      .set({
        name,
        description: description || null,
        estimates: estimates,
        totalMonthly: totalMonthly.toFixed(4),
        updatedAt: new Date(),
      })
      .where(eq(projectsTable.id, id))
      .returning();

    if (!project) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.json({
      ...project,
      totalMonthly: parseFloat(project.totalMonthly),
      estimates: project.estimates,
      createdAt: project.createdAt.toISOString(),
      updatedAt: project.updatedAt.toISOString(),
    });
  } catch (err) {
    req.log.error({ err }, "Failed to update project");
    res.status(500).json({ error: "Internal server error" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      res.status(400).json({ error: "Invalid project ID" });
      return;
    }

    const result = await db.delete(projectsTable).where(eq(projectsTable.id, id)).returning();
    if (result.length === 0) {
      res.status(404).json({ error: "Project not found" });
      return;
    }

    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete project");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
