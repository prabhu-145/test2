import { Router, type IRouter } from "express";
import { services, calculateServicePrice } from "../data/pricingData.js";

const router: IRouter = Router();

router.get("/services", (_req, res) => {
  res.json(services);
});

router.post("/calculate", (req, res) => {
  const { serviceId, config } = req.body;

  if (!serviceId || !config) {
    res.status(400).json({ error: "serviceId and config are required" });
    return;
  }

  const service = services.find((s) => s.id === serviceId);
  if (!service) {
    res.status(404).json({ error: `Service '${serviceId}' not found` });
    return;
  }

  const result = calculateServicePrice(serviceId, config as Record<string, string | number>);

  res.json({
    serviceId,
    serviceName: service.name,
    hourlyRate: result.hourlyRate,
    monthlyRate: result.monthlyRate,
    breakdown: result.breakdown,
  });
});

export default router;
