const { Router } = require('express');
const userController = require('../../controllers/userController');

const router = Router();

router.get('/profile',  userController.getProfile);


// router.patch('/profile', authenticate, validate(updateProfileSchema), userController.updateProfile);

// router.delete('/:id', authenticate, userController.deleteUser);

// router.delete('/:id', authenticate, authorize(USER_ROLES.SUPER_ADMIN), userController.deleteUser);

module.exports = router;