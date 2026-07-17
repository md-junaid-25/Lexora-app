import { PrismaClient } from '@prisma/client';

// A single shared Prisma instance, reused across the app instead of
// opening a new database connection on every request.
const prisma = new PrismaClient();

export default prisma;
