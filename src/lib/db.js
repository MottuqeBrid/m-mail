import mongoose from 'mongoose';

async function connectDB() {
	const uri = process.env.MONGO_URI;

	if (!uri) {
		throw new Error('MONGO_URI is not set');
	}

	if (mongoose.connections[0].readyState === 1) {
		return;
	}

	await mongoose.connect(uri, {
		serverSelectionTimeoutMS: 5000,
	});
}

export { connectDB };
