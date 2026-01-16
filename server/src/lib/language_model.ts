import { ChatGroq } from "@langchain/groq";

function createLanguageModel(
  apiKey: string,
  model: string = "llama-3.1-8b-instant"
) {
  return new ChatGroq({
    apiKey,
    model,
    maxTokens: 1000,
  });
}

export { createLanguageModel };
