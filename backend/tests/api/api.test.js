const request = require('supertest');

jest.mock('../../src/modules/auth/auth.service', () => {
    return jest.fn().mockImplementation(() => ({
        login: jest.fn().mockResolvedValue({
            accessToken: 'access-token-1',
            refreshToken: 'refresh-token-1',
            tokenType: 'Bearer',
            expiresIn: '15m',
            sessionId: 'session-1',
            refreshTokenId: 'refresh-token-id-1',
            user: {
                id: 'user-1',
                email: 'admin@site.com',
                roles: ['superadmin'],
                permissions: ['auth.manage']
            }
        }),
        refresh: jest.fn().mockResolvedValue({
            accessToken: 'access-token-2',
            refreshToken: 'refresh-token-2',
            tokenType: 'Bearer',
            expiresIn: '15m',
            sessionId: 'session-1',
            refreshTokenId: 'refresh-token-id-2',
            user: {
                id: 'user-1',
                email: 'admin@site.com',
                roles: ['superadmin'],
                permissions: ['auth.manage']
            }
        }),
        logout: jest.fn().mockResolvedValue({
            success: true
        }),
        logoutAll: jest.fn().mockResolvedValue({
            success: true
        })
    }));
});

describe('Auth cookie flow', () => {
    let app;

    beforeAll(() => {
        app = require('../../src/app');
    });

    test('POST /auth/login debería establecer httpOnly refreshToken cookie y devolver el accessToken', async () => {
        const response = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'admin@site.com',
                password: 'Password123!'
            })
            .expect(200);

        expect(response.body).toMatchObject({
            accessToken: 'access-token-1',
            tokenType: 'Bearer',
            expiresIn: '15m',
            sessionId: 'session-1',
        });

        expect(response.headers['set-cookie']).toBeDefined();

        const cookies = response.headers['set-cookie'].join(';');

        expect(cookies).toContain('refreshToken=');
        expect(cookies).toContain('HttpOnly');
    });

    test('refresh reads refreshToken from cookie and rotates it', async () => {
        const login = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'admin@site.com',
                password: 'Password123!'
            });

        const cookie = login.headers['set-cookie'];

        const response = await request(app)
            .post('/api/auth/refresh')
            .set('Cookie', cookie)
            .set('Origin', 'http://localhost:5173')
            .expect(200);

        expect(response.body).toMatchObject({
            accessToken: 'access-token-2',
            tokenType: 'Bearer',
            expiresIn: '15m',
            sessionId: 'session-1',
        });

        expect(response.headers['set-cookie']).toBeDefined();
        expect(response.headers['set-cookie'].join(';')).toContain('refreshToken=');
        expect(response.headers['set-cookie'].join(';')).toContain('HttpOnly');
    });

    test('logout clears refreshToken cookie', async () => {
        const login = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'admin@site.com',
                password: 'Password123!'
            });

        const cookie = login.headers['set-cookie'];

        const response = await request(app)
            .post('/api/auth/logout')
            .set('Cookie', cookie)
            .set('Origin', 'http://localhost:5173')
            .expect(200);

        expect(response.body).toEqual({ success: true });
        expect(response.headers['set-cookie']).toBeDefined();
        expect(response.headers['set-cookie'].join(';')).toContain('refreshToken=');
    });

    /*test('logoutAll clears refreshToken cookie', async () => {
        const response = await request(app)
            .post('/api/auth/logout-all')
            .set('Authorization', 'Bearer fake-access-token')
            .set('Origin', 'http://localhost:5173')
            .expect(200);

        expect(response.body).toEqual({ success: true });
        expect(response.headers['set-cookie']).toBeDefined();

        const cookieHeader = response.headers['set-cookie'].join(';');
        expect(cookieHeader).toContain('refreshToken=');
        expect(cookieHeader).toContain('Max-Age=0')
    });*/

    test('logoutAll clears refreshToken cookie', async () => {
        // 1. Login
        const login = await request(app)
            .post('/api/auth/login')
            .send({
                email: 'admin@site.com',
                password: 'Password123!'
            });

        const cookies = login.headers['set-cookie'];

        // 2. Logout
        const response = await request(app)
            .post('/api/auth/logoutAll')
            .set('Cookie', cookies)
            .set('Origin', 'http://localhost:5173')
            .expect(200);

        expect(response.body).toEqual({ success: true });
        expect(response.headers['set-cookie']).toBeDefined();
        expect(response.headers['set-cookie'].join(';')).toContain('refreshToken=');
    });
});