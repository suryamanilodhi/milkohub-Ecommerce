import express from "express";

import { AuthRequest, requireAuth, requireRole } from "../middleware/auth.middleware";
import prisma from "../lib/prisma";

const router = express.Router();

router.get("/", async (_, res) => {
  const vendors = await prisma.vendorProfile.findMany({
    include: {
      user: {
        select: { id: true, name: true, email: true },
      },
      products: {
        where: { status: "ACTIVE" },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ vendors });
});

router.get(
  "/dashboard",
  requireAuth,
  requireRole(["VENDOR", "ADMIN"]),
  async (req: AuthRequest, res) => {
    const vendor = await prisma.vendorProfile.findUnique({
      where: { userId: req.user!.id },
      include: {
        products: true,
      },
    });

    if (!vendor) {
      return res.status(404).json({ message: "Vendor profile not found" });
    }

    const orderItems = await prisma.orderItem.findMany({
      where: { vendorId: vendor.id },
      include: { order: true, product: true },
      orderBy: { id: "desc" },
    });

    const revenue = orderItems.reduce((sum, item) => sum + item.total, 0);

    res.json({
      vendor,
      metrics: {
        products: vendor.products.length,
        orders: orderItems.length,
        revenue,
      },
      orderItems,
    });
  }
);

export default router;
