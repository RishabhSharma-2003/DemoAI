
import "dotenv/config";
import { index } from "../config/pinecone.js";

const searchDocuments = async () => {
    try {
        const query = "Does ABC Technologies provide cloud services?";

        console.log("Searching Pinecone...");
        console.log("Question:", query);

        const response = await index.documents.search({
            scoreBy: [
                {
                    type: "embed",
                    field: "chunk_text",
                    query
                }
            ],
            topK: 3,
            includeFields: [
                "title",
                "chunk_text",
                "category"
            ]
        });

        console.log("\nSearch Results:");

        console.dir(response, { depth: null });

    } catch (error) {
        console.error("Search failed:");
        console.error(error.message);
        process.exitCode = 1;
    }
};

searchDocuments();