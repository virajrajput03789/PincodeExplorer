const request = require('supertest');
const app = require('../index');

describe('Pincode API Tests', () => {
    
    test('GET / (health check) should return 200 { status: "ok" }', async () => {
        const response = await request(app).get('/');
        expect(response.statusCode).toBe(200);
        expect(response.body).toEqual({ status: "ok" });
    });

    test('GET /api/pincode/560001 should return 200 and array with Karnataka post offices', async () => {
        const response = await request(app).get('/api/pincode/560001');
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body[0].State).toBe('Karnataka');
    });

    test('GET /api/pincode/123 should return 400 invalid format error', async () => {
        const response = await request(app).get('/api/pincode/123');
        expect(response.statusCode).toBe(400);
        expect(response.body.error).toBe("Invalid pincode format");
    });

    test('GET /api/pincode/999999 should return 404 not found', async () => {
        const response = await request(app).get('/api/pincode/999999');
        expect(response.statusCode).toBe(404);
        expect(response.body.error).toBe("No data found for this pincode");
    });

    test('GET /api/area/indiranagar should return 200 and results containing Karnataka', async () => {
        const response = await request(app).get('/api/area/indiranagar');
        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.some(po => po.State === 'Karnataka')).toBe(true);
    });
});
