import bcrypt from "bcryptjs";
import express from "express";
import jwt from "jsonwebtoken";

import { buildMailHtml, sendMail } from "../lib/mail";
import { notifyRole, notifyUser } from "../lib/notifications";
import prisma from "../lib/prisma";

const router = express.Router();
const validRoles = ["CUSTOMER", "VENDOR", "ADMIN"] as const;

function createToken(userId: number) {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new Error("JWT_SECRET is not configured");
  }

  return jwt.sign({ id: userId }, secret, { expiresIn: "7d" });
}

async function sendRegistrationWelcome({
  id,
  name,
  email,
  role,
  farmName,
}: {
  id: number;
  name: string;
  email: string;
  role: "CUSTOMER" | "VENDOR" | "ADMIN";
  farmName?: string;
}) {
  try {
    if (role === "VENDOR") {
      await sendMail({
        to: email,
        cc: process.env.ADMIN_EMAIL ? [process.env.ADMIN_EMAIL] : undefined,
        subject: "Welcome to Lactora seller portal",
        text: [
          `Hi ${farmName || name},`,
          "",
          "Thank you for choosing Lactora for your dairy business.",
          "Your vendor account is ready. You can upload pure milk and milk products, manage stock, and receive order alerts from customers.",
          "Our admin team will review your store activity and support you as your business grows on the portal.",
        ].join("\n"),
        html: buildMailHtml({
          title: "Welcome to Lactora seller portal",
          intro: `Hi ${farmName || name}, thank you for choosing Lactora for your dairy business.`,
          body: [
            "Your vendor account is ready. You can upload pure milk and milk products, manage stock, and receive order alerts from customers.",
            "Lactora is built to help trusted dairy sellers reach more families with fresh, high-quality products.",
            "Our admin team will review your store activity and support you as your business grows on the portal.",
          ],
          action: {
            label: "Open vendor dashboard",
            href: `${process.env.FRONTEND_URL || "http://localhost:3000"}/vendor/dashboard`,
          },
        }),
      });

      await notifyUser({
        userId: id,
        type: "VENDOR_WELCOME",
        title: "Welcome to Lactora seller portal",
        message: "Your vendor account is ready. Start adding your dairy products.",
        metadata: { userId: id },
      });
      return;
    }

    await sendMail({
      to: email,
      subject: "Welcome to Lactora",
      text: [
        `Hi ${name},`,
        "",
        "Welcome to Lactora. Please purchase pure milk and trusted dairy products from our portal.",
        "You can explore fresh milk, ghee, paneer, curd, butter, and more from local dairy vendors.",
        "Thank you for joining Lactora.",
      ].join("\n"),
      html: buildMailHtml({
        title: "Welcome to Lactora",
        intro: `Hi ${name}, welcome to Lactora.`,
        body: [
          "Please purchase pure milk and trusted dairy products from our portal.",
          "Explore fresh milk, ghee, paneer, curd, butter, and more from local dairy vendors.",
          "We are happy to have you with us.",
        ],
        action: {
          label: "Shop dairy products",
          href: `${process.env.FRONTEND_URL || "http://localhost:3000"}/products`,
        },
      }),
    });

    await notifyUser({
      userId: id,
      type: "CUSTOMER_WELCOME",
      title: "Welcome to Lactora",
      message: "Your account is ready. Start shopping pure milk and dairy products.",
      metadata: { userId: id },
    });
  } catch (error) {
    console.error("Registration welcome failed", error);
  }
}

router.post("/register", async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      role = "CUSTOMER",
      farmName,
      city,
      phone,
      adminSecret,
    } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "Name, email, and password are required",
      });
    }

    if (!validRoles.includes(role)) {
      return res.status(400).json({ message: "Invalid account role" });
    }

    if (role === "ADMIN" && adminSecret !== process.env.ADMIN_SIGNUP_SECRET) {
      return res.status(403).json({ message: "Admin signup is protected" });
    }

    if (role === "VENDOR" && (!farmName || !city || !phone)) {
      return res.status(400).json({
        message: "Farm name, city, and phone are required for vendors",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters",
      });
    }

    const existingUser = await prisma.user.findUnique({ where: { email } });

    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        vendorProfile:
          role === "VENDOR"
            ? {
                create: {
                  farmName,
                  city,
                  phone,
                },
              }
            : undefined,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        vendorProfile: true,
      },
    });

    const token = createToken(user.id);

    try {
      await notifyRole({
        audience: "ADMIN",
        type: role === "VENDOR" ? "VENDOR_REGISTERED" : "USER_REGISTERED",
        title: role === "VENDOR" ? "New vendor registered" : "New customer registered",
        message:
          role === "VENDOR"
            ? `${user.name} registered ${user.vendorProfile?.farmName || "a vendor store"} in ${user.vendorProfile?.city || "their city"}.`
            : `${user.name} joined Lactora as a customer.`,
        metadata: { userId: user.id, role },
      });
    } catch (error) {
      console.error("Admin registration notification failed", error);
    }

    await sendRegistrationWelcome({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      farmName: user.vendorProfile?.farmName,
    });

    res.status(201).json({
      message: "User registered",
      token,
      user,
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required",
      });
    }

    const user = await prisma.user.findUnique({
      where: { email },
      include: { vendorProfile: true },
    });

    if (!user) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = createToken(user.id);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        vendorProfile: user.vendorProfile,
      },
    });
  } catch {
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
