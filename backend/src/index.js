import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';

import authRouter from './routes/auth.js';
import meRouter from './routes/me.js';
import presetsRouter from './routes/presets.js';
import historyRouter from './routes/history.js';

const app = express();

app.use(cors());
app.use(express.json());

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: '3.0.0',
    info: { title: 'Influencer Prompt Builder API', version: '1.0.0' },
    components: {
      securitySchemes: {
        bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
      },
    },
    security: [{ bearerAuth: [] }],
  },
  apis: ['./src/routes/*.js'],
});

app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(authRouter);
app.use(meRouter);
app.use(presetsRouter);
app.use(historyRouter);

const PORT = process.env.PORT ?? 3000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
