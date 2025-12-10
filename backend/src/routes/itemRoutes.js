
import express from 'express';
import auth from '../middleware/authMiddleware.js';
import { getItems, createItem, updateItem, deleteItem } from '../controllers/itemController.js';

const router = express.Router();

router.get('/', auth, getItems);
router.post('/', auth, createItem);
router.put('/:id', auth, updateItem);
router.delete('/:id', auth, deleteItem);

export default router;
