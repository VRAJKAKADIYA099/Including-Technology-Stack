import express from "express";
import dotenv from "dotenv";
import connectDB from "./confing/dbconnection.js";
import router from "./routes/index.js";

dotenv.config();
const app = express();

app.use(express.json());

const startServer = async () => {
  try {
    await connectDB();
    console.log("MongoDB connected");

    app.use("/api", router);

    app.use((err, req, res, next) => {
      console.error(err.stack);
      res.status(500).json({ error: "Something went wrong!" });
    });

    const PORT = process.env.PORT || 1000;
    app.listen(PORT, () =>
      console.log(` Server running on http://localhost:${PORT}`)
    );
  } catch (err) {
    console.error("DB connection failed:", err);
    process.exit(1);
  }
};

startServer();
