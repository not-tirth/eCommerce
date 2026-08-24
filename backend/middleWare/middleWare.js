import jwt from "jsonwebtoken";

export const validToken = (req, res, next) => {
  try {
    const token = req.headers.token;

    if (!token) {
      res.status(401).json({
        status: false,
        message: "Token is not found",
      });
    }

    const decode = jwt.verify(token, process.env.JWT_SECRET);

    req.user = decode;

    next();
  } catch (error) {
    res.status(401).json({
      status: false,
      message: `Error ${error.message}`,
    });
  }
};
