import express from "express";
const router = express.Router();
import message from "../helper/messages.js";
import { validate } from "../helper/service.js";
import { body, param } from "express-validator";
import authMiddleware from "../middlewear/authMiddlewear.js";
import { requireAdmin } from "../middlewear/authMiddlewear.js";
import {
  addAddress,
  listAddress,
  updateAddress,
  listAddressById,
  deleteAddress,
  getUserDetails,
} from "../controller/index.js";

router.post(
  "/add",
  authMiddleware,

  [
    body("user").notEmpty().withMessage(message.User_IS_REQUIRED).bail(),
    body("street").notEmpty().withMessage(message.ADDERESS_IS_REQUIRED).bail(),
    body("landmark")
      .notEmpty()
      .withMessage(message.LANDMARK_IS_REQUIRED)
      .bail(),
    body("city").notEmpty().withMessage(message.CITY_IS_REQUIRED).bail(),
    body("state").notEmpty().withMessage(message.STATE_IS_REQUIRED).bail(),
    body("pinCode")
      .notEmpty()
      .withMessage(message.PINCODE_IS_REQUIRED)
      .isLength({ min: 6, max: 6 })
      .withMessage(message.INVALID_PINCODE),
  ],
  validate,
  requireAdmin,
  addAddress
);

router.get("/list", validate, listAddress);

router.put(
  "/update/:id",
  authMiddleware,
  [
    param("id").notEmpty().withMessage(message.ID_IS_REQUIRED),
    body("userId").optional(),
    body("street").optional(),
    body("landmark").optional(),
    body("city").optional(),
    body("state").optional(),
    body("pinCode")
      .optional()
      .isLength({ min: 6, max: 6 })
      .withMessage(message.INVALID_PINCODE),
  ],
  validate,
  requireAdmin,
  updateAddress
);

router.get(
  "/list/:id",
  authMiddleware,
  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED).bail()],
  validate,
  requireAdmin,
  listAddressById
);

router.delete(
  "/delete/:id",
  authMiddleware,

  [param("id").notEmpty().withMessage(message.ID_IS_REQUIRED).bail()],
  validate,
  requireAdmin,
  deleteAddress
);

router.get("/user/:userId",authMiddleware,requireAdmin,validate, getUserDetails);

export default router;
