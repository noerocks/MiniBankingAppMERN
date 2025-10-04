const User = require("../models/userModel");
const EmailVerification = require("../models/EmailVerification");
const jwt = require("../utils/token");
const { sendWelcome } = require("../utils/email");

const register = async (req, res) => {
  try {
    const user = await User.register(req.body);
    const token = jwt.generateToken(user);
    sendWelcome(user);
    res.status(200).json({ token });
  } catch (error) {
    if (error.status === 400) {
      res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
};

const login = async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.login(email, password);
    const token = jwt.generateToken(user);
    res.status(200).json({ token });
  } catch (error) {
    if (error.status === 400) {
      res.status(400).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message });
    }
  }
};

const requestEmailVerificationCode = async (req, res) => {
  try {
    const { email } = req.body;
    const emailVerification = await EmailVerification.create(email);
    res.status(200).json(emailVerification);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const verifyEmailOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;
    const result = await EmailVerification.verify(email, otp);
    if (result.error) {
      return res.status(400).json({ error: result.error });
    }
    return res.status(200).json({ message: "Email verified" });
  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  register,
  login,
  requestEmailVerificationCode,
  verifyEmailOTP,
};
