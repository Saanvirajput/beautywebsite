import mongoose from 'mongoose';

/**
 * QuizResult Model for Admin Analytics
 */

const QuizResultSchema = new mongoose.Schema({
    email: { type: String, required: true },
    skinType: { type: String, required: true },
    quizAnswers: { type: Array, default: [] },
    recommendations: { type: Array, default: [] },
    createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.QuizResult || mongoose.model('QuizResult', QuizResultSchema);
