import { Router } from 'express';
import { listWords, createWord, updateWord, deleteWord, reviewWord } from '../controllers/words.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createWordSchema, updateWordSchema, reviewWordSchema } from '../schemas/word.schema.js';

const router = Router();

// Every word route requires a logged-in user.
router.use(requireAuth);

router.get('/', listWords);
router.post('/', validate(createWordSchema), createWord);
router.patch('/:id', validate(updateWordSchema), updateWord);
router.patch('/:id/review', validate(reviewWordSchema), reviewWord);
router.delete('/:id', deleteWord);

export default router;
