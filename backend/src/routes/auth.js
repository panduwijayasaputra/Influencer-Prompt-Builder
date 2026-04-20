import { Router } from 'express';
import prisma from '../prisma.js';
import { verifyGoogleToken, signJwt } from '../auth.js';

const router = Router();

/**
 * @openapi
 * /auth/google:
 *   post:
 *     summary: Sign in with Google
 *     tags: [Auth]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [idToken]
 *             properties:
 *               idToken:
 *                 type: string
 *     responses:
 *       200:
 *         description: JWT token and user profile
 *       401:
 *         description: Invalid Google token
 */
router.post('/auth/google', async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ error: 'idToken required' });

  try {
    const payload = await verifyGoogleToken(idToken);
    const { sub: googleId, email, name, picture: avatarUrl } = payload;

    const user = await prisma.user.upsert({
      where: { googleId },
      update: { email, name, avatarUrl },
      create: { googleId, email, name, avatarUrl },
      select: { id: true, email: true, name: true, avatarUrl: true },
    });

    const token = signJwt({ userId: user.id, email: user.email });
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: 'Invalid Google token' });
  }
});

export default router;
