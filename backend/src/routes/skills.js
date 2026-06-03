const { Router } = require('express');
const prisma     = require('../lib/prisma');

const router = Router();

// GET /api/skills — public, grouped by category
router.get('/', async (req, res, next) => {
  try {
    const skills = await prisma.skill.findMany({
      orderBy: [{ category: 'asc' }, { sortOrder: 'asc' }],
    });

    // Group by category
    const grouped = skills.reduce((acc, skill) => {
      if (!acc[skill.category]) acc[skill.category] = [];
      acc[skill.category].push(skill);
      return acc;
    }, {});

    res.json({ data: grouped, total: skills.length });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
