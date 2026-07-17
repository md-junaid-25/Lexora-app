import { AppError } from '../utils/AppError.js';

// Takes a Zod schema and returns Express middleware that validates
// req.body against it, so route handlers never have to check
// "did the client send valid data" themselves.
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const firstIssue = result.error.issues[0];
    return next(new AppError(400, firstIssue.message));
  }

  req.body = result.data;
  next();
};
