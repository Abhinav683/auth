const express = require('express');
require("dotenv").config();
const reateLimiter = require('./src/middleware/rateLimiter');
const logger = require('./src/utils/logger');
const errorHandler = require('./src/middleware/error.middleware');
const dbConnection = require('./src/config/db');
const masterRouter = require('./src/routes/v1');
const cookieParser = require("cookie-parser");

const app = express();
app.use(reateLimiter)
app.use(express.json());
app.use(cookieParser());

dbConnection();

app.use('/api/v1', masterRouter);
app.use(errorHandler)
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});