const express = require('express');
require("dotenv").config();
const reateLimiter = require('./src/middleware/rateLimiter');
const logger = require('./src/utils/logger');
const dbConnection = require('./src/config/db');
const masterRouter = require('./src/routes/v1');

const app = express();
app.use(reateLimiter)


dbConnection();

app.use('/api/v1', masterRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});