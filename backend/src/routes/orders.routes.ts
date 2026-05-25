import express from "express";
import crypto from "crypto";

import { sendMail } from "../lib/mail";
import { notifyRole, notifyUser } from "../lib/notifications";
import prisma from "../lib/prisma";
import { AuthRequest, requireAuth } from "../middleware/auth.middleware";

const router = express.Router();

type CheckoutItem = {
  productId: number | string;
  quantity: number | string;
};

type DeliveryDetails = {
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  paymentMethod: "razorpay" | "cod";
};

function toPositiveInteger(value: number | string, label: string) {
  const numberValue = Number(value);

  if (!Number.isInteger(numberValue) || numberValue < 1) {
    throw new Error(`${label} must be a positive whole number`);
  }

  return numberValue;
}

async function calculateCart(items: CheckoutItem[]) {
  if (!Array.isArray(items) || items.length === 0) {
    throw new Error("Order items are required");
  }

  const quantityByProductId = new Map<number, number>();

  items.forEach((item) => {
    const productId = toPositiveInteger(item.productId, "Product");
    const quantity = toPositiveInteger(item.quantity, "Quantity");
    quantityByProductId.set(productId, (quantityByProductId.get(productId) || 0) + quantity);
  });

  const productIds = Array.from(quantityByProductId.keys());
  const products = await prisma.product.findMany({
    where: { id: { in: productIds }, status: "ACTIVE" },
    include: {
      vendor: {
        include: {
          user: {
            select: { id: true, name: true, email: true },
          },
        },
      },
    },
  });

  const orderItems = productIds.map((productId) => {
    const product = products.find((entry) => entry.id === productId);
    const quantity = quantityByProductId.get(productId)!;

    if (!product) {
      throw new Error("One or more products are unavailable");
    }

    if (product.stock < quantity) {
      throw new Error(`${product.name} has only ${product.stock} in stock`);
    }

    return {
      product,
      data: {
        productId: product.id,
        vendorId: product.vendorId,
        quantity,
        price: product.price,
        total: product.price * quantity,
      },
    };
  });

  const subtotal = orderItems.reduce((sum, item) => sum + item.data.total, 0);
  const deliveryFee = subtotal > 499 ? 0 : 40;
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + deliveryFee + tax;

  return { orderItems, subtotal, deliveryFee, tax, total };
}

function validateDeliveryDetails(body: Record<string, unknown>): DeliveryDetails {
  const customerName = String(body.customerName || "").trim();
  const phone = String(body.phone || "").trim();
  const address = String(body.address || "").trim();
  const city = String(body.city || "").trim();
  const pincode = String(body.pincode || "").trim();
  const paymentMethod = String(body.paymentMethod || "").toLowerCase();

  if (customerName.length < 2) {
    throw new Error("Please enter the customer's full name");
  }

  if (!/^(?:\+91[-\s]?)?[6-9]\d{9}$/.test(phone)) {
    throw new Error("Please enter a valid 10 digit Indian mobile number");
  }

  if (address.length < 10) {
    throw new Error("Please enter a complete delivery address");
  }

  if (!/^[a-zA-Z\s.-]{2,}$/.test(city)) {
    throw new Error("Please enter a valid city");
  }

  if (!/^\d{6}$/.test(pincode)) {
    throw new Error("Please enter a valid 6 digit pincode");
  }

  if (paymentMethod !== "razorpay" && paymentMethod !== "cod") {
    throw new Error("Please select a valid payment method");
  }

  return {
    customerName,
    phone,
    address,
    city,
    pincode,
    paymentMethod,
  };
}

function getRazorpayConfig() {
  const keyId = process.env.RAZORPAY_KEY_ID?.trim();
  const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

  if (!keyId || !keySecret) {
    return {
      keyId,
      keySecret,
      ready: false,
      message: !keyId
        ? "Razorpay test key ID is not configured"
        : "Razorpay test key secret is missing. Add the matching RAZORPAY_KEY_SECRET from the Razorpay test dashboard.",
    };
  }

  return { keyId, keySecret, ready: true, message: "" };
}

