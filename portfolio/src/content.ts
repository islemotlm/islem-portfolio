import type {
  MgnEducation,
  MgnFact,
  MgnLanguage,
  MgnLink,
  MgnProject,
  MgnTool,
} from "./components/marginalia-portfolio-template"

export type Language = "en" | "fr"

type PortfolioContent = {
  name: string
  role: string
  year: string
  location: string
  title: string
  docLabel: string
  greeting: string
  bio: string
  educationIntro: string
  education: MgnEducation[]
  cvNote: string
  languages: MgnLanguage[]
  tools: MgnTool[]
  toolNote: string
  skillsIntro: string
  skills: string[]
  books: { title: string; color: string }[]
  booksNote: string
  projectsNote: string
  projects: MgnProject[]
  facts: MgnFact[]
  factsNote: string
  thanks: string
  phone: string
  email: string
  links: MgnLink[]
  letter: string
  traits: string[]
}

const tools: MgnTool[] = [
  { name: "Architecture", mark: "Ax", bg: "#242426", fg: "#ecebe7", note: "modular, maintainable systems" },
  { name: "React", mark: "R", bg: "#20262b", fg: "#61dafb", note: "typed interfaces and reusable components" },
  { name: "Python", mark: "Py", bg: "#2b2d42", fg: "#ffd43b", note: "Django and reliable backend services" },
  { name: "Java", mark: "J", bg: "#35231e", fg: "#f89820", note: "structured application development" },
  { name: "Git", mark: "Git", bg: "#2b2b2e", fg: "#f14e32", note: "versioned, collaborative delivery" },
]

const projectsBase: MgnProject[] = [
  {
    name: "Event Platform",
    tagline: "Academic and professional events, simplified.",
    kind: "Web platform · React / Django",
    year: "2026",
    summary:
      "A web-based platform designed to simplify the creation, management, and organization of academic and professional events. [It brings operational workflows together] in one structured experience.",
    challenge: "Connect event administration, participant access and validation.",
    stats: [
      { value: 6, suffix: "", label: "core management workflows" },
      { value: 3, suffix: "", label: "implemented technologies" },
    ],
    images: [
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678",
      "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
    ],
    screens: ["cover", "feed", "detail"],
    accent: "#5d6378",
    tag: "implemented",
  },
  {
    name: "Digital Identity",
    tagline: "A simpler passport and identity journey.",
    kind: "Mobile concept · Flutter",
    year: "2026",
    summary:
      "An innovative Flutter-based mobile application concept for simplifying national identity card and passport requests and renewals through a digital experience. It explores biometric technologies such as fingerprint recognition and facial recognition (Face ID).",
    recognition: {
      label: "Official diploma obtained",
      title: "DIPLÔME D'ENTREPRISE ÉMERGENTE « STARTUP » – BREVET D'INVENTION",
    },
    challenge: "Explore an accessible administrative flow.",
    note: "Concept and prototype; biometric integrations remain conceptual.",
    stats: [
      { value: 2, suffix: "", label: "digital procedures explored" },
      { value: 1, suffix: "", label: "Flutter prototype concept" },
    ],
    images: [
      "https://images.unsplash.com/photo-1563013544-824ae1b704d3",
      "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d",
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71",
    ],
    screens: ["detail", "stats", "cover"],
    accent: "#b05d45",
    tag: "prototype",
  },
]

