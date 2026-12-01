export const personal = {
  name: "Ayush Prasad",
  logo: "ayush",
  role: "Software Engineer & AI / Full-Stack Developer",
  location: "Ghaziabad, Uttar Pradesh, India",
  email: "ayushprasad2110@gmail.com",
  phone: "+91-8763029889",
  phoneHref: "tel:+918763029889",
  github: "https://github.com/ayushprasad07",
  linkedin: "https://www.linkedin.com/in/ayush-prasad-101859326/",
  resumePath: "/resume.pdf",
  resumeFilename: "Ayush_Prasad_Resume.pdf",
  availability: "Open to software engineering and ML internships",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  description:
    "Portfolio of Ayush Prasad, Computer Science undergraduate specializing in AI, full-stack development, intelligent applications and scalable software systems.",
} as const

export const quote = {
  text: "With great power comes great responsibility.",
  attribution: "Uncle Ben",
} as const

export const socialLinks = [
  { label: "GitHub", href: personal.github },
  { label: "LinkedIn", href: personal.linkedin },
  { label: "Email", href: `mailto:${personal.email}` },
] as const
