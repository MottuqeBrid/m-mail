import express from 'express';

const router = express.Router();

router.get('/', (req, res) => {
	console.log(req.body);
	res.status(200).json({ message: 'Mail route is working!' });
});

// router/mailRoute.js
router.post('/', async (req, res) => {
	const { from, to, raw } = req.body;
	console.log(req.body);
	console.log('Incoming email from:', from);

	// Save to MongoDB, process, etc.
	console.log('Email details:', { from, to, raw });

	res.json({ success: true });
});

export default router;
