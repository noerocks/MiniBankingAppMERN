const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const bcrypt = require("bcrypt");

const accountSchema = new Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    accountType: {
      type: String,
      default: "Savings",
    },
    balance: {
      type: mongoose.Schema.Types.Decimal128,
      default: 0.0,
    },
    pinCode: {
      type: String,
    },
    status: {
      type: String,
      enum: ["Active", "Pending", "Inactive", "Blocked"],
      default: "Pending",
      required: true,
    },
  },
  { timestamps: true }
);

accountSchema.statics.createAccount = async function (body) {
  const account = await new this(body).save();
  return account;
};

accountSchema.statics.getAccountsByUser = async function (id) {
  const accounts = await this.find({ user: id }).select("-pinCode");
  return accounts;
};

accountSchema.statics.getById = async function (id) {
  const account = await this.findOne({ _id: id });
  return account;
};

accountSchema.statics.getAllAccounts = async function () {
  const accounts = await this.find().populate("user");
  return accounts;
};

accountSchema.statics.updateAccount = async function (id, body) {
  const { pinCode } = body;
  if (pinCode) {
    const salt = await bcrypt.genSalt(10);
    body.pinCode = await bcrypt.hash(pinCode, salt);
  }
  const account = await this.updateOne({ _id: id }, body);
  return account;
};

accountSchema.statics.deleteAccount = async function (id) {
  const result = await this.deleteOne({ _id: id });
  return result;
};

accountSchema.statics.authenticate = async function (id, pinCode) {
  const account = await this.findOne({ _id: id });
  if (!(await bcrypt.compare(pinCode, account.pinCode))) {
    throw Error("Incorrect pin");
  } else return account;
};

module.exports = new mongoose.model("Account", accountSchema);
