import { AppError } from '../utils/AppError.js';

// Every error in the app - validation, auth, Prisma, or unexpected -
// funnels through here so the API always responds with the same shape:
// { message: string }. This keeps the frontend's error handling trivial.
export const errorHandler = (err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }

  // Prisma "unique constraint" violation (e.g. duplicate email)
  if (err.code === 'P2002') {
    return res.status(409).json({ message: `That ${err.meta?.target?.[0] || 'value'} is already in use.` });
  }

  console.error(err);
  res.status(500).json({ message: 'Something went wrong on our end. Please try again.' });
};

export const notFoundHandler = (req, res) => {
  res.status(404).json({ message: `Route ${req.method} ${req.originalUrl} does not exist.` });
};
