const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let error = {
    success: false,
    error: err.message || 'Internal Server Error',
    statusCode: err.statusCode || 500
  };

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error.error = 'Invalid token';
    error.statusCode = 401;
  }

  if (err.name === 'TokenExpiredError') {
    error.error = 'Token expired';
    error.statusCode = 401;
  }

  // Validation errors
  if (err.name === 'ValidationError') {
    error.error = err.message;
    error.statusCode = 400;
  }

  // Database errors
  if (err.code === '23505') {
    error.error = 'Duplicate entry';
    error.statusCode = 409;
  }

  if (err.code === '23503') {
    error.error = 'Foreign key constraint failed';
    error.statusCode = 400;
  }

  res.status(error.statusCode).json(error);
};

module.exports = errorHandler;