async function readRazorpayJson(response: Response) {
  const text = await response.text();

  if (!text) {
    return {};
  }

  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

function verifyRazorpaySignature({
  razorpayOrderId,
  razorpayPaymentId,
  razorpaySignature,
  keySecret,
}: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  keySecret: string;
}) {
  const digest = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpayOrderId}|${razorpayPaymentId}`)
    .digest("hex");

  if (digest.length !== razorpaySignature.length) {
    return false;
  }

  return crypto.timingSafeEqual(Buffer.from(digest), Buffer.from(razorpaySignature));
}

function buildOrderText(order: {
  id: number;
  total: number;
  paymentMethod: string;
  paymentStatus: string;
  customerName: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
  items: Array<{
    quantity: number;
    total: number;
    product: { name: string };
    vendor: { farmName: string };
  }>;
}) {
  const lines = order.items
    .map(
      (item) =>
        `- ${item.product.name} (${item.vendor.farmName}) x ${item.quantity}: Rs. ${item.total}`
    )
    .join("\n");

  return [
    `Order #${order.id}`,
    `Customer: ${order.customerName}`,
    `Phone: ${order.phone}`,
    `Address: ${order.address}, ${order.city} - ${order.pincode}`,
    `Payment: ${order.paymentMethod} (${order.paymentStatus})`,
    `Total: Rs. ${order.total}`,
    "",
    "Items:",
    lines,
  ].join("\n");
}

router.post("/razorpay", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { items } = req.body;
    const { total } = await calculateCart(items);
    const razorpayConfig = getRazorpayConfig();

    if (!razorpayConfig.ready) {
      return res.status(500).json({ message: razorpayConfig.message });
    }

    const credentials = Buffer.from(`${razorpayConfig.keyId}:${razorpayConfig.keySecret}`).toString(
      "base64"
    );

    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${credentials}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: total * 100,
        currency: "INR",
        receipt: `lactora-${Date.now()}`,
        notes: {
          customerId: String(req.user!.id),
          total: String(total),
        },
      }),
    });

    const razorpayOrder = await readRazorpayJson(response) as {
      id?: string;
      amount?: number;
      currency?: string;
      error?: { description?: string };
    };

    if (!response.ok) {
      return res.status(502).json({
        message: razorpayOrder.error?.description || "Unable to create Razorpay order",
      });
    }

    res.json({
      keyId: razorpayConfig.keyId,
      orderId: razorpayOrder.id,
      amount: razorpayOrder.amount,
      currency: razorpayOrder.currency,
      total,
    });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Unable to create Razorpay order",
    });
  }
});

