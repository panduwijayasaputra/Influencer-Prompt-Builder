import { Router } from 'express';
import prisma from '../prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.use(requireAuth);

/**
 * @openapi
 * /history:
 *   get:
 *     summary: Get prompt history (paginated)
 *     tags: [History]
 *     parameters:
 *       - in: query
 *         name: character
 *         schema:
 *           type: string
 *       - in: query
 *         name: favorite
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 20
 *     responses:
 *       200:
 *         description: List of history entries
 */
router.get('/history', async (req, res) => {
  const { character, favorite, page = 1, limit = 20 } = req.query;
  const history = await prisma.history.findMany({
    where: {
      userId: req.user.userId,
      ...(character ? { character } : {}),
      ...(favorite != null ? { isFavorite: favorite === 'true' } : {}),
    },
    orderBy: { createdAt: 'desc' },
    skip: (parseInt(page) - 1) * parseInt(limit),
    take: parseInt(limit),
    select: { id: true, character: true, selections: true, prompt: true, negPrompt: true, isFavorite: true, createdAt: true },
  });
  res.json(history);
});

/**
 * @openapi
 * /history:
 *   post:
 *     summary: Log a generated prompt
 *     tags: [History]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [character, selections, prompt, negPrompt]
 *             properties:
 *               character:
 *                 type: string
 *               selections:
 *                 type: object
 *               prompt:
 *                 type: string
 *               negPrompt:
 *                 type: string
 *     responses:
 *       201:
 *         description: Created history entry
 */
router.post('/history', async (req, res) => {
  const { character, selections, prompt, negPrompt } = req.body;
  if (!character || !selections || !prompt || !negPrompt) {
    return res.status(400).json({ error: 'character, selections, prompt, negPrompt required' });
  }
  const entry = await prisma.history.create({
    data: { userId: req.user.userId, character, selections, prompt, negPrompt },
    select: { id: true, character: true, selections: true, prompt: true, negPrompt: true, isFavorite: true, createdAt: true },
  });
  res.status(201).json(entry);
});

/**
 * @openapi
 * /history/{id}/favorite:
 *   patch:
 *     summary: Toggle favorite on a history entry
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Updated entry
 *       404:
 *         description: Entry not found
 */
router.patch('/history/:id/favorite', async (req, res) => {
  try {
    const current = await prisma.history.findUniqueOrThrow({
      where: { id: req.params.id, userId: req.user.userId },
      select: { isFavorite: true },
    });
    const entry = await prisma.history.update({
      where: { id: req.params.id },
      data: { isFavorite: !current.isFavorite },
      select: { id: true, isFavorite: true },
    });
    res.json(entry);
  } catch {
    res.status(404).json({ error: 'Entry not found' });
  }
});

/**
 * @openapi
 * /history/{id}:
 *   delete:
 *     summary: Delete a history entry
 *     tags: [History]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Deleted
 *       404:
 *         description: Entry not found
 */
router.delete('/history/:id', async (req, res) => {
  try {
    await prisma.history.delete({
      where: { id: req.params.id, userId: req.user.userId },
    });
    res.status(204).end();
  } catch {
    res.status(404).json({ error: 'Entry not found' });
  }
});

export default router;
