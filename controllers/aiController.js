import { getRagAnswer } from "../services/ragService.js";

export const askQuestion = async (req, res) => {
    try {
        const { question } = req.body || {};

        // 1. Validate question
        if (
            typeof question !== "string" ||
            !question.trim()
        ) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: "Question is required."
            });
        }

        if (question.trim().length > 2000) {
            return res.status(400).json({
                success: false,
                statusCode: 400,
                message: "Question cannot exceed 2000 characters."
            });
        }

        // 2. Generate RAG answer
        const result = await getRagAnswer(question.trim());

        // 3. Return response
        return res.status(200).json({
            success: true,
            statusCode: 200,
            message: "Answer generated successfully.",
            data: {
                question: question.trim(),
                answer: result.answer,
                sources: result.sources
            }
        });

    } catch (error) {
        console.error("AI Controller Error:", error);

        return res.status(502).json({
            success: false,
            statusCode: 502,
            message: "Unable to generate an AI answer. Please try again later."
        });
    }
};