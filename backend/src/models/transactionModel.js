const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Account = require("../models/accountModel");
const User = require("../models/userModel");

const transactionSchema = new Schema(
  {
    description: {
      type: String,
      required: true,
    },
    amount: {
      type: mongoose.Schema.Types.Decimal128,
      required: true,
      min: 0,
    },
    type: {
      type: String,
      required: true,
      enum: ["deposit", "transfer", "payment"],
    },
    balanceAfter: {
      type: [mongoose.Schema.Types.Decimal128],
      required: true,
    },
    sourceAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
    },
    destinationAccount: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Account",
    },
  },
  { timestamps: true }
);

transactionSchema.statics.deposit = async function (body) {
  const { sourceAccount, amount } = body;
  const account = await Account.findOneAndUpdate(
    { _id: sourceAccount },
    { $inc: { balance: amount } },
    { new: true }
  );
  const transaction = await new this({
    description: `Account deposited with an amount of ${amount}`,
    amount,
    type: "deposit",
    balanceAfter: [account.balance],
    sourceAccount: sourceAccount,
  }).save();
  return transaction;
};

transactionSchema.statics.transfer = async function (body) {
  const { sourceAccount: srcId, destinationAccount: dstId, amount } = body;
  const sourceAccount = await Account.findOneAndUpdate(
    { _id: srcId },
    { $inc: { balance: -amount } },
    { new: true }
  );
  const sourceUser = await User.findOne({ _id: sourceAccount.user });
  const destinationAccount = await Account.findOneAndUpdate(
    { _id: dstId },
    { $inc: { balance: amount } },
    { new: true }
  );
  const destinationUser = await User.findOne({ _id: destinationAccount.user });
  const transaction = await new this({
    description: `${sourceUser.displayName} sent an amount of ${amount} to ${destinationUser.displayName}`,
    amount,
    type: "transfer",
    balanceAfter: [sourceAccount.balance, destinationAccount.balance],
    sourceAccount: srcId,
    destinationAccount: dstId,
  }).save();
  return transaction;
};

transactionSchema.statics.payment = async function (body) {
  const { sourceAccount, amount, description } = body;
  const account = await Account.findOneAndUpdate(
    { _id: sourceAccount },
    { $inc: { balance: -amount } },
    { new: true }
  );
  const transaction = await new this({
    description,
    amount,
    type: "payment",
    balanceAfter: [account.balance],
    sourceAccount: sourceAccount,
  }).save();
  return transaction;
};

transactionSchema.statics.getUserTransactions = async function (accountIDs) {
  const IDs = accountIDs.split(",");
  const transactions = await this.find({
    $or: [
      { sourceAccount: { $in: IDs } },
      { destinationAccount: { $in: IDs } },
    ],
  }).sort({ createdAt: -1 });
  return transactions;
};

transactionSchema.statics.getAllTransactions = async function () {
  const transactions = await this.find().sort({ createdAt: -1 });
  return transactions;
};

module.exports = new mongoose.model("Transaction", transactionSchema);
