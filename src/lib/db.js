import mongoose from 'mongoose';

let isConnected = false;

async function connectDB() {
	if (isConnected) return;

	await mongoose.connect(process.env.MONGO_URI);
	isConnected = true;
}

export { connectDB };
