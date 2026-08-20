import bcrypt from "bcryptjs";
import User from "../models/UserModel.js";
import generateToken from "../utils/GenerateToken.js";
export const CreateUser = async (req, res) => {
  try {
    const { fullName, email, password } = req.body;

    if (!fullName || !email || !password) {
      return res.status(400).json({
        message: "all feild are required.",
      });
    }

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exist.",
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const user = await User.create({
      fullName,
      email,
      password: hashPassword,
    });

    const token = generateToken(user._id.toString());
    
    return res.status(201).json({
        message: "Account created successfully.",
        token,
        user:{
            id: user._id,
            fullName: user.fullName,
            email: user.email,
        },
    })
  } catch (error) {
    console.error(error);
    res.status(500).json({
        message: "Something went worng",
    });
  }
};

