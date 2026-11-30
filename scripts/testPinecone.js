
import "dotenv/config";

import { pinecone } from "../config/pinecone.js";

const testConnection = async () => {
    try {
        console.log("Connecting to Pinecone...");

        const response = await pinecone.indexes.list();

        const indexes = response.indexes || [];

        console.log("Pinecone connection successful!");

        console.log(
            "Available indexes:",
            indexes.map(item => item.name)
        );

        const indexExists = indexes.some(
            item => item.name === process.env.PINECONE_INDEX
        );

        if (!indexExists) {
            throw new Error(
                `Index ${process.env.PINECONE_INDEX} not found`
            );
        }

        console.log("Target index verified successfully!");

    } catch (error) {
        console.error("Pinecone connection failed:");
        console.error(error.message);
        process.exitCode = 1;
    }
};

testConnection();