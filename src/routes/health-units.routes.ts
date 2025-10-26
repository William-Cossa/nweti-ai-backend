import { Router } from 'express';

const router = Router();

// Health Units endpoints
router.get('/', (req, res) => {
  res.status(200).json({ message: 'Get all health units' });
});

export default router;
