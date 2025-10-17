import mongoose from "mongoose";
import services from "../helper/service.js";
import categoryModel from "../models/categorymodel.js";
import productModel from "../models/productmodel.js";
import message from "../helper/messages.js";

// Create Category
export const addcategory = async (req, res) => {
  try {
    const category = new categoryModel(req.body);

    const existingCategory = await services.checkDuplicate(categoryModel, {
      name: req.body.name,
    });
    if (existingCategory) {
      return services.sendResponse(res, 400, "category name is exiest", null);
    }

    await category.save();
    return services.sendResponse(
      res,
      201,
      message.CATEGORY_CREATED_SUCCESSFULLY,
      category
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// List all Categories (only not deleted)
export const listcategory = async (req, res) => {
  try {
    const categories = await categoryModel.find({ isDeleted: false }).lean();
    return services.sendResponse(
      res,
      200,
      message.CATEGORY_FETCHED_SUCCESSFULLY,
      categories
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Get Category by ID
export const getcategoryById = async (req, res) => {
  try {
    const { id } = req.params;

    const category = await categoryModel
      .findOne({ _id: id, isDeleted: false })
      .lean();
    if (!category) {
      return services.sendResponse(res, 404, message.CATEGORY_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.CATEGORY_FETCHED_SUCCESSFULLY,
      category
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Update Category
export const updateCategory = async (req, res) => {
  try {
    const { id } = req.params;

    const existingCategory = await services.checkDuplicate(
      categoryModel,
      { name: req.body.name },
      req.params.id
     
    );

    if (existingCategory) {
      return services.sendResponse(res, 400, "category name is exiest", null);
    }

    const category = await categoryModel
      .findOneAndUpdate({ _id: id, isDeleted: false }, req.body, { new: true })
      .lean();

    if (!category) {
      return services.sendResponse(res, 404, message.CATEGORY_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.CATEGORY_UPDATED_SUCCESSFULLY,
      category
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

export const deleteCategory = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    const { id } = req.params;

    const category = await categoryModel.findByIdAndDelete(id);

    if (!category) {
      return services.sendResponse(res, 404, message.SERVER_ERROR, null);
    }

    return services.sendResponse(
      res,
      200,
      message.CATEGORY_DELETED_SUCCESSFULLY,
      category
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Get Products by Category
export const getProductCategory = async (req, res) => {
  try {
    const { categoryId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(categoryId)) {
      return services.sendResponse(res, 400, message.ID_IS_REQUIRED, null);
    }

    const category = await categoryModel
      .findOne({ _id: categoryId, isDeleted: false })
      .lean();
    if (!category) {
      return services.sendResponse(res, 404, message.CATEGORY_NOT_FOUND, null);
    }

    const products = await productModel
      .find({ category: category._id, isDeleted: false })
      .lean();

    return services.sendResponse(
      res,
      200,
      message.CATEGORY_WITH_PRODUCT_FECTHED_SUCCESSFULLY,
      {
        ...category,
        products,
      }
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};
