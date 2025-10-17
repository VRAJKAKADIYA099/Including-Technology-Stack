import authModel from "../models/authModel.js";
import services from "../helper/helper.js";
import dotenv from "dotenv";
import message from "../helper/messages.js";

dotenv.config();

// Signup
export const signup = async (req, res) => {
  try {
    const { email, password: inputPassword, role } = req.body;

    const existingUser = await authModel.findOne({ email });
    if (existingUser) {
      return services.sendResponse(res, 400, "Email already registered", null);
    }

    const password = inputPassword || services.generateCredentials().password;

    const newUser = new authModel({ email, password, role });
    await newUser.save();

    await services.sendMail({
      to: email,
      subject: "Your Account Details",
      text: `Welcome!
Email: ${email}
Password: ${password}
Login: http://localhost:1000/api/auth/login`,
    });

    return services.sendResponse(res, 201, message.USER_REGISTERED, {
      email,
      password,
      role,
    });
  } catch (err) {
    console.error("Signup error:", err);
    return services.sendResponse(res, 500, message.SIGNUP_FAILED, {
      error: err.message,
      stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
  }
};

// Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const auth = await authModel.findOne({ email });
    if (!auth)
      return services.sendResponse(res, 400, message.USER_NOT_FOUND, null);

    if (auth.password !== password)
      return services.sendResponse(res, 400, message.Invalid_credentials, null);

    const token = services.generateToken({ id: auth._id, role: auth.role });

    return services.sendResponse(res, 200, message.LOGIN_SUCCESSFUL, {
      token,
      role: auth.role,
    });
  } catch (err) {
    console.error(err);
    return services.sendResponse(res, 500, message.Loging_Failed, {
      error: err.message,
    });
  }
};
