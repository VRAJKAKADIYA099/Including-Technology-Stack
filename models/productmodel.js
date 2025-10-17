import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  category: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "category",
    required: true
  },
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, default: 0 },
  brand: { type: String },
  febric: { type: String },
  size:[{ type: String }],
  hasteg:[{ type: String }],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  isActive: { type: Boolean, default: true },
  isDeleted: { type: Boolean, default: false }, // Soft delete
}, { timestamps: true });

export default mongoose.model("product", productSchema);
