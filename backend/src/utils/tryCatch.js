export const tryCatch = (contoller) => {
  return async (req, res, next) => {
    try {
      await contoller(req, res, next);
    } catch (error) {
      const statusCode = error.statusCode || 500;
      // console.log(error);
      return res.status(statusCode).json({
        success: false,
        message: error.message || "Internal server error",
      });
    }
  };
};
