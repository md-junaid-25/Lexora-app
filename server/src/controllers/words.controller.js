import prisma from '../lib/prisma.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

// Ensures a word exists AND belongs to the requesting user before
// letting them read/edit/delete it. Reused by update and remove below.
const findOwnedWordOrThrow = async (id, userId) => {
  const word = await prisma.word.findUnique({ where: { id } });
  if (!word || word.userId !== userId) {
    throw new AppError(404, 'Word not found.');
  }
  return word;
};

export const listWords = asyncHandler(async (req, res) => {
  const words = await prisma.word.findMany({
    where: { userId: req.userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json(words);
});

export const createWord = asyncHandler(async (req, res) => {
  const word = await prisma.word.create({
    data: { ...req.body, userId: req.userId },
  });
  res.status(201).json(word);
});

export const updateWord = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  await findOwnedWordOrThrow(id, req.userId);

  const updated = await prisma.word.update({
    where: { id },
    data: req.body,
  });
  res.json(updated);
});

export const deleteWord = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  await findOwnedWordOrThrow(id, req.userId);

  await prisma.word.delete({ where: { id } });
  res.status(204).end();
});

const difficultyLadder = ['easy', 'medium', 'hard'];

// Called from Review Mode. Nudges a word's difficulty up or down the
// ladder based on whether the user recognized it, and stamps when it
// was last reviewed so the review queue can prioritize stale words.
export const reviewWord = asyncHandler(async (req, res) => {
  const id = Number(req.params.id);
  const word = await findOwnedWordOrThrow(id, req.userId);

  const currentIndex = difficultyLadder.indexOf(word.difficulty);
  const nextIndex =
    req.body.result === 'known'
      ? Math.max(currentIndex - 1, 0)
      : Math.min(currentIndex + 1, difficultyLadder.length - 1);

  const updated = await prisma.word.update({
    where: { id },
    data: {
      difficulty: difficultyLadder[nextIndex],
      reviewCount: { increment: 1 },
      lastReviewedAt: new Date(),
    },
  });

  res.json(updated);
});
