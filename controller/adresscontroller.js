import message from "../helper/messages.js";
import services from "../helper/service.js";
import addressModel from "../models/adressmodel.js";
import userModel from "../models/usermodel.js";


export const addAddress = async (req, res) => {
  try {
    
    const address = new addressModel(req.body);
    await address.save();
    return services.sendResponse(
      res,
      201,
      message.address_created_successfully,
      address
    );
  } catch (err) {
    return services.sendResponse(res, 500, err.message, null);
  }
};

export const listAddress = async (req, res) => {
  try {
    const addresses = await addressModel.find({ isDeleted: false });
    return services.sendResponse(res, 200, message.SUCCESSFUL, addresses);
  } catch (error) {
    console.error("listAddress error:", error);
    return services.sendResponse(res, 500, message.SERVER_ERROR, null);
  }
};
// Update address
export const updateAddress= async (req, res) => {
  try {
    const { id } = req.params;
    

    const address = await addressModel
      .findOneAndUpdate({ _id: id, isDeleted: false }, req.body, { new: true })
      .lean();

    if (!address) {
      return services.sendResponse(res, 404, message.ADDRESS_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.SUCCESSFUL,
      address
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Get address by ID
export const listAddressById = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const address = await addressModel.findOne({
      _id: req.params.id,
      isDeleted: false,
    });

    if (!address) {
      return services.sendResponse(res, 400, message.ADDRESS_NOT_FOUND, null);
    }
    return services.sendResponse(res, 200, message.SUCCESSFUL, address);
  } catch (error) {
    console.log("error :>> ", error);
    return services.sendResponse(res, 400, message.SERVER_ERROR, null);
  }
};

// Delete (soft delete) address
export const deleteAddress = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const address = await addressModel.findOneAndUpdate(
      { _id: req.params.id },
      { isDeleted: true },
      { new: true }
    );

    return services.sendResponse(res, 200, message.SUCCESSFUL, null);
  } catch (error) {
    console.log("error :>> ", error);
    return services.sendResponse(res, 400, message.SERVER_ERROR, null);
  }
};

export const getUserDetails = async (req, res) => {
  try {
    const { userId } = req.params;

    const user = await userModel.findById(userId).lean();
    if (!user) {
      return services.sendResponse(res, 404, message.Detail_Not_Found, null);
    }

    const addresses = await addressModel
      .find({
        user: user._id,
        isDeleted: false,
      })
      .lean();
    return services.sendResponse(
      res,
      200,
      message.User_With_Address_Fecthed_Successfully,
      {
        ...user,
        addresses,
      }
    );
  } catch (err) {
    console.error("Error in getUserDetails", err);
    return services.sendResponse(res, 500, "Internal Server Error", {
      error: err.message,
    });
  }
};
