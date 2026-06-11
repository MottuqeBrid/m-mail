import { httpServerHandler } from 'cloudflare:node';
import express from 'express';
import cors from 'cors';
import { connectDB } from './lib/db.js';
import mailRoute from './router/mailRoute.js';

const app = express();

app.use(
	cors({
		origin: '*',
	}),
);
app.use(express.json({ limit: '500kb' }));

let dbConnected = false;

app.use(async (req, res, next) => {
	if (!dbConnected) {
		try {
			await connectDB();
			dbConnected = true;
		} catch (err) {
			return res.status(503).json({ error: 'Database unavailable' });
		}
	}
	next();
});

app.use('/mail', mailRoute);

app.get('/', (req, res) => {
	res.status(200).json({ message: 'm-mail API is running' });
});

app.use((err, req, res, next) => {
	console.error('Unhandled error:', err);
	res.status(500).json({ error: 'Internal server error' });
});
app.listen(3000, () => {
	console.log('m-mail API server is running on port 3000');
});
export default httpServerHandler({ port: 3000 });
