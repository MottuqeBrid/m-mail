import express from 'express';
import { Email } from '../models/emailModel.js';
import { userMiddleware } from '../middleware/userMiddleware.js';
import { User } from '../models/userModel.js';

const router = express.Router();

router.get('/:mail', userMiddleware, async (req, res) => {
	try {
		const mail = req.params.mail;
		if (!mail) {
			return res.status(400).json({ error: 'Missing required parameter: mail' });
		}
		const user = await User.findById(req.user.id);
		if (!user) {
			return res.status(403).json({
				message: 'User not found. Please log in again.',
			});
		}
		const { tempMail } = user;
		const hasAccess = tempMail.find((mail) => mail === mail.toLowerCase());
		if (!hasAccess) {
			return res.status(403).json({
				message: 'You do not have access to this email.',
			});
		}
		const emails = await Email.find({ to: mail.toLowerCase() }).sort({ createdAt: -1 });
		res.status(200).json({ emails });
	} catch (err) {
		console.error('GET /mail error:', err);
		res.status(500).json({ error: 'Failed to fetch emails' });
	}
});

router.get('/:mail', userMiddleware, async (req, res) => {
	try {
		const mail = req.params.mail;
		if (!mail) {
			return res.status(400).json({ error: 'Missing required parameter: mail' });
		}
		const user = await User.findById(req.user.id);
		if (!user) {
			return res.status(403).json({
				message: 'User not found. Please log in again.',
			});
		}
		const { tempMail } = user;
		const hasAccess = tempMail.find((mail) => mail === mail.toLowerCase());
		if (!hasAccess) {
			return res.status(403).json({
				message: 'You do not have access to this email.',
			});
		}
		const email = await Email.findOne({ to: mail.toLowerCase() }).sort({ createdAt: -1 });
		if (!email) {
			return res.status(404).json({ error: 'Email not found' });
		}
		res.status(200).json({ email });
	} catch (err) {
		console.error('GET /mail/:mail error:', err);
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

router.post('/create-temp-mail', userMiddleware, async (req, res) => {
	try {
		const { email } = req.body;
		if (!email) {
			return res.status(400).json({ error: 'Missing required fields: email' });
		}
		const user = await User.findById(req.user.id);
		if (!user) {
			return res.status(403).json({
				message: 'User not found. Please log in again.',
			});
		}
		if (user.tempMail.some((mail) => mail === email.toLowerCase())) {
			return res.status(400).json({ error: 'Temporary email already exists for this user' });
		}
		user.tempMail.push(email.toLowerCase());
		await user.save();
		res.status(201).json({ success: true });
	} catch (err) {
		console.error('POST /mail error:', err);
		res.status(500).json({ error: 'Failed to save email' });
	}
});

// router.delete('/:id', async (req, res) => {
// 	try {
// 		const email = await Email.findByIdAndDelete(req.params.id);
// 		if (!email) {
// 			return res.status(404).json({ error: 'Email not found' });
// 		}
// 		res.status(200).json({ success: true });
// 	} catch (err) {
// 		console.error('DELETE /mail/:id error:', err);
// 		res.status(500).json({ error: 'Failed to delete email' });
// 	}
// });

export default router;
