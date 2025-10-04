const Account = require("../models/accountModel");

const create = async (req, res) => {
  try {
    console.log(req.body);
    const acc = await Account.createAccount(req.body);
    res.status(200).json({ acc });
  } catch (error) {
    if (error.status === 400) {
      res.status(400).json({ error: error.message });
    }
    res.status(500).json({ error: error.message });
  }
};

const getAllAccounts = async (req, res) => {
  try {
    const accounts = await Account.getAllAccounts();
    res.status(200).json(accounts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAccountsByUser = async (req, res) => {
  try {
    const accounts = await Account.getAccountsByUser(req.user.id);
    res.status(200).json(accounts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateAccount = async (req, res) => {
  try {
    const { id } = req.params;
    console.log(id);
    const account = await Account.updateAccount(id, req.body);
    res.status(200).json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteAccount = async (req, res) => {
  try {
    const { id } = req.params;
    const account = await Account.deleteAccount(id);
    res.status(200).json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const authenticate = async (req, res) => {
  try {
    const { id } = req.params;
    const { pinCode } = req.body;
    const account = await Account.authenticate(id, pinCode);
    res.status(200).json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAccountById = async (req, res) => {
  try {
    const { id } = req.params;
    const account = await Account.getById(id);
    res.status(200).json(account);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  create,
  getAccountsByUser,
  getAllAccounts,
  updateAccount,
  deleteAccount,
  authenticate,
  getAccountById,
};
