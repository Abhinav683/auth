const ApiError = require('../utils/apiError');
const http_status = require('../constants/httpStatuses');

const validate = (schema) => (req, res, next) => {
  try {
    const parsed = schema.parse({
      body: req.body,
      query: req.query,
      params: req.params,
    });

    req.body = parsed.body;
    req.query = parsed.query;
    req.params = parsed.params;

    return next();
  } catch (error) {
  
    return next(error);
  }
};

module.exports = validate;