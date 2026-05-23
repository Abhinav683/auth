const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const authService = require("../services/authService");
const asyncHandler = require("../utils/asyncHandler");
const cookieOptions = require("../config/cookie.config")
class AuthController {
    registerUser = asyncHandler(async (req, res) => {
        const data = req.body;
        const user = await authService.registerUser(data);
        console.log(user)
        return res.status(http_status.CREATED).json({
            status: "success",
            message: "User registered successfully",
            data: user
        })

    }
    )


    login = asyncHandler(async (req, res) => {

        const data = req.body;
        const user = await authService.login(data);
        return res .cookie("accessToken", user.accessToken, {
            ...cookieOptions,
            maxAge: 15 * 60 * 1000 // 15 min
        })
        .cookie("refreshToken", user.refreshToken, cookieOptions)
        .status(http_status.OK).json({
            status: "success",
            message: "User logedin successfully",
            data: { user }
        })
    }
    )

    updatePassword = asyncHandler(async (req, res) => {
        const data = req.body;
        console.log(req.user,"IOI()")
        const updatedDetails = await authService.updatePassword(data, req.user._id);
        return res.status(http_status.OK).json({
            status: "success",
            message: "Password updated successfully",
            data: { updatedDetails }
        })
    }
    )
}
module.exports = new AuthController();