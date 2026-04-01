# AGENTS.md - DulcesMomentos Backend

## Project Overview

**DulcesMomentos** is a REST API built with **Express + Sequelize (MySQL)** using **MVC architecture with Repository pattern**. It features JWT authentication with refresh token rotation and RBAC (Role-Based Access Control) using `resource.action` permission format.

### Core Stack
- **Framework**: Express.js
- **ORM**: Sequelize 6.x (MySQL 8+)
- **Authentication**: JWT (access + refresh tokens with rotation)
- **Authorization**: RBAC with `resource.action` conventions
- **Database**: MySQL 8+ with migrations (sequelize-cli)
- **Testing**: Jest + Supertest
- **Documentation**: Swagger/OpenAPI 3.0

## Architecture Patterns

### Layered Architecture: Controller → Service → Repository → Model

Each module follows strict separation of concerns:

```
/src/modules/{feature}/
├── {feature}.controller.js   # HTTP handlers, request validation
├── {feature}.service.js       # Business logic, throws HttpError
├── {feature}.repository.js    # Sequelize model interactions
└── {feature}.routes.js        # Express router definitions
```

**Key principle**: Controllers call Services, Services call Repositories. Errors propagate as `HttpError` exceptions to the error middleware.

### Base Classes for Code Reuse

All CRUD modules inherit from shared base classes in `/src/modules/_shared/crud/`:

- **BaseRepository**: `create()`, `findById()`, `findAll()`, `updateById()`, `deleteById()`
- **BaseService**: extends repository methods, adds error handling (404 → HttpError)
- **BaseController**: HTTP handlers with automatic `try/catch` and `next(error)` pattern
- **createCrudRouter()**: Factory function to scaffold REST routes with optional middleware per operation

Example: `UserRepository` extends `BaseRepository`, `UserService` extends `BaseService`.

### Data Consistency: UUID Primary Keys & Timestamps

- All models use `UUID` (`UUIDV4` default) as primary key, never auto-increment integers
- All tables include `createdAt` and `updatedAt` (Sequelize auto-manages these)
- Foreign keys follow `{tableName}Id` naming (e.g., `userId`, `roleId`)

## Authentication & Authorization

### JWT Tokens

- **Access Token**: Short-lived (15min default), contains `sub`, `email`, `roles`, `permissions`
- **Refresh Token**: Long-lived (7 days default), single-use with rotation; stored hashed (SHA256)
- **Session ID**: Per-device identifier, preserved during refresh to track token chains
- **Delivery**: Refresh token is sent and read through an `httpOnly` cookie, not exposed in JSON

Secrets via env vars: `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`, `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_EXPIRES_IN_DAYS`

### Cookie-Based Refresh Session

- Refresh cookie should be configured with:
    - `httpOnly: true`
    - `secure: true` in production
    - `sameSite: 'lax'` or `sameSite: 'strict'`
- Frontend must send requests with credentials enabled (`credentials: 'include'` or `withCredentials: true`)
- `login` sets the cookie, `refresh` reads the cookie, `logout` clears the cookie

### CSRF Protection

Because refresh/logout use cookies, CSRF protection must be enabled for those endpoints.

Recommended defenses:
- Validate `Origin` / `Referer`
- Keep `SameSite` enabled on the refresh cookie
- Use `Secure` in production
- Optionally add a dedicated CSRF token strategy if the frontend/backend are cross-site

### RBAC Convention: `resource.action`

Permissions follow format `resource.action` (e.g., `users.read`, `orders.create`). Roles aggregate permissions via many-to-many relationships (Role → RolePermission ← Permission).

**Special handling**: Use `authorize()` middleware with `override` function for exceptions (e.g., user reading own profile):

```javascript
router.get(
  '/me',
  authenticate,
  authorize('users.read', { override: (req) => req.user.sub === req.params.id }),
  controller.me
);
```

### Refresh Token Rotation & Session Security

- On refresh, old token is revoked and replaced (linked via `replacedByTokenId`)
- If revoked token is reused, entire session is revoked (detect replays)
- `logout` revokes single session; `logout-all` revokes all user sessions
- Session tracking via `sessionId` in refresh token payload
- Refresh token is persisted only as a SHA256 hash in the database

**Auth flow**:
1. `POST /auth/login` → returns `{ accessToken, sessionId, user... }` and sets refresh cookie
2. `POST /auth/refresh` → reads cookie, returns new access token, rotates refresh cookie
3. Token reuse detection automatically revokes session on suspicious activity
4. `POST /auth/logout` → clears cookie and revokes session
5. `POST /auth/logout-all` → clears cookie and revokes all sessions for the user

## Critical Developer Workflows

### Database Migrations

Use Sequelize CLI; migrations are timestamped files in `/src/database/migrations/`:

```bash
npm run db:migrate          # Run all pending migrations
npm run db:migrate:undo     # Undo last migration
npm run db:seed             # Run all seeders
npm run db:seed:undo:all    # Undo all seeders
```

