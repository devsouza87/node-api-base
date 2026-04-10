import http from "http";
import app from "./app.js";
import { env } from "./config/env.js";

const server = http.createServer(app);

server.listen(env.PORT, () => {
  console.log(`🚀 Servidor rodando em http://localhost:${env.PORT}`);
  console.log(`📦 Ambiente: ${env.NODE_ENV}`);
});

// Graceful Shutdown
const shutdown = (signal: string) => {
  console.log(`\n⚠️ Recebido ${signal}. Encerrando servidor...`);

  server.close(() => {
    console.log("✅ Servidor encerrado com sucesso.");
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

process.on("uncaughtException", (error) => {
  console.error("❌ Uncaught Exception:", error);
  process.exit(1);
});

process.on("unhandledRejection", (reason) => {
  console.error("❌ Unhandled Rejection:", reason);
  process.exit(1);
});
