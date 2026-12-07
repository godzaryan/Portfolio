import { portfolioData } from "@/config/portfolio";
import type { TerminalLayout } from "@/lib/ai/schema";

/**
 * Deterministic local fallback that builds a structured TerminalLayout directly
 * from static portfolioData when external LLM providers are unavailable.
 */
export function buildLocalConciergeResponse(prompt: string): TerminalLayout {
  const q = prompt.toLowerCase();

  if (q.includes("sec") || q.includes("makaut") || q.includes("hack") || q.includes("anti-cheat")) {
    const matches = portfolioData.experience.filter((e) => e.type === "SECURITY");
    return {
      layout: "list",
      theme: "emerald",
      animationCurve: "smooth",
      message: "Showing Akash's offensive security audits, anti-cheat engineering, and binary research.",
      components: matches.map((m) => ({
        type: "project_card",
        props: { title: m.title, description: `${m.period} · ${m.description}`, tech: m.tech },
      })),
    };
  }

  if (q.includes("igi") || q.includes("reverse") || q.includes("3d") || q.includes("mef")) {
    const matches = portfolioData.projects.filter((p) => p.id.includes("igi"));
    return {
      layout: "split",
      theme: "neon",
      animationCurve: "smooth",
      message: "Project IGI reverse engineering, OpenGL 3D modeling, and C# server automation.",
      components: matches.map((p) => ({
        type: "project_card",
        props: { title: p.title, description: p.description, tech: p.tech, link: p.link },
      })),
    };
  }

  if (q.includes("ai") || q.includes("gemini") || q.includes("vision") || q.includes("llm")) {
    const matches = portfolioData.projects.filter((p) =>
      `${p.title} ${p.description} ${p.tech.join(" ")}`.toLowerCase().match(/ai|gemini|nlp|vision/)
    );
    return {
      layout: "split",
      theme: "emerald",
      animationCurve: "smooth",
      message: "Multimodal AI agents, offline NLP pipelines, and Gemini-powered automation tools.",
      components: matches.map((p) => ({
        type: "project_card",
        props: { title: p.title, description: p.description, tech: p.tech, link: p.link },
      })),
    };
  }

  if (q.includes("stack") || q.includes("skill") || q.includes("tech") || q.includes("tool")) {
    return {
      layout: "split",
      theme: "obsidian",
      animationCurve: "smooth",
      message: "Core engineering, infrastructure, security, and design stack.",
      components: [
        {
          type: "project_card",
          props: {
            title: "Languages & Frameworks",
            description: "Production TypeScript/Next.js web apps alongside Python, Go, Rust & C# systems.",
            tech: [...portfolioData.skills.languages, ...portfolioData.skills.frameworks],
          },
        },
        {
          type: "project_card",
          props: {
            title: "Security, Infra & Design",
            description: "Cloud, databases, reverse engineering debuggers, and 3D/Figma interfaces.",
            tech: [...portfolioData.skills.tools, ...portfolioData.skills.design],
          },
        },
      ],
    };
  }

  return {
    layout: "list",
    theme: "emerald",
    animationCurve: "smooth",
    message: `${portfolioData.about.name} — ${portfolioData.about.role} in ${portfolioData.about.location}.`,
    components: portfolioData.projects.slice(0, 4).map((p) => ({
      type: "project_card",
      props: { title: p.title, description: p.description, tech: p.tech, link: p.link },
    })),
  };
}
