const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const authDAO = require("../dao/authDAO");
const { API_MESSAGES } = require("../constants/apiMessages");
const User = require("../models/user/user.model");
const bcrypt = require("bcryptjs");
const userDAO = require("../dao/uerDAO");

class AuthService {
    registerUser = async (data) => {
        const { email, password, username, phone } = data;
        if (!email || !password || !username || !phone) {
            throw new ApiError(
                API_MESSAGES.USER.ERRORS.ALL_FIELDS_REQUIRED,
                http_status.BAD_REQUEST
            );
        }

        const existingUser = await authDAO.findByEmailAndPhone(email, phone);

        if (existingUser) {
            throw new ApiError(
                API_MESSAGES.AUTH.ERRORS.USER_EXIST,
                http_status.CONFLICT
            );
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        data.password = hashedPassword;
        const newUser = await authDAO.createUser(data);
        
        return await userDAO.findById(newUser._id);
    };


    login = async (data) => {
        const { email, password } = data;
        if (!password || !email) {
            throw new ApiError(
                API_MESSAGES.USER.ERRORS.ALL_FIELDS_REQUIRED,
                http_status.BAD_REQUEST
            );
        }
        const user = await userDAO.findByEmail(email);
        if (!user) {
            throw new ApiError(
                API_MESSAGES.AUTH.ERRORS.INVALID_CREDENTIALS,
                http_status.BAD_REQUEST
            );
        }
        const pass = await authDAO.checkPassword(password);

        if (!pass) {
            throw new ApiError(
                API_MESSAGES.AUTH.ERRORS.PASSWORD_INCORRECT,
                http_status.BAD_REQUEST
            );
        }
        const { accessToken, refreshToken } = generateTokens(user);

        return {
            user,
            accessToken,
            refreshToken
        };
    }  

    updatePassword = async (data, userId) => {
        const { oldPassword, newPassword } = data;
        if(!oldPassword || !newPassword){
            throw new ApiError(API_MESSAGES.USER.ERRORS.ALL_FIELDS_REQUIRED,http_status.BAD_REQUEST)

        };
        const user = await userDAO.findById(userId);
        if(!user){
            throw new ApiError(API_MESSAGES.USER.ERRORS.NOT_FOUND,http_status.NOT_FOUND)
        }
        
        const pass = await authDAO.checkPassword(oldPassword);
        if(pass){
              throw new ApiError(API_MESSAGES.AUTH.ERRORS.SAME_PASSWORD,http_status.BAD_REQUEST)
        }
         const updatedData = await authDAO.updatePassword(newPassword,userId);
        return updatedData;
    }
}

module.exports = new AuthService();