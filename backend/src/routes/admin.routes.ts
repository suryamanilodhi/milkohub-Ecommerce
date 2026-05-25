import express from "express";
import { OrderStatus, ProductStatus } from "@prisma/client";

import { notifyUser } from "../lib/notifications";
import { requireAuth, requireRole } from "../middleware/auth.middleware";
import prisma from "../lib/prisma";

const router = express.Router();
const productStatuses: ProductStatus[] = ["DRAFT", "ACTIVE", "PAUSED"];
const orderStatuses: OrderStatus[] = [
  "PENDING",
  "CONFIRMED",
  "PACKED",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "CANCELLED",
];

router.get("/orders", requireAuth, requireRole(["ADMIN"]), async (_, res) => {
  const orders = await prisma.order.findMany({
    include: {
      customer: {
        select: { id: true, name: true, email: true },
      },
      items: {
        include: {
          product: true,
          vendor: {
            include: {
              user: {
                select: { id: true, name: true, email: true },
              },
            },
          },
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ orders });
});

router.get("/dashboard", requireAuth, requireRole(["ADMIN"]), async (_, res) => {
  const [orders, users, vendors, products, notifications] = await Promise.all([
    prisma.order.findMany({
      include: {
        customer: {
          select: { id: true, name: true, email: true },
        },
        items: {
          include: {
            product: true,
            vendor: {
              include: {
                user: {
                  select: { id: true, name: true, email: true },
                },
              },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.user.findMany({
      select: { id: true, name: true, email: true, role: true, createdAt: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.vendorProfile.findMany({
      include: {
        user: { select: { id: true, name: true, email: true } },
        products: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.findMany({
      include: {
        vendor: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.notification.findMany({
      where: { audience: "ADMIN" },
      orderBy: { createdAt: "desc" },
      take: 50,
    }),
  ]);

  const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
  const paidRevenue = orders
    .filter((order) => order.paymentStatus === "PAID" || order.paymentMethod === "cod")
    .reduce((sum, order) => sum + order.total, 0);

  res.json({
    metrics: {
      users: users.length,
      customers: users.filter((user) => user.role === "CUSTOMER").length,
      vendors: vendors.length,
      products: products.length,
      orders: orders.length,
      totalRevenue,
      paidRevenue,
    },
    orders,
    users,
    vendors,
    products,
    notifications,
  });
});

router.patch(
  "/products/:id/status",
  requireAuth,
  requireRole(["ADMIN"]),
  async (req, res) => {
    const status = String(req.body.status || "").toUpperCase() as ProductStatus;

    if (!productStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid product status" });
    }

    const product = await prisma.product.update({
      where: { id: Number(req.params.id) },
      data: { status },
      include: {
        vendor: {
          include: {
            user: { select: { id: true, name: true, email: true } },
          },
        },
      },
    });

    await notifyUser({
      userId: product.vendor.userId,
      type: "PRODUCT_STATUS_UPDATED",
      title: `Product ${status.toLowerCase()}`,
      message: `${product.name} is now ${status.toLowerCase()} on Lactora.`,
      metadata: { productId: product.id, status },
    });

    res.json({ message: "Product status updated", product });
  }
);

router.patch(
  "/orders/:id/status",
  requireAuth,
  requireRole(["ADMIN"]),
  async (req, res) => {
    const status = String(req.body.status || "").toUpperCase() as OrderStatus;

    if (!orderStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid order status" });
    }

    const order = await prisma.order.update({
      where: { id: Number(req.params.id) },
      data: { status },
      include: {
        customer: { select: { id: true, name: true, email: true } },
        items: {
          include: {
            product: true,
            vendor: {
              include: {
                user: { select: { id: true, name: true, email: true } },
              },
            },
          },
        },
      },
    });

    await notifyUser({
      userId: order.customerId,
      type: "ORDER_STATUS_UPDATED",
      title: `Order #${order.id} ${status.toLowerCase()}`,
      message: `Your Lactora order #${order.id} is now ${status.toLowerCase().replace(/_/g, " ")}.`,
      metadata: { orderId: order.id, status },
    });

    const vendorUserIds = Array.from(new Set(order.items.map((item) => item.vendor.userId)));

    await Promise.all(
      vendorUserIds.map((userId) =>
        notifyUser({
          userId,
          type: "VENDOR_ORDER_STATUS_UPDATED",
          title: `Order #${order.id} ${status.toLowerCase()}`,
          message: `Order #${order.id} is now ${status.toLowerCase().replace(/_/g, " ")}.`,
          metadata: { orderId: order.id, status },
        })
      )
    );

    res.json({ message: "Order status updated", order });
  }
);

router.get("/notifications", requireAuth, requireRole(["ADMIN"]), async (_, res) => {
  const notifications = await prisma.notification.findMany({
    where: { audience: "ADMIN" },
    orderBy: { createdAt: "desc" },
  });

  res.json({ notifications });
});

export default router;
