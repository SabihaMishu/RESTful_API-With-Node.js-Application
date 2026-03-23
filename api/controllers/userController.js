const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../../models/user");

// SIGNUP
exports.signup = (req, res) => {
  User.find({ email: req.body.email })
    .exec()
    .then((user) => {
      if (user.length >= 1)
        return res.status(409).json({ message: "Email already exists" });

      bcrypt.hash(req.body.password, 10, (err, hash) => {
        if (err) return res.status(500).json({ error: err });

        const newUser = new User({
          _id: new mongoose.Types.ObjectId(),
          email: req.body.email,
          password: hash,
        });

        newUser
          .save()
          .then((result) =>
            res.status(201).json({ message: "User created successfully", createdUser: result })
          )
          .catch((err) => res.status(500).json({ error: err }));
      });
    })
    .catch((err) => res.status(500).json({ error: err }));
};

// LOGIN
exports.login = (req, res) => {
  User.findOne({ email: req.body.email })
    .exec()
    .then((user) => {
      if (!user) return res.status(401).json({ message: "Auth failed" });

      bcrypt.compare(req.body.password, user.password, (err, result) => {
        if (err) return res.status(401).json({ message: "Auth failed" });

        if (result) {
          const token = jwt.sign(
            { email: user.email, userId: user._id },
            process.env.JWT_KEY,
            { expiresIn: "1h" }
          );
          return res.status(200).json({ message: "Auth successful", token });
        }

        return res.status(401).json({ message: "Auth failed" });
      });
    })
    .catch((err) => res.status(500).json({ error: err }));
};

