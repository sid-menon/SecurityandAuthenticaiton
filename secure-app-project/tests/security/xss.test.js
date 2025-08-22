import request from 'supertest';
import app from '../../src/app.js';

describe('XSS Protection', () => {
  it('rejects unsafe HTML input', async () => {
    const res = await request(app).post('/login').send({ email: "<script>alert(1)</script>" });
    expect(res.status).toBe(400);
  });
});
