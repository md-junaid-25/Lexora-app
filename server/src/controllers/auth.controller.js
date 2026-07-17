import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../lib/prisma.js';
import { AppError } from '../utils/AppError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const SALT_ROUNDS = 10;
const TOKEN_LIFETIME = '7d';

const toPublicUser = (user) => ({
  id: user.id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  avatar: user.avatar,
});

const signToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: TOKEN_LIFETIME });

export const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) throw new AppError(409, 'An account with that email already exists.');

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });

  const token = signToken(user.id);
  res.status(201).json({ token, user: toPublicUser(user) });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) throw new AppError(401, 'Incorrect email or password.');

  const passwordMatches = await bcrypt.compare(password, user.password);
  if (!passwordMatches) throw new AppError(401, 'Incorrect email or password.');

  const token = signToken(user.id);
  res.json({ token, user: toPublicUser(user) });
});

export const getProfile = asyncHandler(async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId } });
  if (!user) throw new AppError(404, 'User not found.');
  res.json(toPublicUser(user));
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await prisma.user.update({
    where: { id: req.userId },
    data: req.body,
  });
  res.json(toPublicUser(user));
});
