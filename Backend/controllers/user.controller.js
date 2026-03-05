import { User } from "../models/user.model.js";
import bcrypt from "bcrypt";
import crypto from "crypto";

const register = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing." });
    }
    let { name, username, password } = req.body;
    if (!name || !username || !password) {
      return res.status(404).json({ message: "Please provide all details." });
    }
    const existingUser = await User.findOne({ username });
    if (existingUser) {
      return res.status(300).json({ message: "User already exist." });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name: name,
      username: username,
      password: hashedPassword,
      normalPassword: password,
    });

    await user.save();
    return res
      .status(200)
      .json({ message: "User registerd successfully", user: user });
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ message: `Something went wrong! `, error: ` ${err}` });
  }
};

const login = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(400).json({ message: "Request body is missing." });
    }
    const { username, password } = req.body;
    if (!username || !password) {
      return res
        .status(404)
        .json({ message: "Please enter credentials." })
        .redirect("/home");
    }

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(404).json({ message: "Invalid creadentials." });
    }
    if (isMatch) {
      let token = await crypto.randomBytes(10).toString("hex");
      user.token = token;
      await user.save();
      return res
        .status(200)
        .json({ message: "User login successfully", user: user });
    }
  } catch (err) {
    console.log(err);
    return res
      .status(500)
      .json({ message: "Something went wrong.", error: err });
  }
};

export { login, register };
