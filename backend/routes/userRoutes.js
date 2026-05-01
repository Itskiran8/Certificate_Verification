const express = require("express");

const router = express.Router();

const User = require("../models/User");


// REGISTER
router.post("/register", async (req, res) => {

    try {

        console.log(req.body);

        const user = new User({

            username: req.body.username,
            email: req.body.email,
            password: req.body.password

        });

        await user.save();

        res.status(201).json({
            message: "User Registered Successfully"
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
});


// LOGIN
router.post("/login", async (req, res) => {

    try {

        const user = await User.findOne({
            email: req.body.email
        });

        if (!user) {

            return res.status(401).json({
                message: "User not found"
            });
        }

        if (user.password !== req.body.password) {

            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        res.json({
            message: "Login Successful",
            user
        });

    } catch (err) {

        console.log(err);

        res.status(500).json({
            message: err.message
        });
    }
});


// GET USERS
router.get("/", async (req, res) => {

    const users = await User.find();

    res.json(users);
});

module.exports = router;