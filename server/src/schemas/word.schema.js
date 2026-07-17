import { z } from 'zod';

const difficulty = z.enum(['easy', 'medium', 'hard']);

export const createWordSchema = z.object({
  word: z.string().trim().min(1, 'Word is required.').max(80),
  meaning: z.string().trim().min(1, 'Meaning is required.').max(500),
  difficulty: difficulty.default('medium'),
  favorite: z.boolean().default(false),
});

export const updateWordSchema = z.object({
  word: z.string().trim().min(1).max(80).optional(),
  meaning: z.string().trim().min(1).max(500).optional(),
  difficulty: difficulty.optional(),
  favorite: z.boolean().optional(),
});

export const reviewWordSchema = z.object({
  result: z.enum(['known', 'unknown']),
});
