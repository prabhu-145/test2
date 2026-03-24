import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import pricingRouter from "./pricing.js";
import projectsRouter from "./projects.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/pricing", pricingRouter);
router.use("/projects", projectsRouter);

export default router;
