const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const User = require("../models/user/user.model")
class UserDAO {
   async findById(id) {
    return await User.findById(id).select('-password').lean();
  }
     findByEmail = async (email) => {
        return await User.findOne({ email }).select('-password');
    }
}

module.exports = new UserDAO();