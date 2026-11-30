
import "dotenv/config";
import { index } from "../config/pinecone.js";
import companyDocuments from "../data/companyDocuments.js";

const insertDocuments = async () => {
    try {
        console.log("Inserting documents into Pinecone...");

        const response = await index.documents.upsert({
            documents: companyDocuments
        });

        console.log("Documents inserted successfully!");
        console.log("Response:", response);
    } catch (error) {
        console.error("Document insertion failed:");
        console.error(error.message);
        process.exitCode = 1;
    }
};

insertDocuments();