const http_status = require("../constants/httpStatuses");
const logger = require("../utils/logger");

const globalErrorHandler = (err, req, res, next) => {

  // =========================
  // ZOD VALIDATION ERROR
  // =========================
  if (err.name === "ZodError") {

    const formattedErrors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));

    logger.warn("Zod Validation Error:", formattedErrors);

    return res.status(http_status.BAD_REQUEST).json({
      status: "fail",
      message: "Validation failed",
      errors: formattedErrors,
    });
  }



  // =========================
  // CUSTOM API ERROR
  // =========================
  if (err.isOperational) {

    logger.warn(
      `Operational Client Issue [${err.statusCode}]: ${err.message}`
    );

    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
      errors: err.errors || [],
    });
  }



  // =========================
  // UNKNOWN SERVER ERROR
  // =========================
  logger.error("CRITICAL UNCAUGHT BUG 💥:", err);

  return res.status(
    http_status.INTERNAL_SERVER_ERROR
  ).json({
    status: "error",
    message: "Something went wrong on our end.",
  });
};

module.exports = globalErrorHandler;