import express from 'express';
import { dashboard, approveClaim, rejectClaim } from '../controllers/adminController.js';

const router = express.Router();

// These routes are protected in app.js by checkLogin and checkAdmin
router.get('/', dashboard);
router.post('/claims/:id/approve', approveClaim);
router.post('/claims/:id/reject', rejectClaim);

export default router;