import { env } from 'cloudflare:workers';
import { httpServerHandler } from 'cloudflare:node';
import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import mongoose from 'mongoose';
import { connectDB } from './lib/db.js';

// import routes
import mailRoute from './router/mailRoute.js';

dotenv.config();

const app = express();
app.use(
	cors({
		origin: '*', // Allow all origins (you can specify specific origins if needed)
		credentials: true, // Allow cookies to be sent with requests
	}),
);
app.use(express.json());

// Connect to MongoDB
// ✅ Connect inside middleware — NOT at top level
app.use(async (req, res, next) => {
	await connectDB();
	next();
});

// Routes
app.use('/mail', mailRoute);

// Health check endpoint
app.get('/', (req, res) => {
	res.status(200).json({ message: 'this is a health check' });
});

app.listen(3000);
export default httpServerHandler({ port: 3000 });
