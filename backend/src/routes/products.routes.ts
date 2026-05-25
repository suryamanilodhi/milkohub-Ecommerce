import express from "express";

import { notifyRole } from "../lib/notifications";
import { AuthRequest, requireAuth, requireRole } from "../middleware/auth.middleware";
import prisma from "../lib/prisma";

const router = express.Router();
const MAX_IMAGE_LENGTH = 25 * 1024 * 1024;
const allowedCategories = ["Milk", "Ghee", "Paneer", "Curd", "Butter"] as const;

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)+/g, "");
}

function validateProductInput(body: Record<string, unknown>) {
  const name = String(body.name || "").trim();
  const category = String(body.category || "").trim();
  const price = Number(body.price);
  const unit = String(body.unit || "").trim();
  const stock = Number(body.stock || 0);
  const image = String(body.image || "").trim();
  const description = String(body.description || "").trim();

  if (name.length < 3 || name.length > 80) {
    throw new Error("Product name must be 3 to 80 characters.");
  }

  if (!allowedCategories.includes(category as (typeof allowedCategories)[number])) {
    throw new Error("Please select a valid dairy category.");
  }

  if (!Number.isInteger(price) || price < 1) {
    throw new Error("Price must be a positive whole rupee amount.");
  }

  if (!Number.isInteger(stock) || stock < 0) {
    throw new Error("Stock must be zero or a positive whole number.");
  }

  if (unit.length < 2 || unit.length > 40) {
    throw new Error("Unit must describe the pack size, for example 1 litre or 500 g.");
  }

  if (!image) {
    throw new Error("Product image is required.");
  }

  if (image.length > MAX_IMAGE_LENGTH) {
    throw new Error("Image is too large. Please upload a product image less than 25 MB.");
  }

  if (description.length < 20 || description.length > 600) {
    throw new Error("Product description must be 20 to 600 characters.");
  }

  return { name, category, price, unit, stock, image, description };
}

router.get("/", async (req, res) => {
  const category = String(req.query.category || "");
  const search = String(req.query.search || "");
  const vendorId = Number(req.query.vendorId || 0);

  const products = await prisma.product.findMany({
    where: {
      status: "ACTIVE",
      ...(category ? { category } : {}),
      ...(vendorId ? { vendorId } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { category: { contains: search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    include: {
      vendor: {
        select: {
          id: true,
          farmName: true,
          city: true,
          verified: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ products });
});

router.get("/:id", async (req, res) => {
  const product = await prisma.product.findFirst({
    where: {
      id: Number(req.params.id),
      status: "ACTIVE",
    },
    include: {
      vendor: {
        select: {
          id: true,
          farmName: true,
          city: true,
          verified: true,
        },
      },
    },
  });

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json({ product });
});

router.post(
  "/",
  requireAuth,
  requireRole(["VENDOR", "ADMIN"]),
  async (req: AuthRequest, res) => {
    try {
      const { vendorId } = req.body;
      const productInput = validateProductInput(req.body);

      const vendor =
        req.user!.role === "ADMIN" && vendorId
          ? await prisma.vendorProfile.findUnique({
              where: { id: Number(vendorId) },
            })
          : await prisma.vendorProfile.findUnique({
              where: { userId: req.user!.id },
            });

      if (!vendor) {
        return res.status(403).json({ message: "Vendor profile required" });
      }

      const product = await prisma.product.create({
        data: {
          vendorId: vendor.id,
          name: productInput.name,
          slug: `${slugify(productInput.name)}-${Date.now()}`,
          category: productInput.category,
          price: productInput.price,
          unit: productInput.unit,
          stock: productInput.stock,
          image: productInput.image,
          description: productInput.description,
          status: req.user!.role === "ADMIN" ? "ACTIVE" : "DRAFT",
        },
      });

      await notifyRole({
        audience: "ADMIN",
        type: "PRODUCT_CREATED",
        title: "New vendor product",
        message:
          req.user!.role === "ADMIN"
            ? `${vendor.farmName} received a new admin-created listing: ${product.name}.`
            : `${vendor.farmName} uploaded ${product.name} for admin review.`,
        metadata: { productId: product.id, vendorId: vendor.id },
      });

      res.status(201).json({ message: "Product created", product });
    } catch (error) {
      res.status(400).json({
        message: error instanceof Error ? error.message : "Unable to create product",
      });
    }
  }
);

export default router;
