export class ApiError extends Error {
  constructor(statusCode, message = "Something went wrong", error = null) {
    super(message);

    this.statusCode = statusCode;
    this.message = message;
    this.success = false;
    this.originalError = error;

    if (error && error.stack) {
      this.stack = error.stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
