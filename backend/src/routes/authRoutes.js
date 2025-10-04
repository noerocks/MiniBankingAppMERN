const router = require("express").Router();
const passport = require("passport");
const jwt = require("../utils/token");
const {
  register,
  login,
  requestEmailVerificationCode,
  verifyEmailOTP,
} = require("../controllers/authController");

router.post("/register", register);
router.post("/login", login);
router.get("/google", (req, res, next) => {
  const { role } = req.query;
  passport.authenticate("google", {
    scope: ["profile", "email"],
    state: role,
  })(req, res, next);
});
router.post("/requestEmailVerificationCode", requestEmailVerificationCode);
router.post("/verifyEmailOTP", verifyEmailOTP);
router.get(
  "/google/redirect",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.FRONTEND_URL}/login`,
  }),
  (req, res) => {
    console.log(req.user);
    const token = jwt.generateToken(req.user);
    console.log("Google Auth Success");
    res.redirect(`${process.env.FRONTEND_URL}/google/success?token=${token}`);
  }
);

module.exports = router;
