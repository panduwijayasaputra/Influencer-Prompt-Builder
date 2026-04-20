import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.use(requireAuth);

// GET /presets?character=X
router.get('/presets', async (req, res) => {
  const { character } = req.query;
  const { rows } = await pool.query(
    `SELECT id, character, name, selections, created_at, updated_at
     FROM presets
     WHERE user_id = $1 AND ($2::text IS NULL OR character = $2)
     ORDER BY updated_at DESC`,
    [req.user.userId, character ?? null]
  );
  res.json(rows);
});

// POST /presets
router.post('/presets', async (req, res) => {
  const { character, name, selections } = req.body;
  if (!character || !name || !selections) {
    return res.status(400).json({ error: 'character, name, and selections required' });
  }
  const { rows } = await pool.query(
    `INSERT INTO presets (user_id, character, name, selections)
     VALUES ($1, $2, $3, $4)
     RETURNING id, character, name, selections, created_at, updated_at`,
    [req.user.userId, character, name, selections]
  );
  res.status(201).json(rows[0]);
});

// PUT /presets/:id
router.put('/presets/:id', async (req, res) => {
  const { name, selections } = req.body;
  const { rows } = await pool.query(
    `UPDATE presets
     SET name = COALESCE($1, name),
         selections = COALESCE($2, selections),
         updated_at = now()
     WHERE id = $3 AND user_id = $4
     RETURNING id, character, name, selections, created_at, updated_at`,
    [name ?? null, selections ?? null, req.params.id, req.user.userId]
  );
  if (!rows.length) return res.status(404).json({ error: 'Preset not found' });
  res.json(rows[0]);
});

// DELETE /presets/:id
router.delete('/presets/:id', async (req, res) => {
  const { rowCount } = await pool.query(
    'DELETE FROM presets WHERE id = $1 AND user_id = $2',
    [req.params.id, req.user.userId]
  );
  if (!rowCount) return res.status(404).json({ error: 'Preset not found' });
  res.status(204).end();
});

export default router;
