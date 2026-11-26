// PrismaClient is generated from the project's Prisma schema.
// @ts-expect-error The generated client may not be reflected in package types yet.
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production")
  globalForPrisma.prisma = prisma;

