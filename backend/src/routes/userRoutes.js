const router = require("express").Router();
const requiredAuth = require("../middlewares/requireAuth");
const {
  getCurrentUser,
  getAllUsers,
} = require("../controllers/userController");

router.use(requiredAuth);

router.get("/", getAllUsers);
router.get("/getCurrentUser", getCurrentUser);

module.exports = router;
