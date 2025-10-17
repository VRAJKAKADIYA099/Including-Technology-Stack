import express from "express";
import { signup, login } from "../controller/authcontroller.js";
import { body, param } from "express-validator";
import { validate } from "../helper/service.js";

const router = express.Router();

router.post(
  "/signup",
  [
    body("email")
      .notEmpty()
      .withMessage("email is require")
      .isEmail()
      .withMessage("email id is envalid"),
  ],
  validate,
    signup
);

router.post(
  "/login",
  [
    body("email")
      .notEmpty()
      .withMessage("email is require")
      .isEmail()
      .withMessage("email id is envalid"),
    body("password")
       .notEmpty()
       .withMessage("Password is required"),  
  ],
  validate,
   login
);

export default router;
