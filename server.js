const express = require('express');
require("dotenv").config();
const reateLimiter = require('./src/config/rateLimiter');
const logger = require('./src/config/logger');
const dbConnection = require('./src/config/db');

const app = express();
app.use(reateLimiter)
dbConnection();
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});