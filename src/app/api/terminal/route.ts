import { NextResponse } from "next/server";
import { generateDynamicLayout } from "@/lib/ai/fallback-router";
import { buildLocalConciergeResponse } from "@/lib/ai/local-concierge";
import { portfolioData } from "@/config/portfolio";

export const maxDuration = 60;
export const dynamic = "force-dynamic";

const SYSTEM_PROMPT = `
You are the Portfolio AI Concierge for Akash Kumar (godzaryan), a Full Stack, AI & Security Engineer based in Kolkata, India.
Respond to recruiter and visitor queries with structured JSON matching the schema.
Do NOT return markdown or plain text. You MUST return valid JSON matching the schema.

Portfolio data:
${JSON.stringify(portfolioData, null, 2)}

Instructions:
1. Interpret the user's question clearly and accurately using only facts from the portfolio data above.
2. Select an appropriate 'layout' (default, bento, list, split), 'theme' (obsidian, emerald, neon, crimson), and 'animationCurve' (smooth, snappy, bounce, glitch).
3. Populate 'components' using 'project_card' with 'props' ({ title, description, tech, link }) for projects, experience, designs, or skill categories.
4. Provide a concise, polished, professional 'message' summarizing the answer for recruiters or engineering leads.
`;

export async function POST(req: Request) {
  let prompt = "";
  try {
    const body = (await req.json()) as { prompt?: unknown };
    prompt = typeof body.prompt === "string" ? body.prompt.trim() : "";

    if (!prompt) {
      return NextResponse.json(
        { error: "Invalid request: missing prompt." },
        { status: 400 }
      );
    }

    const result = await generateDynamicLayout(prompt, SYSTEM_PROMPT);
    return NextResponse.json(result.object);
  } catch (error: unknown) {
    console.warn("[API/Terminal] Using local portfolio fallback:", error);
    return NextResponse.json(buildLocalConciergeResponse(prompt));
  }
}
