const request = require('supertest');
const app = require('../server');

describe('Auth API', () => {
  it('POST /api/auth/register — devrait créer un utilisateur', async () => {
    const res = await request(app).post('/api/auth/register').send({
      nom: 'Test',
      prenom: 'User',
      email: `test${Date.now()}@tanit.tn`,
      password: 'password123',
      role: 'candidat',
    });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('token');
    expect(res.body.user.role).toBe('candidat');
  });

  it('POST /api/auth/login — devrait échouer avec mauvais mdp', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'inexistant@tanit.tn',
      password: 'wrongpassword',
    });
    expect(res.statusCode).toBe(401);
  });

  it('GET /api/health — devrait retourner OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('OK');
  });
});
