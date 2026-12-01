export const aboutPreview = [
  "I'm Ayush Prasad, a Computer Science and Engineering undergraduate specializing in Artificial Intelligence at KIET Group of Institutions.",
  "I enjoy building full-stack applications and intelligent systems that solve practical problems. My interests include backend engineering, AI-powered applications, Retrieval-Augmented Generation, cloud infrastructure and scalable software development.",
  "Through independent projects and freelance experience, I've worked on production applications, REST APIs, authentication systems, AI integrations and deployment infrastructure.",
]

export const aboutBio = [
  "I'm Ayush Prasad, a Computer Science and Engineering undergraduate specializing in Artificial Intelligence at KIET Group of Institutions in Ghaziabad. I expect to graduate in 2028, and my current CGPA is 8.09/10.",
  "I like work that sits between a clear interface and a system that has to hold up in production. That has meant document pipelines and semantic search, GitHub integrations, community tools with real access control, and freelance backend work on a live product.",
  "I'm looking for a software engineering or machine learning internship. The foundation I keep returning to is data structures, databases and object-oriented design, alongside the cloud and API work I've already shipped.",
]

export const education = [
  {
    school: "KIET Group of Institutions",
    credential: "B.Tech — Computer Science and Engineering (AI)",
    period: "2024–2028 (Expected)",
    detail: "CGPA: 8.09/10",
    place: "Ghaziabad, India",
  },
  {
    school: "Aparnaa World School",
    credential: "Intermediate — CBSE, PCM",
    period: "2021–2023",
    detail: "92%",
    place: "Jharsuguda, Odisha",
  },
] as const

export const certifications = [
  {
    name: "AWS Certified Machine Learning Engineer – Associate (MLA-C01)",
    issuer: "Amazon Web Services",
    period: "June 2026 – June 2029",
    validationId: "eba353c9c22947b3a26ddcb1be5825fd",
  },
  {
    name: "AWS Certified Cloud Practitioner (CLF-C02)",
    issuer: "Amazon Web Services",
    period: "February 2026 – February 2029",
    validationId: "9588da7657f24e7bad00c053e6745bc8",
  },
] as const

/** Official AWS checker. Credential deep links are not in the resume. */
export const awsVerificationPortal = "https://aws.amazon.com/verification"

export const leadership = {
  role: "Technical Coordinator",
  org: "Devup Club, KIET Group of Institutions",
  points: [
    "Led development-focused initiatives.",
    "Helped strengthen technical skills and collaboration.",
    "Organized and invigilated a coding contest with 42 participants.",
  ],
}

/** Verifiable details only. No hobbies were listed on the resume. */
export const facts = [
  "Based in Ghaziabad, Uttar Pradesh",
  "B.Tech CSE (AI) at KIET Group of Institutions",
  "CGPA 8.09/10, expected graduation 2028",
  "AWS Certified Machine Learning Engineer – Associate",
  "AWS Certified Cloud Practitioner",
  "Technical Coordinator at Devup Club",
  "Scored 92% in CBSE PCM at Aparnaa World School",
  "Freelance backend work on NovaPrompt",
]
