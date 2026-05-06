const errorHandler = (err, req, res, next) => {
    // Prisma duplicate email error
    if (err.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Email already exists",
      });
    }
  
    // Default error
    res.status(500).json({
      success: false,
      message: "Something went wrong",
    });
  };
  
  module.exports = errorHandler;