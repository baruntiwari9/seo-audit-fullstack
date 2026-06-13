import express from 'express';

import {
    startAudit,
    getAudit
} from '../controllers/auditController.js';

const router = express.Router();

router.post(
    '/audit',
    startAudit
);

router.get(
    '/audit/:auditId',
    getAudit
);

export default router;