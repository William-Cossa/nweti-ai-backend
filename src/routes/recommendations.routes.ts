import { Router } from 'express';

const router = Router();

// Recommendations endpoints
router.get('/:child_id', (req, res) => {
  res.status(200).json({ message: `Get recommendations for child with id ${req.params.child_id}` });
});

export default router;
