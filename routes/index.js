import express from "express";
import userRoutes from "./useroutes.js";
import adressroute from "./adressroute.js";
import authRoute from "./authRoute.js";
import categoryroute from "./categoryroute.js";
import productroute from "./productroute.js";

const router = express.Router();

router.use("/users", userRoutes);
router.use("/adress", adressroute);
router.use("/auth",authRoute);
router.use("/product",productroute);
router.use("/catgory",categoryroute);
export default router;
