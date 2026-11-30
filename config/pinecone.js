
import dotenv from "dotenv";
import { Pinecone } from "@pinecone-database/pinecone";

// Load environment variables
dotenv.config();

const apiKey = process.env.PINECONE_API_KEY;

if (!apiKey) {
    throw new Error(
        "PINECONE_API_KEY is missing. Check your .env file."
    );
}

const pinecone = new Pinecone({
    apiKey: apiKey
});

// Connect to existing Document Index
const index = pinecone.index({
    name: process.env.PINECONE_INDEX,
    namespace: process.env.PINECONE_NAMESPACE
});

export {
    pinecone,
    index
};