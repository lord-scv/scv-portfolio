const { Router }  = require('express');
const { z }       = require('zod');
const bcrypt      = require('bcryptjs');
const jwt         = require('jsonwebtoken');
const prisma      = require('../lib/prisma');
const { validate } = require('../middleware/validate');

const router = Router();

const loginSchema = z.object({
  email:    z.string().email(),
  password: z.string().min(1),
});

// POST /api/auth/login
router.post('/login', validate(loginSchema), async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin) {
      return res.status(401).json({
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
    }

    const valid = await bcrypt.compare(password, admin.passwordHash);
    if (!valid) {
      return res.status(401).json({
        error: { code: 'INVALID_CREDENTIALS', message: 'Invalid email or password.' },
      });
    }

    const token = jwt.sign(
      { id: admin.id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );

    res.json({ data: { token, adminId: admin.id } });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/logout — client discards token; endpoint is informational
router.post('/logout', (req, res) => {
  res.json({ data: { message: 'Logged out successfully.' } });
});

module.exports = router;
