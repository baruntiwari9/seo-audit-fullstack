import express from 'express';
import cors from 'cors';

import auditRoutes
    from './routes/auditRoutes.js';

const app = express();

app.use(cors());

app.use(express.json());

app.get(
    '/health',
    (req, res) => {
        res.json({
            status: 'ok'
        });
    }
);

app.use('/api', auditRoutes);

export default app;