Seeders in `/src/database/seeders/` populate initial RBAC data (roles, permissions, users).

### Running & Testing

```bash
npm run dev              # Start with nodemon (watch mode)
npm start               # Production start
npm test                # Jest with --runInBand (sequential)
```

Health check: `GET /api/health` (unprotected) for deployment verification.

### Auth Testing Notes

- Use **Jest + Supertest**
- For auth cookie flows, validate:
    - `Set-Cookie` header on login/refresh/logout
    - cookie presence and clearing
    - `Origin` / `Referer` behavior for CSRF-protected routes
- Prefer integration tests with `request(app)` or `request.agent(app)` for cookie handling

## Module Extension Guide

To add a new feature (e.g., `products`):

1. **Create routes**: `/src/modules/products/product.routes.js`
2. **Create controller**: extends BaseController, bind method context in constructor
3. **Create service**: extends BaseService, override `list()` or `getById()` for custom logic
4. **Create repository**: extends BaseRepository, add custom query methods (e.g., `findByName()`)
5. **Register in `/src/routes/index.js`**: `router.use('/products', productRoutes);`
6. **Add Swagger JSDoc**: Document endpoints with `@swagger` comments in routes file

### Service Error Handling Pattern

Always throw `HttpError` in services; catch and handle in controllers:

```javascript
async getById(id) {
  const entity = await this.repository.findById(id);
  if (!entity) {
    throw new HttpError(404, 'Resource not found');
  }
  return entity;
}
```

## Project Conventions

### Error Responses

The error handler (`/src/middlewares/error-handler.js`) catches `HttpError` and `HttpError` instances and formats as JSON:

```json
{
  "message": "Missing permission: users.edit",
  "details": { /* optional */ },
  "stack": "..." /* only in dev */
}
```

### Authentication Middleware Usage

```javascript
const authenticate = require('../../middlewares/authenticate');
const authorize = require('../../middlewares/authorize');

// In routes:
router.post('/protected', authenticate, authorize('resource.action'), controller.handler);
```

`authenticate` extracts JWT from the `Authorization: Bearer {token}` header and attaches `req.user` (payload). `authorize` checks `req.user.permissions` array.

### Configuration

Environment variables in `.env` (see `env.js` for defaults):
- `NODE_ENV`: development | test | production
- `PORT`: 3000
- `DB_*`: MySQL connection details
- `JWT_*`: Token secrets and expiry
- `CLIENT_URL`: frontend origin allowed for CORS/CSRF validation
- `COOKIE_SECURE`: enables secure cookies in production
- `COOKIE_SAME_SITE`: cookie sameSite policy (`lax` or `strict`)

## Key File References

| File | Purpose |
|------|---------|
| `/src/app.js` | Express setup: helmet, CORS with credentials, swagger, routes, error handler |
| `/src/server.js` | Server startup, DB connection |
| `/src/config/env.js` | Centralized env variable loading |
| `/src/config/database.js` | Sequelize configuration by environment |
| `/src/middlewares/authenticate.js` | JWT extraction and verification |
| `/src/middlewares/error-handler.js` | Global error handling |
| `/src/middlewares/csrf.js` | Origin/Referer-based CSRF protection for cookie endpoints |
| `/src/database/models/index.js` | Auto-loader for all Sequelize models |
| `/src/modules/_shared/crud/*` | Reusable base classes (copy pattern) |
| `/src/modules/{feature}/*.js` | Feature-specific MVC files |

## Common Pitfalls

1. **Forget to bind methods in Controller constructor**: Controllers extend BaseController; ensure custom methods are bound: `this.myMethod = this.myMethod.bind(this)`
2. **Model associations must use correct case**: `belongsToMany` uses `as: 'roles'` (plural); `hasMany` uses `as: 'refreshTokens'` (matches usage in queries)
3. **Repository custom queries**: Always include related data in Service (e.g., `findByIdWithAccess()` loads roles+permissions for auth context)
4. **Sanitize sensitive fields**: Services like `UserService.sanitize()` remove `passwordHash` before returning
5. **Session ID preservation**: When rotating tokens, always pass `options.sessionId` to `issueTokenPair()` to maintain device chain
6. **Cookie auth flow**: Refresh/logout endpoints must read cookie token, not expect refresh token in request body
7. **CSRF checks**: Cookie-based auth endpoints should validate `Origin`/`Referer`

## Testing

- Smoke test for health endpoint: `/tests/smoke/health.test.js`
- Auth integration tests should verify:
    - login sets `Set-Cookie`
    - refresh reads cookie and rotates token
    - logout clears cookie
    - invalid/missing origin is rejected on CSRF-protected routes
- Run tests in band: `npm test` (sequential, avoids DB race conditions)
- Setup test DB automatically via `NODE_ENV=test` in `database.js`