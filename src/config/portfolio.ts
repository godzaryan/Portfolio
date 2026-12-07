import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  about: {
    name: "Akash Kumar (Devil)",
    role: "Full Stack & Security Engineer",
    location: "Kolkata, India",
    bio: "B.Tech 4th-year student passionate about building real-world apps, debugging complex systems, and exploring ethical hacking.",
    extendedBio:
      "I also have a solid grasp on UI/UX design via Figma, and I enjoy reverse-engineering and modding games in my free time.",
    status: "OPEN_TO_WORK",
  },
  skills: {
    languages: ["TypeScript", "Python", "Go", "Rust"],
    frameworks: ["Next.js", "React", "Node.js", "Express", "Tailwind CSS"],
    tools: [
      "Docker",
      "Git",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "AWS",
      "Cheat Engine",
      "Burp Suite",
      "Cursor",
      "Google Antigravity",
    ],
    design: ["Framer Motion", "Figma", "WebGL", "Three.js", "Adobe XD"],
  },
  experience: [
    {
      id: "makaut-sec",
      title: "Red Team & Vulnerability Researcher",
      role: "Penetration Tester / Automation Lead",
      period: "Recent",
      description:
        "Identified and documented critical zero-day vulnerabilities in enterprise-scale university infrastructure (MAKAUT). Developed automated penetration testing suites leveraging AI to expose administrative backdoors, authentication bypasses, and complex data exposure vectors.",
      type: "SECURITY",
      tech: ["Python", "Penetration Testing", "AI Integration", "Red Teaming"],
    },
    {
      id: "freelance-ai",
      title: "AI Solutions Architect & Full Stack Engineer",
      role: "Freelance Software Engineer",
      period: "2026",
      description:
        "Delivering high-performance, scalable web and mobile applications for global clients. Pioneering the integration of Agentic AI, Large Language Models (LLMs), and Generative AI into production-ready software architectures to automate complex workflows.",
      type: "DEVELOPMENT",
      tech: ["Next.js", "Generative AI", "LLMs", "Agentic Systems"],
    },
    {
      id: "bbit-lead",
      title: "Chief Technology Officer & Lead Organizer",
      role: "BBIT Hackathon Core Committee",
      period: "2025 - 2026",
      description:
        "Architected and deployed the central automated portal for the university Coders' Club. Directed technical teams and organized the premier intercollege Hackathons for two consecutive years, driving major technological engagement.",
      type: "LEADERSHIP",
      tech: ["Full Stack", "Systems Architecture", "Team Leadership", "Next.js"],
    },
    {
      id: "anti-cheat-dev",
      title: "Security Systems Engineer & Anti-Cheat Developer",
      role: "Private Infrastructure Security",
      period: "2021 - 2025",
      description:
        "Recruited post-vulnerability disclosure to secure legacy private game server infrastructures. Architected low-level, server-side mitigation tools and custom anti-cheat clients to neutralize exploits and ensure robust server stability.",
      type: "SECURITY",
      tech: ["C#", "C", "Lua", "Reverse Engineering", "Server Security"],
    },
    {
      id: "ui-low-level",
      title: "Systems Analyst & UI/UX Architect",
      role: "Interface & Low-Level Design",
      period: "2021 - 2025",
      description:
        "Bridged the gap between high-fidelity interface design and low-level system architecture. Mastered memory manipulation and binary analysis while concurrently designing intuitive, user-centric software interfaces.",
      type: "SYSTEMS",
      tech: ["Figma", "Cheat Engine", "IDA Pro", "Java"],
    },
    {
      id: "rockstar-collab",
      title: "Reverse Engineering Specialist",
      role: "Game Security Collaborator",
      period: "2020",
      description:
        "Collaborated with a former Rockstar Games Security Lead to reverse-engineer proprietary game binaries. Engineered a custom memory-injected debug suite for Project IGI, enabling advanced world traversal and granular memory object inspection.",
      type: "SECURITY",
      tech: ["Memory Manipulation", "Reverse Engineering", "Debugging"],
      link: "https://www.youtube.com/watch?v=8UxKiH1--q4",
    },
  ],
  designs: [
    {
      id: "logo-collection",
      title: "Brand & Identity Logos",
      description:
        "A comprehensive collection of brand identities and logos designed for various organizations and products.",
      tech: ["Figma", "Vector Graphics", "Branding"],
      status: "COMPLETED",
      images: [
        "/images/logos/coders-club.jpg",
        "/images/logos/crecxo.jpg",
        "/images/logos/devil.jpg",
        "/images/logos/ferit.jpg",
        "/images/logos/knitrro.jpg",
        "/images/logos/mpa.jpg",
        "/images/logos/nyay-sathi.jpg",
        "/images/logos/seemless.jpg",
        "/images/logos/tensorgeek.jpg",
      ],
    },
    {
      id: "server-data-manager",
      title: "Server Data Manager",
      description:
        "A comprehensive dashboard for managing game server data, player logs, and real-time statistics.",
      tech: ["Figma", "UI/UX", "Dashboard"],
      status: "COMPLETED",
      images: [
        "/images/ui/server-data-manager-home.jpg",
        "/images/ui/server-data-manager-logs.jpg",
        "/images/ui/server-data-manager-players.jpg",
      ],
    },
    {
      id: "attendance-system",
      title: "Attendance System",
      description:
        "A management interface for tracking user attendance and organizational metrics.",
      tech: ["Figma", "Web App UI"],
      status: "COMPLETED",
      images: [
        "/images/ui/attendance-home.jpg",
        "/images/ui/attendance-view.jpg",
        "/images/ui/attendance-users.jpg",
      ],
    },
    {
      id: "nyay-sathi",
      title: "Nyay Sathi Mobile App",
      description:
        "High-fidelity mobile application screens including home feed, chat interface, and search functionalities.",
      tech: ["Figma", "Mobile UI", "Prototyping"],
      status: "COMPLETED",
      images: [
        "/images/ui/nyay-sathi-home.jpg",
        "/images/ui/nyay-sathi-news.jpg",
        "/images/ui/nyay-sathi-chat.jpg",
        "/images/ui/nyay-sathi-search.jpg",
        "/images/ui/nyay-sathi-menu.jpg",
      ],
    },
    {
      id: "igi-mod-tools",
      title: "Project IGI Modding Suite",
      description:
        "Custom launcher concepts, commander interfaces, and editors built for Project IGI modding communities.",
      tech: ["Figma", "Game UI", "Desktop App"],
      status: "COMPLETED",
      images: [
        "/images/ui/igi2-launcher-1.jpg",
        "/images/ui/igi2-launcher-2.jpg",
        "/images/ui/igi2-launcher-3.jpg",
        "/images/ui/igi2-commander-1.jpg",
        "/images/ui/igi2-commander-2.jpg",
        "/images/ui/igi2-player-editor.jpg",
        "/images/ui/igi2-weapons-editor.png",
        "/images/ui/igi-scoreboard.jpg",
      ],
    },
    {
      id: "game-store",
      title: "Game Store Interface",
      description:
        "A sleek, modern storefront design for discovering and purchasing digital games.",
      tech: ["Figma", "E-commerce UI"],
      status: "COMPLETED",
      images: ["/images/ui/game-store-home.jpg"],
    },
    {
      id: "rat-ui",
      title: "Remote Access Trojan UI",
      description:
        "A highly stylized, hacker-themed command and control interface for network administration and remote access.",
      tech: ["Figma", "Cyberpunk UI", "Dashboard"],
      status: "COMPLETED",
      images: ["/images/ui/rat-ui.jpg"],
    },
  ],
  projects: [
    {
      id: "letssplit",
      title: "LetsSplit",
      description:
        "A modern, multi-tenant expense management application with group settlement algorithms and granular audit logging.",
      tech: ["Next.js", "React", "Web App"],
      link: "https://github.com/godzaryan/LetsSplit",
      status: "STABLE",
    },
    {
      id: "reconnect",
      title: "Reconnect",
      description:
        "A real-time socket-based chat application engineered for high concurrency and zero latency communication.",
      tech: ["Node.js", "Socket.io", "React", "WebSockets"],
      link: "https://github.com/godzaryan/Reconnect",
      status: "BETA",
    },
    {
      id: "igi2-mef-viewer",
      title: "IGI 2 MEF Viewer",
      description:
        "An OpenGL-based 3D model viewer for reverse-engineered IGI 2 Covert Strike binary .mef files. Features high-fidelity rendering of bones, collision meshes, and lightmaps.",
      tech: ["Python", "OpenGL", "Reverse Engineering", "3D Rendering"],
      link: "https://github.com/godzaryan/igi2-mef-viewer",
      status: "PRODUCTION",
      image:
        "https://github.com/user-attachments/assets/6d39cb53-b530-4164-969b-96305820e229",
    },
    {
      id: "igi2-mef-library",
      title: "IGI 2 MEF Library",
      description:
        "A high-performance, specification-driven Python library for parsing binary .mef models. Engineered for 100% accuracy with original game engine coordinate systems and skeletal structures.",
      tech: ["Python", "Binary Parsing", "Data Structures"],
      link: "https://github.com/godzaryan/igi2-mef-library",
      status: "STABLE",
    },
    {
      id: "igotyou",
      title: "IGOTYOU",
      description:
        "A next-generation, multi-modal accessibility suite for Windows. Grants full system control via voice commands, hand gestures, facial expressions, and eye tracking. Powered by Gemini 2.0.",
      tech: ["Python", "Computer Vision", "Gemini 2.0 API", "Gesture Recognition"],
      link: "https://github.com/godzaryan/IGOTYOU",
      status: "PRODUCTION",
    },
    {
      id: "perplexity-automation",
      title: "Perplexity Automation Bot",
      description:
        "A professional headless automation engine. Interacts dynamically with Perplexity AI using Selenium and existing Firefox profiles to orchestrate intelligent prompt dispatch and data extraction.",
      tech: ["Python", "Selenium", "Web Automation", "Data Extraction"],
      link: "https://github.com/godzaryan/Perplexity-Automation-Bot",
      status: "STABLE",
    },
    {
      id: "docstructurex-persona",
      title: "DocStructureX Persona",
      description:
        "A fully offline, CPU-optimized NLP system developed for the Adobe India Hackathon 2025. Extracts and ranks the most relevant PDF sections based on user persona and job-to-be-done.",
      tech: ["Python", "NLP", "Data Extraction", "Offline Processing"],
      link: "https://github.com/godzaryan/DocStructureX-Persona",
      status: "STABLE",
    },
    {
      id: "igi-net",
      title: "IGI.NET",
      description:
        "A comprehensive C# library crafted for deep interaction with Project IGI 2 game servers. Features RCON command execution, real-time event monitoring, and advanced in-game memory manipulation.",
      tech: ["C#", "Server Architecture", "Memory Manipulation", "RCON"],
      link: "https://github.com/godzaryan/IGI.NET",
      status: "PRODUCTION",
      image:
        "https://placehold.co/800x400/10b981/0f172a?text=IGI.NET+Game+Server+Interaction",
    },
    {
      id: "ai-code-generator",
      title: "Generative AI Sandbox",
      description:
        "A full-stack code generator bridging natural language and robust code. Built on Flask and the Google Gemini API to instantly generate code snippets with complex complexity metadata.",
      tech: ["Python", "Flask", "Gemini API", "Full Stack"],
      link: "https://github.com/godzaryan/ai-code-generator",
      status: "BETA",
    },
    {
      id: "genr8",
      title: "Genr8 Autocoder",
      description:
        "An intelligent clipboard monitoring tool leveraging Google's Gemini AI to generate optimized, error-free code snippets on the fly, autonomously typing responses directly into the IDE.",
      tech: ["Python", "Generative AI", "PyAutoGUI", "Automation"],
      link: "https://github.com/godzaryan/genr8",
      status: "PRODUCTION",
    },
    {
      id: "ansir",
      title: "Ansir AI Clipboard Monitor",
      description:
        "An AI-powered clipboard monitor that detects multiple-choice questions, routes them through Google Gemini for analysis, and returns the solution via a sleek, frameless PyQt6 overlay.",
      tech: ["Python", "PyQt6", "Gemini AI", "Background Services"],
      link: "https://github.com/godzaryan/ansir",
      status: "PRODUCTION",
    },
  ],
  socials: {
    github: "https://github.com/godzaryan",
    youtube: "https://www.youtube.com/@d_evil_sky",
    instagram: "https://instagram.com/a.ryan.sky",
    discord: "https://discordapp.com/users/843482811603091458",
    email: "contact@yourdomain.com",
  },
};
