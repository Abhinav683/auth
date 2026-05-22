const ApiError = require("../utils/apiError");
const userDAO = require("../dao/uerDAO");
const { ACCOUNT_STATUS ,http_status} = require("../constants/userRole");
const { API_MESSAGES } = require("../constants/apiMessages");

class AuthService {
   async getUserProfile(userId) {
    const user = await userDAO.findById(userId);

    if (!user) {
      throw new ApiError(API_MESSAGES.USER.ERRORS.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
    }

    if (user.status === ACCOUNT_STATUS.SUSPENDED) {
      throw new ApiError(API_MESSAGES.USER.ERRORS.SUSPENDED, HTTP_STATUS.FORBIDDEN);
    }

    return user;
  }
}

module.exports = new AuthService();