import express from "express";
import { body, param } from "express-validator";
import message from "../helper/messages.js";
import { validate } from "../helper/service.js";
import authMiddleware from "../middlewear/authMiddlewear.js";
import { requireAdmin } from "../middlewear/authMiddlewear.js";
import {
  addcategory,
  listcategory,
  updateCategory,
  getcategoryById,
  deleteCategory,
  getProductCategory,
} from "../controller/categorycontroller.js";

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  [
    body("name")
      .isString()
      .trim()
      .notEmpty()
      .withMessage(message.CATEGORY_NAME_REQUIRED),

    body("description")
      .isString()
      .trim()
      .notEmpty()
      .withMessage(message.CATEGORY_DESCRIPTION_REQUIRED),

    body("slug")
      .isString()
      .withMessage(message.CATEGORY_SLUG_REQUIRED)
      .matches(/^[a-z0-9-_]+$/)
      .withMessage(message.CATEGORY_SLUG_REQUIRED),
  ],
  validate,
  requireAdmin,
  addcategory
);

router.get("/list", listcategory, requireAdmin);

router.get(
  "/list/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED)],
  validate,
  requireAdmin,
  getcategoryById
);

router.put(
  "/update/:id",
  authMiddleware,
  [
    param("id").notEmpty().withMessage(message.ID_IS_REQUIRED),
    body("name").optional(),
    body("direction: ").optional().isNumeric(),
    body("slug").isString()
      .withMessage(message.CATEGORY_SLUG_INVALID)
      .matches(/^[a-z0-9-_]+$/)
      .withMessage(message.CATEGORY_SLUG_INVALID),
   
  ],
  validate,
  requireAdmin,
  updateCategory
);

router.delete(
  "/delete/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED)],
  validate,
  requireAdmin,
  deleteCategory
);

router.get(
  "/pwc/:categoryId",
  authMiddleware,
  requireAdmin,
  getProductCategory
);

export default router;
