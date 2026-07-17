// Populates the database with a demo account so anyone reviewing the
// project can log in immediately without registering.
// Run with: npm run seed
import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const DEMO_WORDS = [
  { word: 'Ephemeral', meaning: 'Lasting for a very short time.', difficulty: 'medium' },
  { word: 'Serendipity', meaning: 'A pleasant surprise found by chance.', difficulty: 'easy' },
  { word: 'Obfuscate', meaning: 'To make something unclear or hard to understand.', difficulty: 'hard' },
  { word: 'Resilient', meaning: 'Able to recover quickly from difficulties.', difficulty: 'easy' },
  { word: 'Ubiquitous', meaning: 'Present or appearing everywhere.', difficulty: 'hard' },
];

async function main() {
  const email = 'demo@lexora.app';
  const password = await bcrypt.hash('demo1234', 10);

  const user = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: 'Demo User',
      email,
      password,
      bio: 'Exploring new words every day.',
    },
  });

  for (const word of DEMO_WORDS) {
    const exists = await prisma.word.findFirst({ where: { userId: user.id, word: word.word } });
    if (!exists) {
      await prisma.word.create({ data: { ...word, userId: user.id, favorite: word.word === 'Serendipity' } });
    }
  }

  console.log('Seeded demo account -> email: demo@lexora.app / password: demo1234');
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
