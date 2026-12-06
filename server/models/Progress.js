import mongoose from "mongoose";

const progressSchema = new mongoose.Schema({
    studentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    }, 
    teacherId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    game: {
        type: String,
        required: true,
        default: "Boston Harbor"
    },
    passed: {
        type: Boolean,
        required: true
    },
     score: {
        type: Number,
        required: true,
        min: 0,
        max: 10
    },
    attemptedAt: {
        type: Date,
        default: Date.now
    }
});

const Progress = mongoose.model("Progress", progressSchema);

export default Progress;