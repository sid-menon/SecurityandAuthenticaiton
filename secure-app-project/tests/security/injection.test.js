import request from 'supertest';
import app from '../../src/app.js';

describe('SQL Injection Protection', () => {
  it('blocks SQL injection payload', async () => {
    const res = await request(app).post('/login').send({ email: "a' OR '1'='1" });
    expect(res.status).toBe(400);
  });
});
