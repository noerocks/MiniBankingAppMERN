const checkRole = (role) => {
  return function (req, res, next) {
    if (req.user.role === role) {
      return next();
    }
    return res.status(401).json({ error: "Unauthorized" });
  };
};

module.exports = checkRole;
