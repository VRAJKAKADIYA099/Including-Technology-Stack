import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
      name: String,
      phone: String,
      age: Number,
      gender: String,
      city: String,
      state: String,
      country: String,
      hobby: String,
      education: String,
      occupation: String,
      addresses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Address",}]
    },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
