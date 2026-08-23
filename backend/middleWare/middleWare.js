import jwt, { verify } from "jsonwebtoken";
export const validToken = async (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      res.json({
        message: "token is not found",
      });
    }
    const decode = await jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.json({
      message: `Error ${error.message}`,
    });
  }
};
