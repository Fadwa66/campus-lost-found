import express from 'express';
import { listItems, getItem } from '../controllers/apiController.js';

const router = express.Router();

router.get('/items', listItems);
router.get('/items/:id', getItem);

export default router;