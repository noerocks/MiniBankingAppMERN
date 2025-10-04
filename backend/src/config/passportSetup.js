const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const User = require("../models/userModel");
const Account = require("../models/accountModel");
const { sendWelcome } = require("../utils/email");

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/redirect",
      passReqToCallback: true,
    },
    async (req, accessToken, refreshToken, profile, done) => {
      const role = req.query.state;
      const {
        id: googleId,
        emails: [{ value: email }],
        displayName,
        name: { familyName: lastName, givenName: firstName },
        photos: [{ value: photoUrl }],
      } = profile;
      try {
        const user = await User.findOne({ googleId });
        if (user) {
          console.log(`user is: ${user}`);
          done(null, user);
        } else {
          const newUser = await new User({
            googleId,
            email,
            role,
            displayName,
            firstName,
            lastName,
            photoUrl,
          }).save();
          if (newUser.role === "accountholder") {
            const account = new Account({ user: newUser._id }).save();
          }
          console.log(`new user is: ${newUser}`);
          sendWelcome(newUser);
          done(null, newUser);
        }
      } catch (error) {
        done(error, null);
      }
    }
  )
);
