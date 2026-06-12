import { httpServerHandler } from 'cloudflare:node';
import express from 'express';
import cors from 'cors';
import { connectDB } from './lib/db.js';
import mailRoute from './router/mailRoute.js';
import userRoute from './router/userRoute.js';

const app = express();

app.use(
	cors({
		origin: ['http://localhost:5173', 'http://localhost:5174', 'https://m-mail-frontend.pages.dev'],
		credentials: true,
	}),
);
app.use(express.json());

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
app.use('/user', userRoute);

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
