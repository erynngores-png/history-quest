import express from "express";
import User from "../models/User.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const rawUsername = req.body.username?.trim();
        const cleanEmail = req.body.email?.trim().toLowerCase();
        const cleanClassCode = req.body.classCode?.trim().toUpperCase();
        const { username, email, password, role, classCode } = req.body;

        if (!password || !role || (role === "student" && !rawUsername) || (role === "teacher" && !email)) {
            return res.status(400).json({
                message: "Please fill in all required fields."
            });
        }

        if (role === "student" && password.length < 8) {
            return res.status(400).json({
                message: "Student passwords must be at least 8 characters."
            });
        }

        if (role === "teacher" && (
            password.length < 8 ||
            !/[0-9]/.test(password) ||
            !/[^A-Za-z0-9]/.test(password)
        )) {
            return res.status(400).json({
                message: "Teacher passwords must have at least 8 characters, one number, and one special character."
            });
        }

        if (role === "student" && !cleanClassCode) {
            return res.status(400).json({
                message: "Students must enter a class code."
            });
        }

        let teacher = null;

        if (role === "student") {
            teacher = await User.findOne({
                teacherClassCode: cleanClassCode,
                role: "teacher"
            });
            if (!teacher) {
                return res.status(400).json({
                    message: "Invalid class code."
                });
            }
        }

        const existingUser = role === "student" 
            ? await User.findOne({ username: rawUsername })
            : await User.findOne({ email: cleanEmail });

        if (existingUser) {
            return res.status(400).json({
                message: "Account already exists."
            });
        }

        const teacherClassCode = role === "teacher"
            ? Math.random().toString(36).substring(2, 8).toUpperCase()
            : undefined;

        const newUser = new User({
            username: role === "student" ? rawUsername : undefined,
            email: role === "teacher" ? cleanEmail : undefined,
            password,
            role,
            classCode: role === "student" ? classCode: null,
            teacherId: role === "student" ? teacher._id : null,
            teacherClassCode: role === "teacher" ? teacherClassCode : undefined
        });

        await newUser.save();

        res.status(201).json({
            message: "Account created successfully!",
            id: newUser._id,
            role: newUser.role,
            teacherClassCode: newUser.teacherClassCode
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
});

router.post("/login", async (req, res) => {
    try {
        const cleanEmail = req.body.email?.trim().toLowerCase();
        const cleanUsername = req.body.username?.trim();
        const { password, role } = req.body;

        const user = role === "teacher"
            ? await User.findOne({ email: cleanEmail, role: "teacher" })
            : await User.findOne({ username: cleanUsername, role: "student" });

        if (!user) {
            return res.status(400).json({
                message: "Incorrect username/email or password."
            });
        }

        const passwordMatches = await bcrypt.compare(password, user.password);

        if (!passwordMatches) {
            return res.status(400).json({
                message: "Incorrect username/email or password."
            });
        }

        res.status(200).json({
            message: "Login successful!",
            role: user.role,
            id: user._id,
            teacherClassCode: user.teacherClassCode
        });
    }
    catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Server error"
        });
    }
});

export default router;