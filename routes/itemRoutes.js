import express from 'express';
import { checkLogin } from '../middleware/auth.js';
import {
  home, listItems, showItem, newItemForm, createItem,
  editItemForm, updateItem, deleteItem, createClaim
} from '../controllers/itemController.js';

const router = express.Router();

router.get('/', home);
router.get('/items', listItems);

// '/items/new' must come before '/items/:id'
router.get('/items/new', checkLogin, newItemForm);
router.post('/items', checkLogin, createItem);

router.get('/items/:id', showItem);
router.get('/items/:id/edit', checkLogin, editItemForm);
router.post('/items/:id/update', checkLogin, updateItem);
router.post('/items/:id/delete', checkLogin, deleteItem);
router.post('/items/:id/claim', checkLogin, createClaim);

export default router;