// ─────────────────────────────────────────────────────────────
// Every piece of real content lives in this file.
// Edit here and it updates everywhere across the site.
// ─────────────────────────────────────────────────────────────

export const personal = {
  name: "Atul Kumar",
  roles: ["AI Developer", "Python Developer", "Software Engineer"],
  location: "Dehradun, Uttarakhand, India",
  email: "atulofficial02@gmail.com",
  // TODO: replace with your real number before deploying
  phone: "+91 XXXXX XXXXX",
  bio: "I'm a Computer Science graduate from Graphic Era Hill University, building practical tools at the intersection of software engineering and applied AI. My work so far has been about closing the gap between a capable model and a product someone can actually use — an LLM that screens resumes, an API that turns a syllabus PDF into an exam paper, an NLP pipeline that summarizes long text in seconds. I care about clean code, clear problem statements, and shipping things that hold up outside a notebook.",
  availability: "Open to full-time roles & internships",
};

export const socials = [
  { label: "GitHub", href: "https://github.com/atulkumar2025", icon: "github" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/atul-kumar07/", icon: "linkedin" },
  { label: "LeetCode", href: "https://leetcode.com/u/atulofficial02/", icon: "leetcode" },
  { label: "Email", href: "mailto:atulofficial02@gmail.com", icon: "mail" },
];

export type SkillGroup = {
  label: string;
  skills: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    label: "Languages",
    skills: ["Python", "C++", "C"],
  },
  {
    label: "Technologies",
    skills: ["HTML", "CSS", "Flask", "RESTful APIs", "SQL", "MySQL"],
  },
  {
    label: "AI / ML",
    skills: [
      "Machine Learning",
      "Large Language Models",
      "Generative AI",
      "NLP",
      "Streamlit",
      "NumPy",
      "Pandas",
      "Scikit-learn",
    ],
  },
  {
    label: "Tools & Platforms",
    skills: ["Git", "GitHub", "VS Code", "Jupyter Notebook", "Google Cloud Platform", "Google Colab", "MS Office"],
  },
  {
    label: "Soft Skills",
    skills: ["Problem Solving", "Communication", "Teamwork"],
  },
];

export const education = [
  {
    school: "Graphic Era Hill University, Dehradun, India",
    course: "Bachelor of Technology — Computer Science & Engineering",
    duration: "Oct 2021 – Jul 2025",
    detail:
      "Coursework: Data Structures & Algorithms, Object-Oriented Programming, Operating Systems, Database Management Systems, Computer Networking, Software Engineering",
  },
  {
    school: "Central Board of Secondary Education (CBSE)",
    course: "Intermediate (Class 12th)",
    duration: "Completed Jul 2021",
    detail: "",
  },
];

export type Certification = {
  title: string;
  issuer: string;
  // TODO: paste each credential's verification/certificate URL here to make the card clickable
  href?: string;
};

export const certifications: Certification[] = [
  {
    title: "Software Engineering Job Simulation",
    issuer: "JPMorgan Chase & Co. (via Forage)",
  },
  {
    title: "Develop GenAI Apps with Gemini and Streamlit",
    issuer: "Google Cloud Skills Boost",
  },
  {
    title: "Generative AI Fundamentals",
    issuer: "Google Cloud Skills Boost",
  },
  {
    title: "Prompt Design in Vertex AI",
    issuer: "Google Cloud Skills Boost",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
  },
  {
    title: "SQL (Advanced)",
    issuer: "HackerRank",
  },
  {
    title: "Crash Course on Python",
    issuer: "Google",
  },
];

export type Project = {
  title: string;
  date: string;
  type: string;
  description: string;
  tech: string[];
  // TODO: replace with the real repo / live links for each project
  href: string;
};

export const projects: Project[] = [
  {
    title: "SmartATS",
    date: "2024",
    type: "AI Application",
    description:
      "An AI-powered resume screening app that checks resumes against job descriptions, scores the match, and generates actionable feedback — built to cut down manual review time for recruiters.",
    tech: ["Python", "Streamlit", "LLMs"],
    href: "https://github.com/atulkumar2025",
  },
  {
    title: "AI-Driven Question Paper Generator",
    date: "2024",
    type: "AI Application",
    description:
      "Converts an uploaded syllabus PDF into a formatted academic assessment. Uses the Groq API to generate questions to a chosen difficulty and type, then exports the finished paper as a print-ready Word document.",
    tech: ["Python", "Streamlit", "Groq API"],
    href: "https://github.com/atulkumar2025",
  },
  {
    title: "Quick-Text",
    date: "2024",
    type: "Full-Stack Web App",
    description:
      "A text summarization web app and REST API with a dual-model NLP pipeline — extractive summarization via LexRank (Sumy) and abstractive summarization via the BART transformer. Deployed live on Render.",
    tech: ["Python", "Flask", "Streamlit", "NLP"],
    href: "https://github.com/atulkumar2025",
  },
];

export type ExperienceEntry = {
  role: string;
  company: string;
  duration: string;
  location: string;
  points: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Google Cloud Generative AI Virtual Internship",
    company: "SmartInternz",
    duration: "Sep 2024 – Oct 2024",
    location: "Remote",
    points: [
      "Completed a virtual internship focused on Google Cloud Platform (GCP) and Generative AI fundamentals.",
      "Worked with GCP services including Compute Engine, Cloud Storage, and Vertex AI through guided hands-on labs.",
      "Explored cloud-based AI workflows and the practical application of Generative AI using Google Cloud tools.",
    ],
  },
];

export type Service = {
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    title: "Custom AI Applications",
    description: "End-to-end AI tools built around a real workflow — from model selection to a usable interface.",
  },
  {
    title: "AI Chatbots",
    description: "Conversational assistants that understand context and connect to the systems you already use.",
  },
  {
    title: "Virtual Assistants",
    description: "Task-focused assistants that automate the repetitive parts of a job, reliably and quietly.",
  },
  {
    title: "Web Application Development",
    description: "Full-stack apps with Flask and Python, from API design to a clean, functioning front end.",
  },
];

export const nav = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Certifications", href: "#certifications" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];
