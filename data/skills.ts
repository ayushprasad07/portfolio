export type SkillGroup = {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: "Languages",
    items: ["Java", "Python", "JavaScript", "HTML", "CSS", "SQL"],
  },
  {
    title: "Databases",
    items: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Supabase", "pgvector"],
  },
  {
    title: "Frameworks and Libraries",
    items: ["React.js", "Next.js", "Node.js", "Express.js", "MERN Stack"],
  },
  {
    title: "AI / ML",
    items: [
      "Retrieval-Augmented Generation",
      "Embeddings",
      "Semantic Search",
      "LLM Integration",
      "AWS SageMaker",
      "Amazon Bedrock",
    ],
  },
  {
    title: "Cloud and DevOps",
    items: [
      "AWS",
      "Docker",
      "Nginx",
      "Vercel",
      "CI/CD",
      "GitHub Actions",
    ],
  },
  {
    title: "Core CS",
    items: [
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
]

/** Extra tools listed on the resume, shown on the About page. */
export const toolGroup: SkillGroup = {
  title: "Tools",
  items: ["Git", "GitHub", "Figma", "Postman", "REST APIs"],
}
