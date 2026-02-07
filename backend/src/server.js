import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {prisma} from "./prisma.js";
import session from "express-session";
import passport from "./auth.js";
import rateLimit from "./rateLimit.js";

dotenv.config();
const PORT = process.env.PORT || 4000;

const app = express();

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    exposedHeaders: [
      "X-RateLimit-Limit",
      "X-RateLimit-Remaining",
      "X-RateLimit-Reset",
    ],
  })
);


app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
  }),
);

app.use(passport.initialize());
app.use(passport.session());


app.get("/", (req, res) => {
  res.send(" API is running 🚀");
});


app.get("/quote", rateLimit, async (req, res) => {
   const count = await prisma.quote.count();
  const randomIndex = Math.floor(Math.random() * count);

  const quote = await prisma.quote.findFirst({
    skip: randomIndex,
  });
  res.json(quote);
});

passport.serializeUser((user, done) => done(null, user.id));
passport.deserializeUser(async (id, done) => {
  const user = await prisma.user.findUnique({ where: { id } });
  done(null, user);
});

app.get(
  "/auth/google",
  passport.authenticate("google", {
    scope: ["email", "profile"],
    session: true,
  }),
);

app.get(
  "/auth/google/callback",
  passport.authenticate("google", { failureRedirect: "/" }),
  (req, res) => {
    res.redirect("http://localhost:5173");
  },
);

app.get("/me", (req, res) => {
  res.json(req.user || null);
});

app.post("/logout", (req, res, next) => {
  req.logout(err => {
    if (err) return next(err);

    req.session.destroy(() => {
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });
});



app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
