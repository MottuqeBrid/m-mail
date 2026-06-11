import mongoose from 'mongoose';

let isConnected = false;

async function connectDB() {
	try {
		const uri = process.env.MONGO_URI;

		await mongoose.connect(uri, {
			serverSelectionTimeoutMS: 5000,
		});

		isConnected = true;
		console.log('MongoDB connected!');
	} catch (error) {
		console.error('MongoDB connection error:', error);
	}
}

export { connectDB };
