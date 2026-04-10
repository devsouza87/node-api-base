import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import compression from "compression";
import rateLimit from "express-rate-limit";

import { env } from "./config/env.js";
import routes from "./routes/index.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

// Segurança
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CORS_ORIGIN,
    credentials: true,
  }),
);

// Rate Limit
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
  }),
);

// Compressão
app.use(compression());

// Logs
app.use(morgan(env.NODE_ENV === "development" ? "dev" : "combined"));

// Parsers
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true }));

// Rota raiz
app.get("/", (_req, res) => {
  res.json({ message: "API funcionando corretamente 🚀" });
});

// Rotas da API
app.use("/api", routes);

// Rota não encontrada
app.use((_req, res) => {
  res.status(404).json({ error: "Rota não encontrada" });
});

// Tratamento de erros
app.use(errorHandler);

export default app;
