import express from 'express';
import { UserController } from '../controllers/UserController';

const router = express.Router();

// GET /api/users - Get all users
router.get('/', UserController.getAllUsers);

// GET /api/users/:id - Get user by ID
router.get('/:id', UserController.getUserById);

// POST /api/users - Create a new user
router.post('/', UserController.createUser);

// PUT /api/users/:id - Update user by ID
router.put('/:id', UserController.updateUser);

// DELETE /api/users/:id - Delete user by ID
router.delete('/:id', UserController.deleteUser);

export default router;
