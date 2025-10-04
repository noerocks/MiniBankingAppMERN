const router = require("express").Router();
const accountHolderRoutes = require("./accountHolder");
const checkRole = require("../../middlewares/checkRole");
const {
  create,
  getAllAccounts,
  updateAccount,
  deleteAccount,
} = require("../../controllers/accountController");
const requireAuth = require("../../middlewares/requireAuth");

router.use(requireAuth);

router.post("/create", create);
router.get("/getAllAccounts", getAllAccounts);
router.patch("/updateAccount/:id", updateAccount);
router.delete("/deleteAccount/:id", deleteAccount);
router.use("/accountholder/", checkRole("accountholder"), accountHolderRoutes);

module.exports = router;
