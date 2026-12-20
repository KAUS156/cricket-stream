require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const cors = require("cors");
const path = require("path");
const User = require("./models/User");
const app = express();
mongoose.connect(process.env.MONGO_URI).then(() => console.log("MongoDB connected")).catch(e => console.log(e));
app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(session({ secret: process.env.SESSION_SECRET, resave: false, saveUninitialized: false, cookie: { maxAge: 7*24*60*60*1000 } }));
app.use(passport.initialize());
app.use(passport.session());
passport.serializeUser((u, d) => d(null, u.id));
passport.deserializeUser(async (id, d) => d(null, await User.findById(id)));
passport.use(new GoogleStrategy({
  clientID: process.env.GOOGLE_CLIENT_ID,
  clientSecret: process.env.GOOGLE_CLIENT_SECRET,
  callbackURL: "/auth/google/callback"
}, async (a, r, profile, done) => {
  let user = await User.findOne({ googleId: profile.id });
  if (!user) user = await User.create({
    googleId: profile.id, name: profile.displayName,
    email: profile.emails[0].value,
    photo: profile.photos[0] ? profile.photos[0].value : "",
    isAdmin: profile.emails[0].value === process.env.ADMIN_EMAIL
  });
  done(null, user);
}));
app.use("/auth", require("./routes/auth"));
app.use("/api/matches", require("./routes/match"));
app.use("/api/admin/matches", require("./routes/admin"));
app.use(express.static(path.join(__dirname, "../client")));
app.listen(process.env.PORT || 5000, () => console.log("Server: http://localhost:" + (process.env.PORT || 5000)));
