import express from 'express';
import { Email } from '../models/emailModel.js';

const router = express.Router();

router.get('/', async (req, res) => {
	try {
		const { to, page = 1, limit = 20 } = req.query;
		const pageNum = Math.max(1, parseInt(page));
		const limitNum = Math.min(100, Math.max(1, parseInt(limit)));
		const skip = (pageNum - 1) * limitNum;

		const query = to ? { to: to.toLowerCase() } : {};

		const [emails, total] = await Promise.all([
			Email.find(query).sort({ createdAt: -1 }).skip(skip).limit(limitNum).lean(),
			Email.countDocuments(query),
		]);

		res.status(200).json({
			emails,
			pagination: {
				page: pageNum,
				limit: limitNum,
				total,
				pages: Math.ceil(total / limitNum),
			},
		});
	} catch (err) {
		console.error('GET /mail error:', err);
		res.status(500).json({ error: 'Failed to fetch emails' });
	}
});

router.get('/:id', async (req, res) => {
	try {
		const email = await Email.findById(req.params.id);
		if (!email) {
			return res.status(404).json({ error: 'Email not found' });
		}
		res.status(200).json({ email });
	} catch (err) {
		console.error('GET /mail/:id error:', err);
		res.status(500).json({ error: 'Failed to fetch email' });
	}
});

router.post('/', async (req, res) => {
	try {
		const { from, to, raw } = req.body;

		if (!from || !to || !raw) {
			return res.status(400).json({ error: 'Missing required fields: from, to, raw' });
		}
		const email = new Email({
			from: from.toLowerCase(),
			to: to.toLowerCase(),
			raw,
		});

		await email.save();

		res.status(201).json({ success: true });
	} catch (err) {
		console.error('POST /mail error:', err);
		res.status(500).json({ error: 'Failed to save email' });
	}
});

router.delete('/:id', async (req, res) => {
	try {
		const email = await Email.findByIdAndDelete(req.params.id);
		if (!email) {
			return res.status(404).json({ error: 'Email not found' });
		}
		res.status(200).json({ success: true });
	} catch (err) {
		console.error('DELETE /mail/:id error:', err);
		res.status(500).json({ error: 'Failed to delete email' });
	}
});

export default router;
