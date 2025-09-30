import {Router} from 'express';
import Message from '../models/Message.js';

const router = Router();

// GET: List all messages
router.get('/messages', async (req, res) => {
	try {
		const messages = await Message.find().sort({ createdAt: -1 });
		res.json({ message: 'Fetched messages', messages });
	} catch (err) {
		res.status(500).json({ message: 'Failed to fetch messages' });
	}
});

// GET: Get a specific message
router.get('/', async (req, res) => {
	try {
		const doc = await Message.findById(req.params.id);
		if (!doc) return res.status(404).json({ message: 'Message not found' });
		res.json({ message: 'Fetched message', messageData: doc });
	} catch (err) {
		res.status(400).json({ message: 'Invalid id' });
	}
});

// POST: Create a new message
router.post('/', async (req, res) => {
	try {
		const created = await Message.create(req.body);
		res.status(201).json({ message: 'Message created', messageData: created });
	} catch (err) {
		res.status(400).json({ message: 'Failed to create message' });
	}
});

// PUT: Update an existing message
router.put('/:id', async (req, res) => {
	try {
		const updated = await Message.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
		if (!updated) return res.status(404).json({ message: 'Message not found' });
		res.json({ message: 'Message updated', messageData: updated });
	} catch (err) {
		res.status(400).json({ message: 'Failed to update message' });
	}
});

// DELETE: Remove a message by ID (supports query or param)
router.delete('/:id', async (req, res) => {
	try {
		const id = req.query.id || req.body.id;
		if (!id) return res.status(400).json({ message: 'Missing id' });
		const deleted = await Message.findByIdAndDelete(id);
		if (!deleted) return res.status(404).json({ message: 'Message not found' });
		res.json({ message: 'Message deleted' });
	} catch (err) {
		res.status(400).json({ message: 'Failed to delete message' });
	}
});

export default router;

