import express from 'express';
import { Email } from '../models/emailModel';

const router = express.Router();

router.get('/', async (req, res) => {
	const emails = await Email.find().sort({ createdAt: -1 }).limit(10);
	res.status(200).json({ emails });
});

// router/mailRoute.js
router.post('/', async (req, res) => {
	const { from, to, raw } = req.body;
	console.log(req.body);
	console.log('Incoming email from:', from);
	const email = new Email({
		from,
		to,
		raw,
	});
	await email.save();
	// Save to MongoDB, process, etc.
	console.log('Email details:', { from, to, raw });

	res.json({ success: true });
});

export default router;
