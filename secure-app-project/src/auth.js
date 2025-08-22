import jwt from 'jsonwebtoken';

const SECRET = 'your-secret-key';

export default function authMiddleware(req,res,next) {
  const header = req.headers['authorization'];
  if (!header) return res.status(401).send('Missing token');
  const token = header.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET, {
      audience: 'myapp',
      issuer: 'myapp-auth'
    });
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).send('Invalid token');
  }
}

export function requireRole(role) {
  return (req,res,next) => {
    if (!req.user?.roles?.includes(role)) {
      return res.status(403).send('Forbidden');
    }
    next();
  };
}
