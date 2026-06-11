import jsonwebtoken from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function generateToken(user) {
	return jsonwebtoken.sign(user, JWT_SECRET);
}

export function verifyToken(token) {
	return jsonwebtoken.verify(token, JWT_SECRET);
}

export function decodeToken(token) {
	return jsonwebtoken.decode(token);
}

export function isTokenValid(token) {
	try {
		jsonwebtoken.verify(token, JWT_SECRET);
		return true;
	} catch (err) {
		return false;
	}
}

export function getTokenFromHeader(req) {
	if (req.headers.authorization && req.headers.authorization.split(' ')[0] === 'Bearer') {
		return req.headers.authorization.split(' ')[1];
	}
	return null;
}
