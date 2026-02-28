import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import QuizResult from '@/models/QuizResult';
import Product from '@/models/Product';

/**
 * POST /api/quiz
 * Saves quiz results and returns recommended products.
 */
export async function POST(req) {
    await dbConnect();

    try {
        const body = await req.json();
        const { email, skinType, quizAnswers } = body;

        if (!email || !skinType) {
            return NextResponse.json({ success: false, error: 'Email and skin type are required.' }, { status: 400 });
        }

        // Logic to find recommended products based on skinType
        // In a real app, products would have a 'targetSkinType' field.
        // For now, we'll return a few relevant products.
        const recommendations = await Product.find({}).limit(3);

        const quizResult = await QuizResult.create({
            email,
            skinType,
            quizAnswers,
            recommendations: recommendations.map(p => p._id),
        });

        return NextResponse.json({ success: true, data: quizResult, recommendations });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
