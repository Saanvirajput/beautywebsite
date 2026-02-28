import mongoose from 'mongoose';

/**
 * QuizResult Model
 * Stores skin type quiz results for customer personalization and admin insights.
 */

const QuizResultSchema = new mongoose.Schema({
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    skinType: {
        type: String,
        required: true,
        enum: ['Oily', 'Dry', 'Combination', 'Sensitive', 'Normal'],
    },
    quizAnswers: [
        {
            question: String,
            answer: String,
        },
    ],
    recommendations: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Product',
        },
    ],
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

// Index for faster queries in admin dashboard
QuizResultSchema.index({ skinType: 1 });

export default mongoose.models.QuizResult || mongoose.model('QuizResult', QuizResultSchema);
