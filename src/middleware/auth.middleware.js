const ApiError = require("../utils/apiError");
const http_status = require("../constants/httpStatuses");
const API_MESSAGES = require("../constants/apiMessages");
const jwt = require("jsonwebtoken");
const userDAO = require("../dao/uerDAO");

const authMiddleware = (err, req, res, next) => {
    console.log("middle")
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        token = req.headers.authorization.split(' ')[1];
    }
    if (!token && req.cookies) {
        token = req.cookies.accessToken;
    }

    if (!token) {
        throw new ApiError(API_MESSAGES.AUTH.ERRORS.TOKEN_REQUIRED, http_status.UNAUTHORIZED)
    }
    console.log(token)
    try {
        const decoded = jwt.verify(token, process.env.ACCESS_TOKEN_SECRET);
console.log(decoded,"decode")
        const currentUser = userDAO.findById(decoded._id);
        console.log(currentUser,"CUSER")
        if (!currentUser) {
            throw new ApiError('The account associated with this session no longer exists.', http_status.UNAUTHORIZED);
        }
        if (currentUser.status === 'suspended') {
            throw new ApiError('Your account has been suspended. Please contact support.', http_status.FORBIDDEN);
        }
        req.user = user

        return next();
    }
    catch (error) {
        if (error.name === 'TokenExpiredError') {
            throw new ApiError('Access token has expired. Please refresh your session.', http_status.UNAUTHORIZED);
        }
        if (error.name === 'JsonWebTokenError') {
            throw new ApiError('Invalid or corrupted session token signature.', http_status.UNAUTHORIZED);
        }
        throw error;
    }
}





module.exports = authMiddleware;