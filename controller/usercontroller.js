import message from "../helper/messages.js";
import services from "../helper/service.js";
import userModel from "../models/usermodel.js";

export const createUser = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const userFields = req.body;

    const existingUser = await services.checkDuplicate(userModel, {
      name: req.body.name,
      phone: req.body.phone,
    });
    if (existingUser) {
      return services.sendResponse(
        res,
        400,
        "User with same name or phone already exists",
        null
      );
    }

    const user = await userModel.create(userFields);

    return services.sendResponse(
      res,
      201,
      "User details created successfully",
      user
    );
  } catch (err) {
    console.error("createUser error:", err);
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

export const getUsers = async (req, res) => {
  try {
    const users = await userModel.find();
    return services.sendResponse(res, 200, message.SUCCESSFUL, users);
  } catch (err) {
    console.error("getUsers error:", err);
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Get user by ID
export const getUserById = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const { id } = req.params;
    const user = await userModel.findById(id);

    if (!user) {
      return services.sendResponse(res, 404, message.USER_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.user_fecthed_successfully,
      user
    );
  } catch (err) {
    console.error("getUserById error:", err);
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const existingUser = await services.checkDuplicate(
      userModel,
      { name: req.body.name, phone: req.body.phone },
      req.params.id
    );
    if (existingUser) {
      return services.sendResponse(
        res,
        400,
        "User with same name or phone already exists",
        null
      );
    }

    const user = await userModel
      .findByIdAndUpdate({ _id: id, isDeleted: false }, req.body, { new: true })
      .lean();

    if (!user) {
      return services.sendResponse(res, 404, message.USER_NOT_FOUND, null);
    }

    return services.sendResponse(res, 200, message.USER_UPDATED, user);
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Delete User
export const deleteUser = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const { id } = req.params;

    const user = await userModel.findByIdAndDelete(id);

    if (!user) {
      return services.sendResponse(res, 404, message.user_not_found, null);
    }

    return services.sendResponse(
      res,
      200,
      message.User_Deleted_Successfully,
      user
    );
  } catch (err) {
    console.error("deleteUser error:", err);
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};
