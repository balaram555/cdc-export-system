const request = require('supertest');
const app = require('../src/app');

describe('Health API', () => {
  it('should return ok', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});

describe('Full Export API', () => {
  it('should fail without header', async () => {
    const res = await request(app).post('/exports/full');
    expect(res.statusCode).toBe(400);
  });

  it('should start export with header', async () => {
    const res = await request(app)
      .post('/exports/full')
      .set('X-Consumer-ID', 'test-user');

    expect(res.statusCode).toBe(202);
    expect(res.body.status).toBe("started");
  });
});

describe('Watermark API', () => {
  it('should return 404 for new user', async () => {
    const res = await request(app)
      .get('/exports/watermark')
      .set('X-Consumer-ID', 'new-user');

    expect(res.statusCode).toBe(404);
  });
});

describe('Incremental Export API', () => {
  it('should start incremental export', async () => {
    const res = await request(app)
      .post('/exports/incremental')
      .set('X-Consumer-ID', 'test-user');

    expect(res.statusCode).toBe(202);
  });
});

jest.mock('../src/services/exportService', () => ({
  fullExport: jest.fn(),
  incrementalExport: jest.fn(),
  deltaExport: jest.fn()
}));