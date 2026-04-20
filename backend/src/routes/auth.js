import { Router } from 'express';
import pool from '../db.js';
import { verifyGoogleToken, signJwt } from '../auth.js';

const router = Router();

router.post('/auth/google', async (req, res) => {
  const { idToken } = req.body;
  if (!idToken) return res.status(400).json({ error: 'idToken required' });

  try {
    const payload = await verifyGoogleToken(idToken);
    const { sub: google_id, email, name, picture: avatar_url } = payload;

    const { rows } = await pool.query(
      `INSERT INTO users (google_id, email, name, avatar_url)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (google_id) DO UPDATE
         SET email = EXCLUDED.email,
             name = EXCLUDED.name,
             avatar_url = EXCLUDED.avatar_url
       RETURNING id, email, name, avatar_url`,
      [google_id, email, name, avatar_url]
    );

    const user = rows[0];
    const token = signJwt({ userId: user.id, email: user.email });
    res.json({ token, user });
  } catch (err) {
    console.error(err);
    res.status(401).json({ error: 'Invalid Google token' });
  }
});

export default router;
