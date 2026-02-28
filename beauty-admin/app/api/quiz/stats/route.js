import dbConnect from '@/lib/db';
import QuizResult from '@/models/QuizResult';

export async function GET() {
    await dbConnect();
    try {
        const stats = await QuizResult.aggregate([
            { $group: { _id: '$skinType', count: { $sum: 1 } } }
        ]);
        return Response.json({ success: true, data: stats });
    } catch (error) {
        return Response.json({ success: false, error: error.message }, { status: 400 });
    }
}
