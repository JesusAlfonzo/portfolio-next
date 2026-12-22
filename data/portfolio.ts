import {
  AspirationPillar,
  CertificationItem,
  CurrentFocusItem,
  PersonalInfo,
  ProjectItem,
  StackGroup,
} from "@/types/portfolio";

export const PERSONAL_INFO: PersonalInfo = {
  name: "Jesús Alfonzo",
  role: "Full-Stack Developer",
  studies: "TSU Informática",
  locationShort: "CARACAS, VE · UTC-4",
  email: "jesusalfonzo.code@gmail.com",
  profilePhotos: {
    primary: "/snx04.webp",
  },
  shortBio:
    "Diseño arquitecturas full-stack, APIs robustas e infraestructura Linux/Docker para sistemas administrativos y empresariales escalables.",
  social: {
    instagram: "https://www.instagram.com/jesus_alfxnzor/",
    github: "https://github.com/jesusalfonzo",
    linkedin: "https://www.linkedin.com/in/jesus-alfonzo-523900294",
    email: "mailto:jesusalfonzo.code@gmail.com",
  },
};

export const CURRENT_FOCUS_SUMMARY =
  "Construyendo un ERP institucional a medida para el Instituto de Inmunología (UCV): inventario de reactivos, compras y despliegue sobre servidor Linux local.";

export const CURRENT_FOCUS_METRICS: CurrentFocusItem[] = [
  { label: "SISTEMA", value: "ERP · IDI UCV" },
  { label: "ENTORNO", value: "LINUX · DOCKER" },
  { label: "ESTADO", value: "DISPONIBLE" },
];

export const STACK_GROUPS: StackGroup[] = [
  {
    category: "CORE",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Node.js",
      "Python",
      "PHP",
      "Laravel",
      "Go",
    ],
  },
  {
    category: "INFRA",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Docker",
      "Linux",
      "Nginx",
      "Omada SDN",
      "Git / CI",
    ],
  },
];

export const ASPIRATIONS_SUMMARY =
  "Evolucionar hacia arquitectura de software y sistemas distribuidos de alto impacto, combinando ingeniería full-stack con dominio real de infraestructura, bases de datos y automatización.";

export const ASPIRATION_PILLARS: AspirationPillar[] = [
  {
    index: "01",
    title: "ARQUITECTURA",
    description:
      "Diseñar sistemas modulares, mantenibles y tolerantes a fallos orientados a escala empresarial.",
  },
  {
    index: "02",
    title: "INFRAESTRUCTURA",
    description:
      "Profundizar en DevOps, observabilidad, despliegue reproducible y seguridad de redes.",
  },
  {
    index: "03",
    title: "LIDERAZGO",
    description:
      "Liderar decisiones técnicas y colaborar con equipos exigentes en productos con impacto medible.",
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 1,
    title: "TSU en Informática",
    issuer: "Formación Superior",
    year: "2026",
  },
  {
    id: 2,
    title: "Cableado Estructurado & Redes",
    issuer: "Certificación Oficial · 5 Años",
    year: "2025",
  },
  {
    id: 3,
    title: "TP-Link Omada SDN",
    issuer: "Infraestructura & VLANs",
    year: "2026",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 1,
    title: "IDI Landing Page",
    description:
      "Plataforma web oficial del Instituto de Inmunología (UCV) para divulgación científica y servicios.",
    link: "https://idiucv.vercel.app/",
    stackLabel: "ASTRO / TS",
    year: "2025",
  },
  {
    id: 2,
    title: "Vixion",
    description:
      "Pizarra infinita multimedia local-first (PWA) para referencias visuales, diagramas y lienzos.",
    link: "https://vixion-blue.vercel.app",
    stackLabel: "REACT / PWA",
    year: "2026",
  },
  {
    id: 3,
    title: "QR Generator",
    description:
      "Generador interactivo en Python y FastAPI para códigos QR personalizables de alta resolución.",
    link: "https://qr-studi0.vercel.app",
    stackLabel: "PYTHON / FASTAPI",
    year: "2025",
  },
  {
    id: 4,
    title: "Niubox",
    description:
      "Gestión ágil de tareas, sprints y administración de proyectos para equipos multidisciplinarios.",
    link: "https://github.com/jesusalfonzo/niubox",
    stackLabel: "NEXT.JS / POSTGRES",
    year: "2026",
  },
  {
    id: 5,
    title: "Chatbot IA",
    description:
      "Asistente conversacional para atención de usuarios y automatización de consultas con APIs de IA.",
    link: "https://github.com/jesusalfonzo",
    stackLabel: "NODE.JS / AI",
    year: "2026",
  },
];
