const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./config/swagger')

const env = require('./config/env');
const routes = require('./routes');
const errorHandler = require('./middlewares/error-handler');



const app = express();

app.use(helmet());
app.use(cors({
    origin: env.clientUrl,
    credentials: true
    }
));
app.use(express.json());
app.use(morgan('dev'));

app.use('/api', routes);

app.use('/api-docs',
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec, {
        explorer: true,
        swaggerOptions: {
            persistAuthorization: true
        }
    })
);

app.use((req, res) => {
  res.status(404).json({
    message: 'Ruta no encontrada'
  });
});

app.use(errorHandler);

module.exports = app;

