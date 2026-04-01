const request = require('supertest');

const app = require('../../src/app');

describe('Smoke tests', () => {
  it('GET /api/health returns ok', async () => {
    const response = await request(app).get('/api/health');

    expect(response.statusCode).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});

