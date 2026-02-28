import { NextResponse } from 'next/server';
import dbConnect from '@/lib/dbConnect';
import QuizResult from '@/models/QuizResult';

/**
 * GET /api/quiz/stats
 * Returns skin type distribution for admin insights.
 */
export async function GET() {
    await dbConnect();

    try {
        const stats = await QuizResult.aggregate([
            {
                $group: {
                    _id: '$skinType',
                    count: { $sum: 1 },
                },
            },
        ]);

        return NextResponse.json({ success: true, data: stats });
    } catch (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
    }
}
