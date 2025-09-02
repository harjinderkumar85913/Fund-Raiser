const jwt = require("jsonwebtoken");
const SECRET = "MyProject@123";

const checkRole = (allowedUserTypes) => {
  return (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
      return res.status(403).json({
        success: false,
        message: "No token found",
      });
    }

    jwt.verify(token, SECRET, (err, decoded) => {
      if (err) {
        return res.status(403).json({
          success: false,
          message: "Token not valid",
        });
      }
      console.log("Decoded token:", decoded); 

      // ✅ Ensure decoded and userType exist
      if (!decoded || !decoded.userType || !allowedUserTypes.includes(decoded.userType)) {
        return res.status(403).json({
          success: false,
          message: "Unauthorized access",
        });
      }

      req.decoded = decoded;
      next();
    });
  };
};

module.exports = checkRole;
