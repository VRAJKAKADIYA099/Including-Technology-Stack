import productModel from "../models/productmodel.js";
import message from "../helper/messages.js";
import services from "../helper/helper.js";

// Add product
export const addProduct = async (req, res) => {
  try {
    const product = new productModel({ ...req.body, isDeleted: false });

    const existingProduct = await services.checkDuplicate(productModel, {
      name: req.body.name,
    });
    if (existingProduct) {
      return services.sendResponse(res, 400, "brand  is exiest", null);
    }

    await product.save();
    return services.sendResponse(
      res,
      200,
      message.PRODUCT_CREATED_SUCCESSFULLY,
      product
    );
  } catch (err) {
    return services.sendResponse(res, 400, err.message, null);
  }
};

// List all products
export const listProducts = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;

    let { perPage, page, sortField, sortType, search = "" } = req.query;
    const allowedSortFields = ["name", "price", "brand", "createdAt"];

    perPage = perPage && perPage !== "" ? Number(perPage) : 4;
    page = page && page !== "" ? Number(page) : 1;
    if (!allowedSortFields.includes(sortField)) {
      sortField = "createdAt";
    }
    sortType = sortType === "asc" ? 1 : -1;
    const skip = (page - 1) * perPage;

    const filter = {
      isDeleted: false,
      name: { $regex: search, $options: "i" }, //insensitive
    };

    // Query with category populate, pagination, sorting
    const products = await productModel
      .find(filter)
      .populate("category", "name")
      .sort({ [sortField]: sortType })
      .skip(skip)
      .limit(perPage)
      .lean();
    const formattedProducts = services.formatProducts(products);

    const total = await productModel.countDocuments(filter);
    const totalPages = Math.ceil(total / perPage);

    // Send response
    return services.sendResponse(
      res,
      200,
      message.PRODUCT_FETCHED_SUCCESSFULLY,
      {
        products: formattedProducts,
        pagination: {
          total,
          page,
          totalPages,
          perPage,
        },
      }
    );
  } catch (err) {
    console.error("listProducts error:", err);
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};
// Get product by ID
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await productModel
      .findOne({ _id: id, isDeleted: false })
      .lean();
    if (!product) {
      return services.sendResponse(res, 404, message.PRODUCT_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.PRODUCT_FETCHED_SUCCESSFULLY,
      product
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Update product
export const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const existingProduct = await services.checkDuplicate(
      productModel,
      { name: req.body.name },
      req.params.id
    );
    if (existingProduct) {
      return services.sendResponse(res, 400, "brand  is exiest", null);
    }

    const product = await productModel
      .findOneAndUpdate({ _id: id, isDeleted: false }, req.body, { new: true })
      .lean();

    if (!product) {
      return services.sendResponse(res, 404, message.PRODUCT_NOT_FOUND, null);
    }

    return services.sendResponse(
      res,
      200,
      message.PRODUCT_UPDATED_SUCCESSFULLY,
      product
    );
  } catch (err) {
    return services.sendResponse(res, 500, message.SERVER_ERROR, {
      error: err.message,
    });
  }
};

// Delete product (soft delete)
export const deleteProduct = async (req, res) => {
  try {
    if (services.validateResult(req, res)) return;
    const { id } = req.params;
    const product = await productModel.findByIdAndDelete(id);

    if (!product) {
      return services.sendResponse(res, 404, message.PRODUCT_NOT_FOUND, null);
    }
    return services.sendResponse(
      res,
      200,
      message.PRODUCT_DELETED_SUCCESSFULLY,
      product
    );
  } catch (err) {
    return services.sendResponse(res, 500, err.message, null);
  }
};
