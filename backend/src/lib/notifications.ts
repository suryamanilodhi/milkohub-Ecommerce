import { Prisma } from "@prisma/client";

import prisma from "./prisma";

type NotifyUserInput = {
  userId: number;
  type: string;
  title: string;
  message: string;
  metadata?: Prisma.InputJsonValue;
};

type NotifyRoleInput = {
  audience: "CUSTOMER" | "VENDOR" | "ADMIN";
  type: string;
  title: string;
  message: string;
  metadata?: Prisma.InputJsonValue;
};

export function notifyUser(input: NotifyUserInput) {
  return prisma.notification.create({
    data: input,
  });
}

export function notifyRole(input: NotifyRoleInput) {
  return prisma.notification.create({
    data: input,
  });
}