export const content: Record<Language, PortfolioContent> = {
  en: {
    name: "Mohamed Islem Benouis",
    role: "Software Engineer | Architecture & Full-Stack",
    year: "2026",
    location: "Tlemcen, Algeria",
    title: "Folio",
    docLabel: "Curriculum Vitae",
    greeting: "Hello.",
    bio:
      "I am a Software Engineering graduate from the University of Abou Bekr Belkaïd – Tlemcen, interested in *software architecture and system design*. I transform functional requirements into scalable, maintainable applications by combining architectural thinking with modern development technologies. [I build structured solutions that stay understandable.]",
    educationIntro: "Master 2 — Architecture et Développement Logiciel.",
    education: [
      { title: "Master 2 — Architecture et Développement Logiciel", place: "University of Abou Bekr Belkaïd – Tlemcen", period: "Graduation 2026", circled: true },
    ],
    cvNote: "the long version",
    languages: [
      { name: "Arabic", level: "native", value: 1 },
      { name: "French", level: "B2", value: 0.72 },
      { name: "English", level: "B2", value: 0.72 },
    ],
    tools,
    toolNote: "architecture, code and the tools behind both",
    skillsIntro:
      "A dual focus on software architecture and practical full-stack development, supported by clear modeling and maintainable engineering practices.",
    skills: [
      "Software Architecture", "UML", "Merise", "Domain-Driven Design", "SOLID Principles",
      "Design Patterns", "Clean Architecture", "Hexagonal Architecture", "Modular Monolith",
      "Microservices", "Event-Driven Architecture", "Refactoring", "HTML", "CSS",
      "JavaScript", "TypeScript", "React", "Python", "Django", "Java", "PHP",
      "SQL", "SQLite", "MongoDB", "Git", "GitHub", "Jira", "Trello",
    ],
    books: [
      { title: "Clean Architecture", color: "#2f3b52" },
      { title: "Domain-Driven Design", color: "#b05d45" },
      { title: "Design Patterns", color: "#d9a441" },
    ],
    booksNote: "ideas I keep close",
    projectsNote: "selected work",
    projects: [
      { ...projectsBase[0], summary: "A web-based platform designed to simplify the creation, management, and organization of academic and professional events. [It brings operational workflows together] in one structured experience. Implemented areas include event management, dynamic websites, QR ticketing, participant management, attendance validation, certificate generation and administrative validation workflows." },
      projectsBase[1],
    ],
    facts: [
      { doodle: "book", text: "Studying systems before building them" },
      { doodle: "pencil", text: "Turning requirements into clear models" },
      { doodle: "globe", text: "Interested in scalable software ecosystems" },
      { doodle: "headphones", text: "Focused work, one architecture at a time" },
    ],
    factsNote: "the things behind the code",
    thanks: "Thank you",
    phone: "0656015465",
    email: "islrmotlm@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-islem-benouis-672abb441/" },
    ],
    letter:
      "I am open to professional opportunities, software engineering roles, internships, and collaborations on innovative projects.\n\nI would be glad to contribute architectural thinking and practical development skills to a team building meaningful software.",
    traits: ["architectural", "curious", "structured", "scalable", "precise", "collaborative"],
  },
  fr: {
    name: "Mohamed Islem Benouis",
    role: "Ingénieur logiciel | Architecture & Full-Stack",
    year: "2026",
    location: "Tlemcen, Algérie",
    title: "Folio",
    docLabel: "Curriculum Vitae",
    greeting: "Bonjour.",
    bio:
      "Diplômé en génie logiciel de l’Université de Abou Bekr Belkaïd – Tlemcen, je m'intéresse à *l'architecture logicielle et à la conception des systèmes*. Je transforme les besoins fonctionnels en applications évolutives et maintenables en combinant réflexion architecturale et technologies modernes. [Je construis des solutions structurées et durables.]",
    educationIntro: "Master 2 — Architecture et Développement Logiciel.",
    education: [
      { title: "Master 2 — Architecture et Développement Logiciel", place: "Université de Abou Bekr Belkaïd – Tlemcen", period: "Diplôme 2026", circled: true },
    ],
    cvNote: "la version complète",
    languages: [
      { name: "Arabe", level: "natif", value: 1 },
      { name: "Français", level: "B2", value: 0.72 },
      { name: "Anglais", level: "B2", value: 0.72 },
    ],
    tools,
    toolNote: "l'architecture, le code et leurs outils",
    skillsIntro:
      "Une double expertise en architecture logicielle et développement full-stack, appuyée par une modélisation claire et des pratiques d’ingénierie maintenables.",
    skills: [
      "Architecture logicielle", "UML", "Merise", "DDD", "Principes SOLID",
      "Design patterns", "Clean Architecture", "Architecture hexagonale", "Monolithe modulaire",
      "Microservices", "Architecture pilotée par les événements", "Refactoring", "HTML", "CSS",
      "JavaScript", "TypeScript", "React", "Python", "Django", "Java", "PHP",
      "SQL", "SQLite", "MongoDB", "Git", "GitHub", "Jira", "Trello",
    ],
    books: [
      { title: "Clean Architecture", color: "#2f3b52" },
      { title: "Domain-Driven Design", color: "#b05d45" },
      { title: "Design Patterns", color: "#d9a441" },
    ],
    booksNote: "des idées toujours présentes",
    projectsNote: "travaux sélectionnés",
    projects: [
      { ...projectsBase[0], name: "Plateforme d’événements", tagline: "Les événements académiques et professionnels simplifiés.", kind: "Plateforme web · React / Django", summary: "Une plateforme web conçue pour simplifier la création, la gestion et l’organisation d’événements académiques et professionnels. [Elle rassemble les processus opérationnels] dans une expérience structurée. Les domaines réalisés comprennent la gestion des événements, les sites dynamiques, la billetterie QR, les participants, la validation des présences, les certificats et les validations administratives.", challenge: "Relier administration, accès des participants et validation.", tag: "réalisé" },
      {
        ...projectsBase[1],
        name: "Identité numérique",
        tagline: "Un parcours numérique pour passeport et identité.",
        kind: "Concept mobile · Flutter",
        summary:
          "Projet d’invention innovant : concept d’application mobile Flutter pour simplifier les demandes et les renouvellements de la carte nationale d’identité et du passeport dans une expérience numérique. Il explore des technologies biométriques telles que la reconnaissance d’empreintes digitales et la reconnaissance faciale (Face ID).",
        recognition: {
          label: "Diplôme officiel obtenu",
          title: "DIPLÔME D'ENTREPRISE ÉMERGENTE « STARTUP » – BREVET D'INVENTION",
        },
        challenge: "Explorer un parcours administratif accessible.",
        note: "Concept et prototype ; les fonctionnalités biométriques restent conceptuelles.",
        tag: "prototype",
      },
    ],
    facts: [
      { doodle: "book", text: "Étudier les systèmes avant de les construire" },
      { doodle: "pencil", text: "Transformer les besoins en modèles clairs" },
      { doodle: "globe", text: "Intérêt pour les écosystèmes logiciels évolutifs" },
      { doodle: "headphones", text: "Travailler avec concentration" },
    ],
    factsNote: "ce qu’il y a derrière le code",
    thanks: "Merci",
    phone: "0656015465",
    email: "islrmotlm@gmail.com",
    links: [
      { label: "GitHub", href: "https://github.com/" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/mohamed-islem-benouis-672abb441/" },
    ],
    letter:
      "Je suis ouvert aux opportunités professionnelles, aux postes d’ingénieur logiciel, aux stages et aux collaborations sur des projets innovants.\n\nJe souhaite mettre à contribution ma réflexion architecturale et mes compétences de développement au service d’une équipe créant des logiciels utiles.",
    traits: ["architectural", "curieux", "structuré", "évolutif", "précis", "collaboratif"],
  },
}
