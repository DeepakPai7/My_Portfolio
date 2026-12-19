/**
 * Centralized Portfolio Configuration
 * -----------------------------------------------------------------------------
 * Edit this file to update your personal information, links, skills, projects,
 * experience, and achievements without modifying component files.
 *
 * NOTE: Entries marked with `isPlaceholder: true` or placeholder URLs (`""`)
 * are intentionally left blank so you can fill in your real details later.
 */

export const siteConfig = {
  name: "Deepak Pai",
  monogram: "DP",
  role: "Computer Science Engineering Student | Aspiring Full-Stack Developer",
  shortRole: "CSE Student & Aspiring Developer",
  tagline: "Building practical web applications and growing one commit at a time.",
  college: "Sahyadri College of Engineering and Management",
  collegeLocation: "Mangaluru",
  degree: "B.E. Computer Science and Engineering",
  department: "Computer Science and Engineering",
  graduationYear: "2029",
  location: "Mangaluru, Karnataka, India",
  shortLocation: "Mangaluru, India",
  availability: {
    status: "Open to learning & collaborations",
    active: true,
  },
  /**
   * Profile Photo (Hero Section)
   * ---------------------------------------------------------------------------
   * REPLACE PLACEHOLDER IMAGE:
   * 1. Drop your actual portrait photo into `public/images/` (e.g. `profile.jpg`).
   * 2. Update `src` below to match your filename (e.g. `"/images/profile.jpg"`).
   * 3. Set `isPlaceholder` to `false`.
   */
  profileImage: {
    src: "/images/deepak.jpeg",
    alt: "Deepak Pai — Computer Science Engineering student and aspiring full-stack developer (temporary placeholder portrait)",
    isPlaceholder: false,
  },
  seo: {
    title: "Deepak Pai — Computer Science Engineering Student & Aspiring Full-Stack Developer",
    description:
      "Portfolio of Deepak Pai, a Computer Science Engineering student at Sahyadri College of Engineering and Management, Mangaluru (Class of 2029), building modern web applications with Next.js, React, and JavaScript.",
    keywords: [
      "Deepak Pai",
      "Computer Science Engineering",
      "Sahyadri College of Engineering and Management",
      "Mangaluru",
      "Full-Stack Developer",
      "Next.js",
      "React",
      "JavaScript",
      "Portfolio",
    ],
    siteUrl: "https://your-portfolio-domain.vercel.app", // Replace after deploying
  },
  social: {
    github: "https://github.com/DeepakPai7", // Add your GitHub profile URL, e.g. "https://github.com/yourusername"
    githubHandle: "", // Placeholder display text
    linkedin: "https://www.linkedin.com/in/deepak-pai-652059389/", // Add your LinkedIn profile URL, e.g. "https://linkedin.com/in/yourusername"
    linkedinHandle: "", // Placeholder display text
    email: "deepakpai1528@gmail.com", // Replace with your real email address
    emailIsPlaceholder: false,
  },
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const heroContent = {
  greeting: "Hey, I'm Deepak.",
  headline: "Building Ideas Into Digital Experiences.",
  description:
    "I'm a Computer Science and Engineering student passionate about software development, problem-solving, and crafting clean, meaningful web experiences.",
  primaryCta: {
    label: "Explore My Work",
    href: "#projects",
  },
  secondaryCta: {
    label: "Get In Touch",
    href: "#contact",
  },
};

export const aboutContent = {
  heading: "A Little About Me",
  paragraphs: [
    "I'm a Computer Science and Engineering student at Sahyadri College of Engineering and Management, Mangaluru, graduating in 2029. I enjoy turning rough ideas into working software and understanding how things fit together under the hood.",
    "Most of my time right now goes into strengthening my fundamentals—Data Structures and Algorithms, C++, Python, and modern web development with JavaScript, React, and Next.js. I like learning by building small, focused projects rather than only reading tutorials.",
    "My goal is to grow into a thoughtful, reliable full-stack software developer who writes clean code, cares about user experience, and contributes to impactful products and teams.",
  ],
  education: {
    institution: "Sahyadri College of Engineering and Management",
    location: "Mangaluru, Karnataka",
    degree: "B.E. Computer Science and Engineering",
    expectedGraduation: "2029",
  },
  interests: [
    {
      label: "Web Development",
      description: "Crafting clean, responsive interfaces and full-stack flows.",
      icon: "globe",
    },
    {
      label: "Software Development",
      description: "Designing practical, maintainable solutions to real problems.",
      icon: "layers",
    },
    {
      label: "Data Structures & Algorithms",
      description: "Sharpening logical thinking through consistent problem solving.",
      icon: "binary",
    },
    {
      label: "Building New Ideas",
      description: "Experimenting with APIs, tools, and modern developer workflows.",
      icon: "sparkles",
    },
  ],
};

export const skillCategories = [
  {
    id: "languages",
    index: "01",
    title: "Programming Languages",
    note: "Core languages I study and use for problem-solving and web logic.",
    items: [
      { name: "C++", stage: "Learning & DSA" },
      { name: "Python", stage: "Learning & Scripting" },
      { name: "JavaScript", stage: "Building with" },
    ],
  },
  {
    id: "frontend",
    index: "02",
    title: "Frontend Development",
    note: "Technologies I use to design and build responsive web applications.",
    items: [
      { name: "HTML", stage: "Building with" },
      { name: "CSS", stage: "Building with" },
      { name: "React", stage: "Learning & Building" },
      { name: "Next.js", stage: "Learning & Building" },
    ],
  },
  {
    id: "tools",
    index: "03",
    title: "Tools and Technologies",
    note: "Everyday tools that support my development workflow and version control.",
    items: [
      { name: "Git", stage: "Using daily" },
      { name: "GitHub", stage: "Using daily" },
      { name: "VS Code", stage: "Primary editor" },
    ],
  },
];

/**
 * Projects
 * -----------------------------------------------------------------------------
 * Add new objects to this array to automatically display them in the Projects
 * section. Set `githubUrl` and `liveUrl` once your links are live.
 */
export const projects = [
  {
    id: "founderfocus",
    index: "01",
    title: "FounderFocus",
    category: "Productivity",
    summary:
      "A productivity and goal-management application designed to help aspiring founders organize tasks, prioritize important activities, and track progress.",
    highlights: [
      "Structured task organization and priority framing",
      "Goal-tracking workflow designed for clarity and momentum",
      "Clean, distraction-free interface built with modular React components",
    ],
    techStack: ["Next.js", "React", "JavaScript", "CSS"],
    githubUrl: "", // Placeholder — add your GitHub repository URL here
    liveUrl: "", // Placeholder — add your live demo URL here
    previewType: "founderfocus",
  },
  {
    id: "ai-chatbot",
    index: "02",
    title: "AI Chatbot",
    category: "AI Application",
    summary:
      "An AI-powered conversational application that allows users to interact with an AI model through a clean chat interface.",
    highlights: [
      "Responsive, readable conversational UI with clear message hierarchy",
      "API integration supporting Gemini API / Groq model workflows",
      "Built for fast iteration and smooth prompt-to-response interaction",
    ],
    techStack: ["Next.js", "React", "JavaScript", "Gemini API / Groq"],
    githubUrl: "", // Placeholder — add your GitHub repository URL here
    liveUrl: "", // Placeholder — add your live demo URL here
    previewType: "chatbot",
  },
  {
    id: "weather-app",
    index: "03",
    title: "Weather Application",
    category: "Web Application",
    summary:
      "A modern weather application that allows users to search for cities and view real-time weather information.",
    highlights: [
      "City search workflow with clean weather summary layout",
      "Real-time API data presentation focused on readability",
      "Adaptive responsive layout across desktop and mobile viewports",
    ],
    techStack: ["Next.js", "React", "JavaScript", "Weather API"],
    githubUrl: "", // Placeholder — add your GitHub repository URL here
    liveUrl: "", // Placeholder — add your live demo URL here
    previewType: "weather",
  },
];

/**
 * Experience Timeline
 * -----------------------------------------------------------------------------
 * Add internships, hackathons, club roles, or technical volunteering here.
 */
export const experiences = [
  {
    id: "placement-drive-volunteer",
    period: "College Activity",
    type: "Technical Volunteering",
    role: "College Placement Drive Volunteer",
    organization: "Sahyadri College of Engineering and Management",
    location: "Mangaluru, Karnataka",
    description:
      "Assisted with volunteering activities during the college placement drive.",
    isPlaceholder: false,
  },
  {
    id: "future-experience",
    period: "Next Chapter",
    type: "Open Slot",
    role: "Internships, Hackathons & Campus Initiatives",
    organization: "Placeholder — Add future roles in src/data/portfolio.js",
    location: "Mangaluru / Remote",
    description:
      "Reserved space for upcoming software development internships, hackathon participation, technical club work, and collaborative projects.",
    isPlaceholder: true,
  },
];

/**
 * Achievements & Certifications
 * -----------------------------------------------------------------------------
 * All entries below are clearly marked editable placeholders. Replace them as
 * you earn certificates, compete in hackathons, or receive recognition.
 */
export const achievements = [
  {
    id: "cert-programming",
    category: "Programming Certificate",
    title: "Programming Certification Slot",
    issuer: "Platform / Organization Name",
    date: "Add Year",
    description:
      "Placeholder for a C++, Python, JavaScript, or Data Structures & Algorithms certificate.",
    isPlaceholder: true,
  },
  {
    id: "cert-technical",
    category: "Technical Certification",
    title: "Web Development Certification Slot",
    issuer: "Platform / Organization Name",
    date: "Add Year",
    description:
      "Placeholder for a frontend, React, Next.js, or full-stack development certification.",
    isPlaceholder: true,
  },
  {
    id: "hackathon-entry",
    category: "Hackathon Participation",
    title: "Hackathon Event Slot",
    issuer: "Organizer / Event Name",
    date: "Add Year",
    description:
      "Placeholder for hackathon participation details, team project summary, and tech stack used.",
    isPlaceholder: true,
  },
  {
    id: "college-achievement",
    category: "College Achievement",
    title: "Academic or Campus Recognition Slot",
    issuer: "Sahyadri College of Engineering and Management",
    date: "Add Year",
    description:
      "Placeholder for academic milestones, coding contest results, or campus recognitions.",
    isPlaceholder: true,
  },
];
