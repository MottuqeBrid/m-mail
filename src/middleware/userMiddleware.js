import { verifyToken } from '../lib/jwt';

export const userMiddleware = async (req, res, next) => {
	const token = req.headers.authorization.split(' ')[1];
	if (!token) {
		return res.status(401).json({ status: false, message: 'Unauthorized' });
	}
	try {
		const user = await verifyToken(token);
		req.user = user;
		next();
	} catch (err) {
		return res.status(401).json({ status: false, message: 'Unauthorized' });
	}
};
