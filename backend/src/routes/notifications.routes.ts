import express from "express";

import { AuthRequest, requireAuth } from "../middleware/auth.middleware";
import prisma from "../lib/prisma";

const router = express.Router();

router.get("/me", requireAuth, async (req: AuthRequest, res) => {
  const notifications = await prisma.notification.findMany({
    where: {
      OR: [{ userId: req.user!.id }, { audience: req.user!.role }],
    },
    orderBy: { createdAt: "desc" },
  });

  res.json({ notifications });
});

router.patch("/:id/read", requireAuth, async (req: AuthRequest, res) => {
  const notification = await prisma.notification.update({
    where: { id: Number(req.params.id) },
    data: { read: true },
  });

  res.json({ notification });
});

export default router;
