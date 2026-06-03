const { Router } = require('express');
const prisma     = require('../lib/prisma');

const router = Router();

// GET /api/experience — public, sorted by startDate DESC
router.get('/', async (req, res, next) => {
  try {
    const experiences = await prisma.experience.findMany({
      orderBy: { startDate: 'desc' },
    });
    res.json({ data: experiences, total: experiences.length });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
