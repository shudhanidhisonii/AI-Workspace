import User from "../models/User.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
export const signup = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    // Create user
    const createdUser = new User({
      fullname,
      email,
      password: hashPassword,
    });
    await createdUser.save();

    //JWT with _id
    const token = jwt.sign(
      { _id: createdUser._id, email: createdUser.email },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );
    
    console.log("Signup Token:", token);

    res.status(201).json({
      message: "User created successfully",
      token,
      user: {
        _id: createdUser._id,
        fullname: createdUser.fullname,
        email: createdUser.email,
      },
    });
  } catch (e) {
    console.log("Error: " + e.message);
    res.status(500).json({ message: "Internal server error" });
  }
};


//LOGIN CONTROLLER

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid email or password" });
    }

    // JWT with _id
    const token = jwt.sign(
      { _id: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "10h" }
    );    

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        fullname: user.fullname,
        email: user.email,
      },
    });
  } catch (e) {
    console.log("Error: " + e.message);
    res.status(500).json({ message: "Internal server error" });
  }
};

// Verify Token
export const verifyToken = (req, res) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(401).json({
      message: "No token provided",
    });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    res.status(200).json({
      valid: true,
      user: decoded,
    });
  } catch (err) {
    res.status(401).json({
      valid: false,
      message: "Invalid token",
    });
  }
};