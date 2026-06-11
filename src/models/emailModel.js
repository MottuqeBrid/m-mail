import mongoose from 'mongoose';

const emailSchema = new mongoose.Schema(
	{
		from: String,
		to: String,
		raw: String,
	},
	{ timestamps: true },
);

export const Email = mongoose.model('Email', emailSchema);
