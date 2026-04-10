import { Request, Response, NextFunction } from "express";
import { env } from "../config/env.js";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error(err);

  res.status(err.status || 500).json({
    error: err.message || "Erro interno do servidor",
    ...(env.NODE_ENV === "development" && { stack: err.stack }),
  });
}
