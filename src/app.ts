import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { Request, Response, NextFunction } from "express";

// Import routes
import materialityRoutes from "./routes/materiality.routes";
import auditRoutes from "./routes/audit.routes";
import esrsRoutes from "./routes/esrs.routes";
import taxonomyRoutes from "./routes/taxonomy.routes";
import importRoutes from "./routes/import.routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan("combined"));

// Routes
app.use("/api/materiality", materialityRoutes);
app.use("/api/audit", auditRoutes);
app.use("/api/esrs", esrsRoutes);
app.use("/api/taxonomy", taxonomyRoutes);
app.use("/api/import", importRoutes);

// Health check
app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "OK", timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err.stack);
  res.status(500).json({
    error: "Internal Server Error",
    message: process.env.NODE_ENV === "development" ? err.message : undefined,
  });
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: "Not Found" });
});

app.listen(PORT, () => {
  console.log(`ESG Backend running on port ${PORT}`);
});
