const { Router } = require('express');
const userRoutes = require("./user.routes");

const masterRouter = Router();

masterRouter.use('/users', userRoutes);

module.exports = masterRouter;