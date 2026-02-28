import mongoose from 'mongoose';

/**
 * ContactInquiry Model
 * Stores user inquiries submitted via the Contact Us page.
 */

const ContactInquirySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    message: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ['Pending', 'Reviewed', 'Resolved'],
        default: 'Pending',
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
});

export default mongoose.models.ContactInquiry || mongoose.model('ContactInquiry', ContactInquirySchema);
