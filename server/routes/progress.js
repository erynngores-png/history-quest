import express from "express";
import Progress from "../models/Progress.js";
import User from "../models/User.js";

const router = express.Router();

router.post("/save", async (req, res) => {
    try {
        const { studentId, score } = req.body;
        console.log("SCORE RECIEVED BY SERVER", score);

        const student = await User.findOne({
            _id: studentId,
            role: "student"
        });

        if (!student) {
            return res.status(404).json({
                message: "Student not found."
            });
        }

        console.log("Student found:", student._id);
        console.log("Teacher ID:", student.teacherId);
        
        const progress = new Progress({
            studentId: student._id,
            teacherId: student.teacherId,
            game: "Boston Harbor",
            score,
            passed: score === 10
        });

        await progress.save();

        res.status(201).json({
            message: "Progress saved successfully!",
            progress
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to save progress."
        });
    }
});

router.get("/teacher/:teacherId", async (req, res) => {
    try {
        const { teacherId } = req.params;

        const teacher = await User.findOne({
            _id: teacherId,
            role: "teacher"
        });

        if (!teacher) {
            return res.status(404).json({
                message: "Teacher not found."
            });
        }

        const progress = await Progress.find({ teacherId })
            .populate("studentId", "username")
            .sort({ attemptedAt: -1 });
        
        res.status(200).json(progress);
    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Unable to retrieve student progress."
        });
    }
});

export default router;