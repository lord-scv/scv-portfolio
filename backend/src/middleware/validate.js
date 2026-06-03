const { z } = require('zod');

/**
 * Returns Express middleware that validates req.body against a Zod schema.
 * On failure responds with 400 + structured error.
 * @param {import('zod').ZodSchema} schema
 */
function validate(schema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      const first = result.error.issues[0];
      return res.status(400).json({
        error: {
          code:    'VALIDATION_ERROR',
          message: first.message,
          field:   first.path.join('.'),
          issues:  result.error.issues,
        },
      });
    }
    req.body = result.data;
    next();
  };
}

module.exports = { validate };
