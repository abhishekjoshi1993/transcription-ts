import express from 'express';
import path from 'path';
import transcriptionRoutes from './routes/transcriptionRoutes';

const app = express();
app.use(express.json());
app.use('/api', transcriptionRoutes);
app.use(express.static(path.join(__dirname, '..', 'public')));
app.get('/health', (req, res) => res.json({ ok: true }));
export default app;