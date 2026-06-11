import mongoose from 'mongoose';

const userSchema = new mongoose.Schema(
	{
		email: {
			type: String,
			required: true,
			unique: true,
		},
		password: {
			type: String,
			required: true,
		},
		name: {
			type: String,
			required: true,
		},
		role: {
			type: String,
			enum: ['user', 'admin'],
			default: 'user',
		},
		tempMail: [
			{
				email: {
					type: String,
				},
				messageId: {
					type: mongoose.Schema.Types.ObjectId,
					ref: 'Email',
				},
			},
		],
	},
	{ timestamps: true },
);
export const User = mongoose.model('User', userSchema);
