const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const Schema = mongoose.Schema;
const Account = require("../models/accountModel");

const userSchema = new Schema(
  {
    googleId: {
      type: String,
      unique: true,
      sparse: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    role: {
      type: String,
      required: true,
      enum: ["accountholder", "staff", "admin"],
    },
    displayName: {
      type: String,
      required: true,
    },
    firstName: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    photoUrl: String,
    hashedpass: String,
  },
  {
    timestamps: true,
  }
);

userSchema.statics.register = async function (body) {
  const error = new Error();
  if (!(await this.findOne({ email: body.email }))) {
    if (body.password) {
      const salt = await bcrypt.genSalt(10);
      body.hashedpass = await bcrypt.hash(body.password, salt);
      delete body.password;
    }
    const user = await new this(body).save();
    if (user.role === "accountholder") {
      const account = await new Account({ user: user._id }).save();
    }
    return user;
  } else {
    error.message = "Email already exists";
    error.status = 400;
    throw error;
  }
};

userSchema.statics.login = async function (email, password) {
  const user = await this.findOne({ email });
  const error = new Error();
  if (user) {
    const hashedpass = user.hashedpass;
    if (await bcrypt.compare(password, hashedpass)) {
      return user;
    }
    error.message = "Incorrect password";
    error.status = 400;
    throw error;
  } else {
    error.message = "Email doesn't exist";
    error.status = 400;
    throw error;
  }
};

userSchema.statics.findUser = async function (id) {
  const user = await this.findById(id);
  return user;
};

userSchema.statics.getAllUsers = async function () {
  const users = await this.find({});
  return users;
};
module.exports = mongoose.model("User", userSchema);
