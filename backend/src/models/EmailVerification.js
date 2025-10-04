const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const crypto = require("crypto");
const { sendOTP } = require("../utils/email");
const User = require("../models/userModel");

const emailVerificationSchema = new Schema({
  email: {
    type: String,
    required: true,
  },
  verificationCode: {
    type: String,
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now(),
    expires: "2m",
  },
});

emailVerificationSchema.statics.create = async function (email) {
  const user = await User.findOne({ email });
  const code = crypto.randomInt(100000, 999999).toString();
  if (!(await this.findOne({ email }))) {
    const emailVerification = await this({
      email: user.email,
      verificationCode: code,
    }).save();
    await sendOTP(user, code);
    return emailVerification;
  }
  return { message: "OTP still exists" };
};

emailVerificationSchema.statics.verify = async function (email, otp) {
  const emailVerification = await this.findOne({ email });
  if (!emailVerification) {
    return { error: "expired" };
  }
  if (emailVerification.verificationCode !== otp) {
    return { error: "incorrect" };
  }
  await this.deleteOne({ email });
  return true;
};

module.exports = mongoose.model("EmailVerification", emailVerificationSchema);
