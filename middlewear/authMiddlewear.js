import jwt from "jsonwebtoken";
import Auth from "../models/authModel.js";

export const authMiddleware = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    if (!authHeader) {
      return res.status(401).json({ message: "Authorization header missing" });
    }

    const token = authHeader.split(" ")[1];
    if (!token) {
      return res.status(401).json({ message: "Token missing" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secretkey");

    console.log("Decoded JWT:", decoded);
    const foundUser = await Auth.findById(decoded.id);
    if (!foundUser) {
      return res.status(404).json({ message: "User not found" });
    }

    req.auth = foundUser;

    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    return res
      .status(401)
      .json({ message: "Invalid or expired token", error: err.message });
  }
};

export const requireAdmin = (req, res, next) => {
  if (!req.auth || req.auth.role !== "admin") {
    return res.status(403).json({ message: "Access denied. Admins only." });
  }
  next();
};
export default authMiddleware;
