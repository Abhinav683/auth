const http_status = require('../constants/httpStatuses');

class ApiError extends Error {
  constructor(message, statusCode = http_status.INTERNAL_SERVER_ERROR,error) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.errors = error ;
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

module.exports = ApiError;