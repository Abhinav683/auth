
const {Router} = require("express");
const authController = require("../../controllers/authController");
const authMiddleware = require("../../middleware/auth.middleware");
const validate = require("../../middleware/validate.middleware")
const authValidator = require("../../validations/authValidation");
const router = Router();

router.post("/register",validate(authValidator.registerSchema),authController.registerUser);
router.post("/login",authController.login);
router.patch("/update-password",authMiddleware,authController.updatePassword);





module.exports = router;