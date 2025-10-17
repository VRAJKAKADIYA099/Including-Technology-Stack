import { body, param, validationResult } from "express-validator";
import message from "../helper/messages.js";

const response = (status, message, data = null) => ({
  status,
  message,
  data,
});

const services = {
  sendResponse: function (res, httpStatus, message, data) {
    res.status(httpStatus).send(response(httpStatus, message, data));
  },

  validateResult: function (req, res) {
    var errors = validationResult(req).errors;
    if (errors.length > 0) {
      services.sendResponse(
        res,
        400,
        errors[0].msg || message.VALIDATION_FAILED,
        errors
      );
      return true;
    }
    return false;
  },

  generateCredentials: function () {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const email = `user${randomNum}@example.com`;
    const password = Math.random().toString(36).slice(-8);
    return { email, password };
  },

 checkDuplicate: async (Model, fields, excludeId = null) => {
  const orConditions = Object.entries(fields)
    .filter(([_, value]) => value)
    .map(([key, value]) => ({ [key]: value }));

  if (orConditions.length === 0) return null;

  const query = excludeId
    ? { $and: [{ _id: { $ne: excludeId } }, { $or: orConditions }] }
    : { $or: orConditions };

  return await Model.findOne(query);
}

   
};

export const validate = (req, res, next) => {
  if (services.validateResult(req, res)) return;
  next();
};
export default services;
