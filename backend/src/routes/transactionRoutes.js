const router = require("express").Router();
const {
  createTransaction,
  getUserTransactions,
  getAllTransactions,
} = require("../controllers/transactionController");

router.get("/", getAllTransactions);
router.post("/:type", createTransaction);
router.get("/:accountIDs", getUserTransactions);

module.exports = router;
