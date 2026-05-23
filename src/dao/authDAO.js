const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const User = require("../models/user/user.model");

class AuthDAO {
    createUser = async (data) => {
        return await User.create(data);
    }
    findByEmailAndPhone = async (email, phone) => {
        return await User.findOne({ $or: [{ email }, { phone }] }).select(`-password`);
    }
 
    updatePassword = async (password, userId) => {
        return await User.findByIdAndUpdate(userId, { password }, { new: true })
    } 

    checkPassword = async (password) => {
        return await User.isPasswordCorrect(password);
    }
    
}

module.exports = new AuthDAO();