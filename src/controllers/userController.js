const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const userService = require("../services/userService");

class UserController {
    getProfile = async (req, res, next) => {
        try {

            const userId = req.user.id;
            const user = await userService.getUserProfile(userId)
            return res.status(http_status.OK).json({
                status: 'success',
                message:"User profile retrieved successfully.",
                data: { user }
            });
        } catch (error) {
            return next(error);
        }
    }
}

module.exports = new UserController();