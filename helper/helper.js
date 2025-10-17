import nodemailer from "nodemailer";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { validationResult } from "express-validator";
dotenv.config();


const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

const services = {
  sendResponse: function (res, httpStatus, message, data) {
    res.status(httpStatus).send({ status: httpStatus, message, data });
  },

  validateResult: function (req, res) {
    const errors = validationResult(req).errors;
    if (errors.length > 0) {
      services.sendResponse(
        res,
        400,
        errors[0].msg || "Validation failed",
        errors
      );
      return true;
    }
    return false;
  },

  generateCredentials: function () {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const password = Math.random().toString(36).slice(-8);
    return { password };
  },

  sendMail: async function ({ to, subject, text }) {
    try {
      await transporter.sendMail({
        from: `"My App" <${process.env.GMAIL_USER}>`,
        to,
        subject,
        text,
      });
      return true;
    } catch (err) {
      console.error("Mail error:", err);
      throw err;
    }
  },


 generateToken: function (payload, expiresIn = "48h") {
    if (!payload || typeof payload !== "object") {
      throw new Error("Payload must be a valid object");
    }
    const secret = process.env.JWT_SECRET || "secretkey";    
    return jwt.sign(payload, secret, { expiresIn });
  },

 formatProducts :(products) => {
  const formattedProducts = [];

  for (const p of products) {
    formattedProducts.push({
      _id: p._id,
      category_id: p.category ? p.category._id : null,
      category_name: p.category ? p.category.name : null,
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
      brand: p.brand,
      febric: p.febric,
      size: p.size,
      hasteg: p.hasteg,
      rating: p.rating,
      isActive: p.isActive,
      isDeleted: p.isDeleted,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt,
      __v: p.__v,
    });
  }

  return formattedProducts;
},

};

export default services;
