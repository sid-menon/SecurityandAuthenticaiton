import request from 'supertest';
import app from '../../src/app.js';
import jwt from 'jsonwebtoken';

const SECRET = 'your-secret-key';

describe('RBAC', () => {
  it('prevents non-admin from admin route', async () => {
    const token = jwt.sign({ sub: 'u1', roles: ['user'] }, SECRET, { audience:'myapp', issuer:'myapp-auth' });
    const res = await request(app).post('/admin/create-user').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(403);
  });
});
