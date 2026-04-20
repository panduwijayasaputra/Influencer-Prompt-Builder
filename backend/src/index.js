import 'dotenv/config';
import express from 'express';
import cors from 'cors';

import authRouter from './routes/auth.js';
import meRouter from './routes/me.js';
import presetsRouter from './routes/presets.js';
import historyRouter from './routes/history.js';

const app = express();

app.use(cors());
app.use(express.json());

app.use(authRouter);
app.use(meRouter);
app.use(presetsRouter);
app.use(historyRouter);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
