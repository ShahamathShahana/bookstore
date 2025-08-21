import User from "../models/Auth.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// register
export const signup = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    //check if user already exists
    const existingUser = await auths.findOne({email});
    if(existingUser)return res.status(400).json({error:"email already exists"});

    // hash password
    const hashedPass = await bcrypt.hash(password, 10);
    
    // create user
    const auths = new auths({ name, email, password: hashedPass });
    await auths.save();
    res.json({ msg: "User created successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const auths = await User.findOne({ email });
    if (!auths) return res.status(400).json({ error: "User not found" });

    const validPass = await bcrypt.compare(password, auths.password);
    if (!validPass) return res.status(400).json({ error: "Invalid password" });

    // generate jwt
    const token = jwt.sign({ id: auths._id, role: auths.role }, process.env.JWT_SECRET);
    res.json({ token, role: auths.role });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};