export type ProjectKind = "personal" | "professional"
export type ProjectArt = "ai-tute" | "gitread" | "communityhub" | "novaprompt"

export type Project = {
  slug: string
  name: string
  summary: string
  technologies: string[]
  art: ProjectArt
  kind: ProjectKind
  featured: boolean
  githubUrl?: string
  liveUrl?: string
  highlights?: string[]
}

/**
 * Links are the URLs embedded in Ayush_Prasad_Resume_v2.pdf.
 * NovaPrompt has no repository or live URL in that file.
 */
export const projects: Project[] = [
  {
    slug: "ai-tute",
    name: "AI-Tute",
    summary:
      "An intelligent learning platform that allows users to upload PDF documents, summarize content and interact with an AI tutor using Retrieval-Augmented Generation and semantic search.",
    technologies: [
      "Next.js",
      "React.js",
      "RAG",
      "Embeddings",
      "Vector Search",
      "Supabase Storage",
    ],
    art: "ai-tute",
    kind: "personal",
    featured: true,
    githubUrl: "https://github.com/ayushprasad07/ai-tute",
    liveUrl: "https://ai-tute.vercel.app",
    highlights: [
      "Document ingestion with text extraction, chunking and embedding generation.",
      "Semantic search and context-aware answers over uploaded PDFs.",
      "Supabase Storage for documents, with a React interface for upload, summary and Q&A.",
    ],
  },
  {
    slug: "gitread",
    name: "GitRead",
    summary:
      "An AI-powered application that analyzes GitHub repositories, their metadata and code structure to generate professional README files. Integrates GitHub App OAuth and webhooks for automated generation.",
    technologies: [
      "Next.js",
      "TypeScript",
      "GitHub App",
      "OAuth",
      "Webhooks",
      "Gemini",
      "Vercel",
    ],
    art: "gitread",
    kind: "personal",
    featured: true,
    githubUrl: "https://github.com/ayushprasad07/git-read",
    liveUrl: "https://git-read-bot.vercel.app/",
    highlights: [
      "Reads repository metadata, structure and context to draft a README.",
      "GitHub App OAuth and webhooks trigger generation on install or push.",
      "Deployed on Vercel with CI/CD.",
    ],
  },
  {
    slug: "communityhub",
    name: "CommunityHub",
    summary:
      "A MERN-based community platform with role-based access control and a responsive interface for managing community announcements and communication.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "RBAC"],
    art: "communityhub",
    kind: "personal",
    featured: true,
    githubUrl: "https://github.com/ayushprasad07/society-app",
  },
  {
    slug: "novaprompt",
    name: "NovaPrompt",
    summary:
      "Professional freelance work on a production AI prompt marketplace. I built backend systems, admin and superadmin dashboards, role-based access, REST APIs, and the Docker, Nginx and Redis deployment path.",
    technologies: [
      "REST APIs",
      "RBAC",
      "Docker",
      "Nginx",
      "Redis",
    ],
    art: "novaprompt",
    kind: "professional",
    featured: false,
    highlights: [
      "Developed backend systems and admin and superadmin dashboards.",
      "Implemented secure role-based access control across privilege levels.",
      "Designed RESTful APIs for a live application with 50,000+ Play Store downloads.",
      "Deployed the stack with Docker and Nginx as a reverse proxy.",
      "Integrated Redis caching and improved API response time by over 40%.",
    ],
  },
]

export const featuredProjects = projects.filter((project) => project.featured)

/** No additional small projects are documented on the resume. */
export const smallProjects: Project[] = []
