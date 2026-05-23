const { Router } = require('express');
const userRoutes = require("./user.routes");
const authRoutes = require("./auth.routes");
const masterRouter = Router();

masterRouter.use('/user', userRoutes);
masterRouter.use('/auth', authRoutes);

module.exports = masterRouter;