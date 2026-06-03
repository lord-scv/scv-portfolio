const { Router } = require('express');
const { z }      = require('zod');
const prisma     = require('../lib/prisma');
const { requireAuth } = require('../middleware/auth');
const { validate }    = require('../middleware/validate');
const { sendContactEmail, sendAutoReply } = require('../email/mailer');

const router = Router();

const contactSchema = z.object({
  name:    z.string().min(1, 'Name is required.').max(120),
  email:   z.string().email('A valid email is required.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

// POST /api/contact — public (rate-limited in server.js)
router.post('/', validate(contactSchema), async (req, res, next) => {
  try {
    const { name, email, message } = req.body;

    // Persist to DB
    const contactMessage = await prisma.contactMessage.create({
      data: { name, email, message },
    });

    // Fire-and-forget emails (don't fail the request if email fails)
    Promise.all([
      sendContactEmail({ name, email, message }),
      sendAutoReply({ name, email }),
    ]).catch((err) => console.error('[mailer]', err));

    res.status(201).json({
      data: { id: contactMessage.id, message: 'Your message has been sent!' },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/admin/messages — admin only
router.get('/admin', requireAuth, async (req, res, next) => {
  try {
    const messages = await prisma.contactMessage.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.json({ data: messages, total: messages.length });
  } catch (err) {
    next(err);
  }
});

// PATCH /api/admin/messages/:id — mark as read
router.patch('/admin/:id', requireAuth, async (req, res, next) => {
  try {
    const msg = await prisma.contactMessage.update({
      where: { id: Number(req.params.id) },
      data:  { read: true },
    });
    res.json({ data: msg });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