router.post("/", requireAuth, async (req: AuthRequest, res) => {
  try {
    const {
      items,
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Order items are required" });
    }

    const deliveryDetails = validateDeliveryDetails(req.body);

    const customer = await prisma.user.findUnique({
      where: { id: req.user!.id },
      select: { id: true, name: true, email: true },
    });

    if (!customer) {
      return res.status(401).json({ message: "Invalid customer" });
    }

    const { orderItems, subtotal, deliveryFee, tax, total } = await calculateCart(items);
    const normalizedPaymentMethod = deliveryDetails.paymentMethod;

    if (normalizedPaymentMethod === "razorpay") {
      const razorpayConfig = getRazorpayConfig();

      if (!razorpayConfig.ready) {
        return res.status(500).json({ message: razorpayConfig.message });
      }

      if (
        typeof razorpayOrderId !== "string" ||
        typeof razorpayPaymentId !== "string" ||
        typeof razorpaySignature !== "string" ||
        !razorpayOrderId ||
        !razorpayPaymentId ||
        !razorpaySignature
      ) {
        return res.status(400).json({ message: "Razorpay payment details are required" });
      }

      if (
        !verifyRazorpaySignature({
          razorpayOrderId,
          razorpayPaymentId,
          razorpaySignature,
          keySecret: razorpayConfig.keySecret!,
        })
      ) {
        return res.status(400).json({ message: "Razorpay payment verification failed" });
      }

      const credentials = Buffer.from(`${razorpayConfig.keyId}:${razorpayConfig.keySecret}`).toString(
        "base64"
      );
      const razorpayOrderResponse = await fetch(
        `https://api.razorpay.com/v1/orders/${encodeURIComponent(razorpayOrderId)}`,
        {
          headers: {
            Authorization: `Basic ${credentials}`,
          },
        }
      );
      const paidOrder = await readRazorpayJson(razorpayOrderResponse) as {
        amount?: number;
        currency?: string;
        error?: { description?: string };
      };

      if (!razorpayOrderResponse.ok) {
        return res.status(502).json({
          message: paidOrder.error?.description || "Unable to verify Razorpay order amount",
        });
      }

      if (paidOrder.amount !== total * 100 || paidOrder.currency !== "INR") {
        return res.status(400).json({
          message: "Razorpay payment amount does not match this cart",
        });
      }
    }

    const order = await prisma.$transaction(async (tx) => {
      const createdOrder = await tx.order.create({
        data: {
          customerId: customer.id,
          status: normalizedPaymentMethod === "razorpay" ? "CONFIRMED" : "PENDING",
          paymentStatus: normalizedPaymentMethod === "razorpay" ? "PAID" : "PENDING",
          subtotal,
          deliveryFee,
          tax,
          total,
          customerName: deliveryDetails.customerName,
          phone: deliveryDetails.phone,
          address: deliveryDetails.address,
          city: deliveryDetails.city,
          pincode: deliveryDetails.pincode,
          paymentMethod: normalizedPaymentMethod,
          razorpayOrderId,
          razorpayPaymentId,
          razorpaySignature,
          items: {
            create: orderItems.map((item) => item.data),
          },
        },
        include: {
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
      });

      await Promise.all(
        orderItems.map((item) =>
          tx.product.update({
            where: { id: item.product.id },
            data: { stock: { decrement: item.data.quantity } },
          })
        )
      );

      return createdOrder;
    });

    await notifyUser({
      userId: customer.id,
      type: "ORDER_PLACED",
      title: "Order placed successfully",
      message: `Your Lactora order #${order.id} has been placed.`,
      metadata: { orderId: order.id },
    });

    await notifyRole({
      audience: "ADMIN",
      type: "NEW_ORDER",
      title: "New marketplace order",
      message: `${customer.name} placed order #${order.id} worth Rs. ${total}.`,
      metadata: { orderId: order.id },
    });

    const notifiedVendorIds = new Set<number>();

    await Promise.all(
      order.items.map((item) => {
        if (notifiedVendorIds.has(item.vendor.userId)) {
          return Promise.resolve();
        }

        notifiedVendorIds.add(item.vendor.userId);

        return notifyUser({
          userId: item.vendor.userId,
          type: "VENDOR_ORDER",
          title: "You received a new order",
          message: `Order #${order.id} includes products from ${item.vendor.farmName}.`,
          metadata: { orderId: order.id, vendorId: item.vendorId },
        });
      })
    );

    const orderText = buildOrderText(order);

    await sendMail({
      to: customer.email,
      subject: `Lactora order #${order.id} confirmed`,
      text: `Hi ${customer.name}, your Lactora order has been placed.\n\n${orderText}`,
    });

    await sendMail({
      to: process.env.ADMIN_EMAIL || "admin@lactora.local",
      subject: `New Lactora order #${order.id}`,
      text: orderText,
    });

    const vendorItems = new Map<
      string,
      {
        email: string;
        farmName: string;
        lines: string[];
      }
    >();

    order.items.forEach((item) => {
      const existing = vendorItems.get(item.vendor.user.email) || {
        email: item.vendor.user.email,
        farmName: item.vendor.farmName,
        lines: [],
      };

      existing.lines.push(`${item.product.name} x ${item.quantity}: Rs. ${item.total}`);
      vendorItems.set(item.vendor.user.email, existing);
    });

    await Promise.all(
      Array.from(vendorItems.values()).map((vendor) =>
        sendMail({
          to: vendor.email,
          cc: process.env.ADMIN_EMAIL ? [process.env.ADMIN_EMAIL] : undefined,
          subject: `Lactora order #${order.id} includes your products`,
          text: [
            `Hi ${vendor.farmName},`,
            "",
            `A customer purchased your products in order #${order.id}.`,
            `Customer: ${deliveryDetails.customerName}`,
            `Phone: ${deliveryDetails.phone}`,
            `Delivery: ${deliveryDetails.address}, ${deliveryDetails.city} - ${deliveryDetails.pincode}`,
            `Payment: ${normalizedPaymentMethod} (${order.paymentStatus})`,
            "",
            vendor.lines.join("\n"),
          ].join("\n"),
        })
      )
    );

    res.status(201).json({ message: "Order placed", order });
  } catch (error) {
    res.status(400).json({
      message: error instanceof Error ? error.message : "Unable to place order",
    });
  }
});

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const orders = await prisma.order.findMany({
    where: { customerId: req.user!.id },
    include: {
      items: {
        include: {
          product: true,
          vendor: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ orders });
});

export default router;
