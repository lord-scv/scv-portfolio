const { Router } = require('express');
const { z }      = require('zod');
const prisma     = require('../lib/prisma');
const { requireAuth } = require('../middleware/auth');
const { validate }    = require('../middleware/validate');

const router = Router();

const projectSchema = z.object({
  title:       z.string().min(1).max(120),
  description: z.string().min(1),
  thumbnail:   z.string().url().optional().nullable(),
  techStack:   z.array(z.string()).default([]),
  githubUrl:   z.string().url().optional().nullable(),
  liveUrl:     z.string().url().optional().nullable(),
  featured:    z.boolean().default(false),
  sortOrder:   z.number().int().default(0),
});

// GET /api/projects — public
router.get('/', async (req, res, next) => {
  try {
    const projects = await prisma.project.findMany({
      orderBy: [{ featured: 'desc' }, { sortOrder: 'asc' }],
    });
    res.json({ data: projects, total: projects.length });
  } catch (err) {
    next(err);
  }
});

// GET /api/projects/:id — public
router.get('/:id', async (req, res, next) => {
  try {
    const project = await prisma.project.findUnique({
      where: { id: Number(req.params.id) },
    });
    if (!project) {
      return res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Project not found.' } });
    }
    res.json({ data: project });
  } catch (err) {
    next(err);
  }
});

// POST /api/projects — admin only
router.post('/', requireAuth, validate(projectSchema), async (req, res, next) => {
  try {
    const project = await prisma.project.create({ data: req.body });
    res.status(201).json({ data: project });
  } catch (err) {
    next(err);
  }
});

// PUT /api/projects/:id — admin only
router.put('/:id', requireAuth, validate(projectSchema.partial()), async (req, res, next) => {
  try {
    const project = await prisma.project.update({
      where: { id: Number(req.params.id) },
      data:  req.body,
    });
    res.json({ data: project });
  } catch (err) {
    next(err);
  }
});

// DELETE /api/projects/:id — admin only
router.delete('/:id', requireAuth, async (req, res, next) => {
  try {
    await prisma.project.delete({ where: { id: Number(req.params.id) } });
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});

module.exports = router;
