import express from 'express';
import bodyParser from 'body-parser';
import authMiddleware, { requireRole } from './auth.js';
import { z } from 'zod';

const app = express();
app.use(bodyParser.json());

// Validation schema
const userSchema = z.object({
  email: z.string().email(),
  role: z.enum(['user','admin'])
});

app.post('/login', (req,res) => {
  try {
    const data = userSchema.parse(req.body);
    res.json({ message: "Login successful", data });
  } catch (e) {
    res.status(400).json({ error: "Invalid input" });
  }
});

app.post('/admin/create-user', authMiddleware, requireRole('admin'), (req,res) => {
  res.json({ message: "Admin route accessed" });
});

export default app;
