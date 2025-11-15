import { OpenAIEmbeddings } from "@langchain/openai";
import { RecursiveCharacterTextSplitter } from "langchain/text_splitter";

const openAIApiKey: string = process.env.OPENAI_API_KEY || "";

// Only throw error if trying to use embeddings without API key
// This allows the app to run, but Knowledge Base won't work without the key
if (!openAIApiKey) {
  console.warn("⚠️  OpenAI API key not found. Knowledge Base feature will be disabled.");
  console.warn("   Add OPENAI_API_KEY to .env.local to enable document uploads.");
  console.warn("   Get your key at: https://platform.openai.com/api-keys");
}

export const generateChunks = new RecursiveCharacterTextSplitter({
  chunkSize: 800,
  chunkOverlap: 80,
  lengthFunction: (input) => input.length,
});

export const generateEmbeddings = openAIApiKey 
  ? new OpenAIEmbeddings(
      {
        openAIApiKey,
        modelName: "text-embedding-3-large",
      },
      { maxRetries: 3 }
    )
  : null;
