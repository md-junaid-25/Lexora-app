import jwt from 'jsonwebtoken';
import { AppError } from '../utils/AppError.js';

// Protects a route by requiring a valid JWT in the Authorization header.
// On success, req.userId is available to the rest of the request.
export const requireAuth = (req, res, next) => {
  const header = req.header('Authorization');
  const token = header?.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return next(new AppError(401, 'You must be logged in to do that.'));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.userId;
    next();
  } catch {
    next(new AppError(401, 'Your session has expired. Please log in again.'));
  }
};
