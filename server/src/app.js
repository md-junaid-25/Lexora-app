import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes.js';
import wordRoutes from './routes/words.routes.js';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/auth', authRoutes);
app.use('/api/words', wordRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

export default app;
