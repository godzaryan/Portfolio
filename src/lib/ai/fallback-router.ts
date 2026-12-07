import { generateText } from "ai";
import { createGroq } from "@ai-sdk/groq";
import { createGoogleGenerativeAI } from "@ai-sdk/google";
import { terminalLayoutSchema, type TerminalLayout } from "./schema";

const groq = createGroq({ apiKey: process.env.GROQ_API_KEY });
const google = createGoogleGenerativeAI({ apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY });

const FALLBACK_MODELS = [
  groq("llama-3.3-70b-versatile"),
  groq("llama-3.1-8b-instant"),
  google("gemini-1.5-flash"),
];

export async function generateDynamicLayout(
  prompt: string,
  systemContext: string
): Promise<{ object: TerminalLayout }> {
  let lastError: unknown = null;

  for (const model of FALLBACK_MODELS) {
    try {
      const result = await generateText({
        model,
        system:
          systemContext +
          "\n\nCRITICAL: You MUST respond with ONLY raw JSON matching the schema. Do not use markdown blocks like ```json. Just raw valid JSON.",
        prompt,
      });

      const text = result.text.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed: unknown = JSON.parse(text);
      const validated = terminalLayoutSchema.parse(parsed);
      return { object: validated };
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      console.warn(`[AI SDK] Model ${model.modelId} failed:`, message);
      lastError = error;
    }
  }

  const lastMessage = lastError instanceof Error ? lastError.message : String(lastError);
  throw new Error(`All models failed. Last error: ${lastMessage}`);
}
