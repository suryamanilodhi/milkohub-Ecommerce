import cors from "cors";
import express from "express";

import { loadBackendEnv } from "./lib/env";
import authRoutes from "./routes/auth.routes";
import adminRoutes from "./routes/admin.routes";
import notificationRoutes from "./routes/notifications.routes";
import orderRoutes from "./routes/orders.routes";
import productRoutes from "./routes/products.routes";
import vendorRoutes from "./routes/vendor.routes";

loadBackendEnv();

const app = express();
const PORT = process.env.PORT || 5000;
const BODY_LIMIT = "40mb";
const allowedOrigins = [
  process.env.FRONTEND_URL,
  "http://localhost:3000",
  "http://localhost:3001",
].filter(Boolean) as string[];

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json({ limit: BODY_LIMIT }));
app.use(express.urlencoded({ extended: true, limit: BODY_LIMIT }));

app.get("/", (_, res) => {
  res.json({
    message: "Lactora Backend Running",
  });
});

app.get("/api/health", (_, res) => {
  res.json({
    status: "ok",
    service: "lactora-api",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/notifications", notificationRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/vendor", vendorRoutes);

app.use(
  (
    error: Error & { status?: number; type?: string },
    _req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    if (error.type === "entity.too.large" || error.status === 413) {
      return res.status(413).json({
        message: "Image is too large. Please upload a product image less than 25 MB.",
      });
    }

    next(error);
  }
);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
