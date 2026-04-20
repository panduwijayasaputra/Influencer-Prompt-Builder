import { Router } from 'express';
import pool from '../db.js';
import { requireAuth } from '../middleware/requireAuth.js';

const router = Router();

router.use(requireAuth);

// GET /history?character=X&favorite=true&page=1&limit=20
router.get('/history', async (req, res) => {
  const { character, favorite, page = 1, limit = 20 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  const { rows } = await pool.query(
    `SELECT id, character, selections, prompt, neg_prompt, is_favorite, created_at
     FROM history
     WHERE user_id = $1
       AND ($2::text IS NULL OR character = $2)
       AND ($3::boolean IS NULL OR is_favorite = $3)
     ORDER BY created_at DESC
     LIMIT $4 OFFSET $5`,
    [
      req.user.userId,
      character ?? null,
      favorite != null ? favorite === 'true' : null,
      parseInt(limit),
      offset,
    ]
  );
  res.json(rows);
});

// POST /history
router.post('/history', async (req, res) => {
  const { character, selections, prompt, neg_prompt } = req.body;
  if (!character || !selections || !prompt || !neg_prompt) {
    return res.status(400).json({ error: 'character, selections, prompt, neg_prompt required' });
  }
  const { rows } = await pool.query(
    `INSERT INTO history (user_id, character, selections, prompt, neg_prompt)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, character, selections, prompt, neg_prompt, is_favorite, created_at`,
    [req.user.userId, character, selections, prompt, neg_prompt]
  );
  res.status(201).json(rows[0]);
});

// PATCH /history/:id/favorite
router.patch('/history/:id/favorite', async (req, res) => {
  const { rows } = await pool.query(
    `UPDATE history
     SET is_favorite = NOT is_favorite
     WHERE id = $1 AND user_id = $2
     RETURNING id, is_favorite`,
    [req.params.id, req.user.userId]
  );
  if (!rows.length) return res.status(404).json({ error: 'Entry not found' });
  res.json(rows[0]);
});

// DELETE /history/:id
router.delete('/history/:id', async (req, res) => {
  const { rowCount } = await pool.query(
    'DELETE FROM history WHERE id = $1 AND user_id = $2',
    [req.params.id, req.user.userId]
  );
  if (!rowCount) return res.status(404).json({ error: 'Entry not found' });
  res.status(204).end();
});

export default router;
