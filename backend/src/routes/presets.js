import { Router } from 'express';
import prisma from '../prisma.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.use(requireAuth);

/**
 * @openapi
 * /presets:
 *   get:
 *     summary: List presets for a character
 *     tags: [Presets]
 *     parameters:
 *       - in: query
 *         name: character
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of presets
 */
router.get('/presets', async (req, res) => {
  const { character } = req.query;
  const presets = await prisma.preset.findMany({
    where: {
      userId: req.user.userId,
      ...(character ? { character } : {}),
    },
    orderBy: { updatedAt: 'desc' },
    select: { id: true, character: true, name: true, selections: true, createdAt: true, updatedAt: true },
  });
  res.json(presets);
});

/**
 * @openapi
 * /presets:
 *   post:
 *     summary: Create a preset
 *     tags: [Presets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [character, name, selections]
 *             properties:
 *               character:
 *                 type: string
 *               name:
 *                 type: string
 *               selections:
 *                 type: object
 *     responses:
 *       201:
 *         description: Created preset
 */
router.post('/presets', async (req, res) => {
  const { character, name, selections } = req.body;
  if (!character || !name || !selections) {
    return res.status(400).json({ error: 'character, name, and selections required' });
  }
  const preset = await prisma.preset.create({
    data: { userId: req.user.userId, character, name, selections },
    select: { id: true, character: true, name: true, selections: true, createdAt: true, updatedAt: true },
  });
  res.status(201).json(preset);
});

/**
 * @openapi
 * /presets/{id}:
 *   put:
 *     summary: Update a preset
 *     tags: [Presets]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               selections:
 *                 type: object
 *     responses:
 *       200:
 *         description: Updated preset
 *       404:
 *         description: Preset not found
 */
router.put('/presets/:id', async (req, res) => {
  const { name, selections } = req.body;
  try {
    const preset = await prisma.preset.update({
      where: { id: req.params.id, userId: req.user.userId },
      data: {
        ...(name !== undefined ? { name } : {}),
        ...(selections !== undefined ? { selections } : {}),
      },
      select: { id: true, character: true, name: true, selections: true, createdAt: true, updatedAt: true },
    });
    res.json(preset);
  } catch {
    res.status(404).json({ error: 'Preset not found' });
  }
});

/**
 * @openapi
 * /presets/{id}:
 *   delete:
 *     summary: Delete a preset
 *     tags: [Presets]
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
 *         description: Preset not found
 */
router.delete('/presets/:id', async (req, res) => {
  try {
    await prisma.preset.delete({
      where: { id: req.params.id, userId: req.user.userId },
    });
    res.status(204).end();
  } catch {
    res.status(404).json({ error: 'Preset not found' });
  }
});

export default router;
