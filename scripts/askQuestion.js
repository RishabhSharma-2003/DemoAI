import "dotenv/config";
import { getRagAnswer } from "../services/ragService.js";

const askQuestion = async () => {
    try {
        const question = "Does ABC Technologies provide cloud services?";

        console.log("Question:", question);

        const result = await getRagAnswer(question);

        console.log("\nAI Answer:\n");
        console.log(result.answer);

        console.log("\nSources:\n");
        console.dir(result.sources, { depth: null });

    } catch (error) {
        console.error("\nRAG process failed:");
        console.error(error.message);

        process.exitCode = 1;
    }
};

askQuestion();