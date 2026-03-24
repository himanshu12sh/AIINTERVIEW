import jwt from "jsonwebtoken";

export const isAuth = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      return res.status(401).json({ message: "No token found" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);

    req.userId = decoded.userId;

    next();
  } catch (error) {
    console.log("Auth Error:", error);
    return res.status(401).json({ message: "Invalid token" });
  }
};