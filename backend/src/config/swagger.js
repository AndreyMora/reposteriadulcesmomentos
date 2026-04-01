const swaggerJsdoc = require('swagger-jsdoc');
const path = require('path');

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'DulcesMomentos API',
            version: '1.0.0',
            description: 'API REST de DulcesMomentos con autenticación JWT y RBAC',
            contact: {
                name: 'API Support',
                email: 'support@dulcesmomentos.com'
            }
        },
        servers: [
            {
                url: 'http://localhost:3000/api',
                description: 'Servidor de desarrollo'
            },
            {
                url: 'https://api.dulccesmomentos.com',
                description: 'Servidor de producción'
            }
        ],
        components: {
            securitySchemes: {
                bearerAuth: {
                    type: 'http',
                    scheme: 'bearer',
                    bearerFormat: 'JWT',
                    description: 'JWT token obtenido en el login'
                }
            },
            schemas: {
                User: {
                    type: 'object',
                    properties: {
                        id: {
                            type: 'string',
                            format: 'uuid',
                            description: 'ID único del usuario'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'Email del usuario'
                        },
                        firstName: {
                            type: 'string'
                        },
                        lastName: {
                            type: 'string'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time'
                        }
                    }
                },
                LoginRequest: {
                    type: 'object',
                    required: ['email', 'password'],
                    properties: {
                        email: {
                            type: 'string',
                            format: 'email'
                        },
                        password: {
                            type: 'string',
                            format: 'password'
                        }
                    }
                },
                LoginResponse: {
                    type: 'object',
                    properties: {
                        accessToken: {
                            type: 'string'
                        },
                        tokenType: {
                            type: 'string',
                            example: 'Bearer'
                        },
                        expiresIn: {
                            type: 'string',
                            example: '15m'
                        },
                        sessionId: {
                            type: 'string',
                            format: 'uuid'
                        },
                        refreshTokenId: {
                            type: 'string',
                            format: 'uuid'
                        },
                        user: {
                            type: 'object'
                        }
                    }
                },
                Error: {
                    type: 'object',
                    properties: {
                        message: {
                            type: 'string'
                        },
                        statusCode: {
                            type: 'integer'
                        }
                    }
                }
            }
        },
        security: [
            {
                bearerAuth: []
            }
        ]
    },
    apis: [
        path.join(__dirname, '../routes/index.js'),
        path.join(__dirname, '../modules/*/**.routes.js')
    ]
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
