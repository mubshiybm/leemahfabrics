import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    log: process.env.NODE_ENV === "development" ? ["query"] : [],
    errorFormat: "pretty",
  });

if (process.env.NODE_ENV !== "production" && !process.env.__NEXT_PRIVATE_BUILD_MODE) {
  globalForPrisma.prisma = prisma;
}


