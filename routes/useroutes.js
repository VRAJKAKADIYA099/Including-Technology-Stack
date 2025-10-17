import express from "express";
import message from "../helper/messages.js";
import { body, param } from "express-validator";
import { validate } from "../helper/service.js";
import authMiddleware from "../middlewear/authMiddlewear.js";
import { requireAdmin } from "../middlewear/authMiddlewear.js";
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controller/index.js";

const router = express.Router();

router.post(
  "/create-user",
  authMiddleware,
  [
    body("name").notEmpty().withMessage("Name is required").bail(),
    body("phone")
      .notEmpty()
      .withMessage("phone number is required")
      .bail()
      .matches(/^[0-9]{10}$/)
      .withMessage("Phone number must be 10 digits"),
    body("age")
      .notEmpty()
      .withMessage("Age is required")
      .bail()
      .isInt({ min: 18 })
      .withMessage("Age must be at least 18"),
  ],
  validate,
  requireAdmin,
  createUser
);
router.get("/list", requireAdmin, getUsers);

router.get(
  "/list/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED).bail()],
  validate,
  requireAdmin,
  getUserById
);

router.put(
  "/update/:id",
  authMiddleware,
  [
    param("id").notEmpty().withMessage("User ID is required"),
    body("age")
      .optional()
      .isInt({ min: 18 })
      .withMessage("Age must be at least 18"),
    body("phone")
      .optional()
      .matches(/^[0-9]{10}$/)
      .withMessage("Phone number must be 10 digits"),
  ],
  validate,
  requireAdmin,
  updateUser
);

router.delete(
  "/delete/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED).bail()],
  validate,
  requireAdmin,
  deleteUser
);
export default router;
