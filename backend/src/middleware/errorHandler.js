// src/middleware/errorHandler.js
exports.errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.message = err.message || 'Internal Server Error';

  // MongoDB duplicate key error
  if (err.code === 11000) {
    err.message = `Duplicate field value entered`;
    err.statusCode = 400;
  }

  // JWT token error
  if (err.name === 'JsonWebTokenError') {
    err.message = `Json Web Token is invalid`;
    err.statusCode = 400;
  }

  res.status(err.statusCode).json({
    success: false,
    message: err.message,
  });
};

exports.catchAsyncError = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
