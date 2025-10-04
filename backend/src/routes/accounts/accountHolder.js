const router = require("express").Router();
const {
  getAccountsByUser,
  authenticate,
  getAccountById,
} = require("../../controllers/accountController");

router.get("/", getAccountsByUser);
router.post("/authenticate/:id", authenticate);
router.get("/:id", getAccountById);

module.exports = router;
