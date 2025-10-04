const Transaction = require("../models/transactionModel");
const createTransaction = async (req, res) => {
  try {
    const { type } = req.params;
    let transaction;
    switch (type) {
      case "deposit": {
        transaction = await Transaction.deposit(req.body);
        break;
      }
      case "transfer": {
        transaction = await Transaction.transfer(req.body);
        break;
      }
      case "payment": {
        transaction = await Transaction.payment(req.body);
        break;
      }
    }
    res.status(200).json(transaction);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getUserTransactions = async (req, res) => {
  try {
    const { accountIDs } = req.params;
    const transactions = await Transaction.getUserTransactions(accountIDs);
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.getAllTransactions();
    res.status(200).json(transactions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createTransaction, getUserTransactions, getAllTransactions };
