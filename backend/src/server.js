const express = require("express");
const app = express();
require("dotenv").config();
const dbConnect = require("./config/dbConnect");
require("./config/passportSetup");
const cors = require("cors");
const passport = require("passport");
const authRoutes = require("./routes/authRoutes");
const accountRoutes = require("./routes/accounts/accountRoutes");
const userRoutes = require("./routes/userRoutes");
const transactionRoutes = require("./routes/transactionRoutes");

dbConnect();

app.use(express.json());
app.use(passport.initialize());
app.use(cors());

app.use("/api/auth/", authRoutes);
app.use("/api/account/", accountRoutes);
app.use("/api/user/", userRoutes);
app.use("/api/transaction", transactionRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`Server is listening to port ${PORT}`);
});
