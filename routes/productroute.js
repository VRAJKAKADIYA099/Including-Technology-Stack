import express from "express";
import { body, param } from "express-validator";
import message from "../helper/messages.js";
import { validate } from "../helper/service.js";
import authMiddleware from "../middlewear/authMiddlewear.js";
import { requireAdmin } from "../middlewear/authMiddlewear.js";
import {
  addProduct,
  listProducts,
  updateProduct,
  getProductById,
  deleteProduct,
} from "../controller/productcontroller.js";

const router = express.Router();

// Create product (Admin only)
router.post(
  "/create",
  authMiddleware,
  [
    body("category")
      .notEmpty()
      .withMessage(message.PRODUCT_NAME_REQUIRED)
      .bail(),
    body("name").notEmpty().withMessage(message.PRODUCT_NAME_REQUIRED).bail(),
    body("price").notEmpty().withMessage(message.PRICE_REQUIRED).isNumeric(),
    body("stock").notEmpty().withMessage(message.STOCK_REQUIRED).isInt(),
  ],
  validate,
  requireAdmin,
  addProduct
);

// Get all products
router.get("/list",authMiddleware, requireAdmin, listProducts);

// Get product by ID
router.get(
  "/list/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED)],
  validate,
  requireAdmin,
  getProductById
);

// Update product
router.put(
  "/update/:id",
  authMiddleware,
  [
    param("id").notEmpty().withMessage(message.ID_IS_REQUIRED),
    body("name").optional(),
    body("price").optional().isNumeric(),
    body("stock").optional().isInt(),
    body("category").optional(),
    body("size").optional(),
    body("febric").optional(),
    body("hasteg").optional(),
  ],
  validate,
  requireAdmin,
  updateProduct
);

// Delete product
router.delete(
  "/delete/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED)],
  validate,
  requireAdmin,
  deleteProduct
);

export default router;
