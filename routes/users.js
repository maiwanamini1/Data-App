import { Router } from 'express';
import User from '../models/User.js';

const router = Router();

// GET: List all users
router.get('/', async (req, res) => {
    try {
        const users = await User.find().sort({ createdAt: -1 });
        res.json({ message: 'Fetched users', users });
    } catch (err) {
        res.status(500).json({ message: 'Failed to fetch users' });
    }
});

// GET: Get a specific user by ID
router.get('/:id', async (req, res) => {
    try {
        const doc = await User.findById(req.params.id);
        if (!doc) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'Fetched user', userData: doc });
    } catch (err) {
        res.status(400).json({ message: 'Invalid id' });
    }
});

// POST: Create a new user
router.post('/', async (req, res) => {
    try {
        const created = await User.create(req.body);
        res.status(201).json({ message: 'User created', userData: created });
    } catch (err) {
        res.status(400).json({ message: 'Failed to create user' });
    }
});

// PUT: Update an existing user
router.put('/:id', async (req, res) => {
    try {
        const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
        if (!updated) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User updated', userData: updated });
    } catch (err) {
        res.status(400).json({ message: 'Failed to update user' });
    }
});

// DELETE: Remove a user by ID
router.delete('/:id', async (req, res) => {
    try {
        const deleted = await User.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'User not found' });
        res.json({ message: 'User deleted' });
    } catch (err) {
        res.status(400).json({ message: 'Failed to delete user' });
    }
});

export default router;

