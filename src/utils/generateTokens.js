const UserDAO = require("../dao/uerDAO"); 
const ApiError = require("./apiError");
const http_Status = require("../constants/httpStatuses");
const API_MESSAGES = require("../constants/apiMessages");

const generateTokens = async (userId) => {
    try {
        const user = await UserDAO.findById(userId);
            console.log(user)
        if (!user) {
            throw new ApiError(http_Status.NOT_FOUND, API_MESSAGES.USER.ERRORS.NOT_FOUND);
        }

        const accessToken = await user.generateAccessToken(user._id);
        const refreshToken = await  user.generateRefreshToken(user._id);


        user.refreshToken = refreshToken;
        await user.save({ validateBeforeSave: false });

        return { accessToken, refreshToken };

    } catch (error) {
 
        throw error; 
    }
};

module.exports = generateTokens;