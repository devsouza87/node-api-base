import { Router } from "express";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    message: "API funcionando corretamente 🚀",
  });
});

router.get("/health", (_req, res) => {
  res.json({
    status: "OK",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
