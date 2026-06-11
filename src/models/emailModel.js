import mongoose from 'mongoose';

const emailSchema = new mongoose.Schema(
	{
		from: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
		},
		to: {
			type: String,
			required: true,
			trim: true,
			lowercase: true,
			index: true,
		},
		raw: {
			type: String,
			required: true,
			maxlength: 102400,
		},
	},
	{ timestamps: true },
);

emailSchema.index({ createdAt: 1 });

export const Email = mongoose.model('Email', emailSchema);
