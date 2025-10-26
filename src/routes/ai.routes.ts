import { Router } from 'express';

const router = Router();

// AI endpoints
router.post('/analyze/:child_id', (req, res) => {
  res.status(200).json({ message: `Analyze data for child with id ${req.params.child_id}` });
});

router.get('/recommendations/:child_id', (req, res) => {
  res.status(200).json({ message: `Get AI recommendations for child with id ${req.params.child_id}` });
});

export default router;
