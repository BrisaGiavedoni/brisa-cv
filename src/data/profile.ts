export interface ExperienceItem {
  step: string;
  role: string;
  company: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export interface ProjectItem {
  name: string;
  category: string;
  status: string;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  accent: 'amber' | 'cyan';
}

export interface EducationItem {
  period: string;
  title: string;
  institution: string;
  focus: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export interface StackCategory {
  label: string;
  items: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const profile = {
  fullName: 'Brisa Naiara Giavedoni',
  shortName: 'Brisa Giavedoni',
  brandHandle: 'BRISA.DEV',
  role: 'Desarrolladora Full Stack Junior',
  subtitle: 'React.js · Node.js · Express · APIs REST',
  location: 'Rosario, Santa Fe, Argentina',
  availability: 'DISPONIBLE PARA MI PRIMERA OPORTUNIDAD IT · REMOTO / HÍBRIDO',
  githubUsername: 'BrisaGiavedoni',
  // Cambia esta URL por '/avatar.jpg' si luego agregas una foto local en /public/avatar.jpg
  avatarUrl: 'https://avatars.githubusercontent.com/u/211418039?v=4',
  email: 'giavedonibrisa@gmail.com',
  phoneDisplay: '+54 9 341 313-0778',
  whatsappUrl:
    'https://wa.me/5493413130778?text=Hola%20Brisa%2C%20vi%20tu%20CV%20din%C3%A1mico%20y%20me%20gustar%C3%ADa%20conversar%20contigo.',
  linkedinUrl: 'https://www.linkedin.com/in/brisa-giavedoni',
  githubUrl: 'https://github.com/BrisaGiavedoni',

  hero: {
    headlineStart: 'Construyo interfaces ',
    headlineAmber: 'claras',
    headlineMid: ' y APIs listas para ',
    headlineCyan: 'escalar.',
    description:
      'Soy Brisa, desarrolladora Full Stack Junior con base sólida en el ecosistema JavaScript (React.js, Node.js y Express). Combino lógica de código con ojo de diseño para crear experiencias responsivas, limpias y centradas en el usuario.',
    trustStrip: 'React.js · Node.js · Express · GitHub activo a diario · Rosario, AR',
    kpis: [
      { value: '17+', label: 'Repos en GitHub' },
      { value: '2', label: 'Formaciones Tech' },
      { value: '100%', label: 'Foco UX + Código' },
    ],
  },

  about: {
    paragraphs: [
      'Me formé de manera intensiva en Desarrollo Web Full Stack (Cuatro Vientos) y Desarrollo Frontend (ADA ITW), construyendo proyectos reales con React, JavaScript moderno, Node.js, Express y consumo de APIs REST.',
      'Además de programar, traigo experiencia concreta en diseño gráfico digital, gestión de CRM en back office y trato directo con clientes. Eso me ayuda a entender rápido el negocio, cuidar el detalle visual y trabajar con orden y autonomía.',
      'Hoy busco mi primera oportunidad laboral en desarrollo para aportar energía, código limpio y aprender todos los días dentro de un equipo colaborativo.',
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'A1 · En progreso' },
    ],
  },

  experience: [
    {
      step: '01',
      role: 'Diseñadora Gráfica Digital',
      company: 'Imprenta Digital Encanto',
      period: 'Feb 2026 – Abr 2026',
      summary:
        'Diseño de piezas digitales personalizadas y atención directa a clientes con foco en calidad técnica.',
      highlights: [
        'Gestioné y diseñé pedidos digitales personalizados asegurando la correcta preparación técnica de archivos para impresión.',
        'Utilicé Adobe Illustrator y Canva de forma profesional para producir piezas gráficas con entregas en tiempo y forma.',
      ],
      tags: ['Adobe Illustrator', 'Canva', 'Atención al cliente', 'Detalle visual'],
    },
    {
      step: '02',
      role: 'Emprendimiento Independiente',
      company: 'Trabajo autónomo',
      period: '2022 – 2023',
      summary:
        'Gestión integral de negocio propio, combinando organización operativa, finanzas y vínculo con clientes.',
      highlights: [
        'Administré de forma autónoma la agenda comercial, el control de finanzas y la atención personalizada de clientes.',
        'Desarrollé hábitos sólidos de planificación, resolución de problemas y cumplimiento de plazos.',
      ],
      tags: ['Autonomía', 'Gestión', 'Resolución de problemas', 'Planificación'],
    },
    {
      step: '03',
      role: 'Auxiliar de Back Office',
      company: 'Previ S.R.L.',
      period: '2020 – 2021',
      summary:
        'Operación administrativa, integridad de bases de datos en CRM y elaboración de reportes periódicos.',
      highlights: [
        'Administré y actualicé datos en sistema CRM garantizando la integridad y trazabilidad de la información.',
        'Elaboré reportes periódicos en Microsoft Excel y brindé soporte administrativo continuo al equipo.',
      ],
      tags: ['CRM', 'Microsoft Excel', 'Integridad de datos', 'Soporte'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      name: 'Le Max Centro de Pilates',
      category: 'WEB APP · PRODUCCIÓN',
      status: 'Online en Vercel',
      description:
        'Sitio web premium y responsive con enfoque mobile-first, animaciones fluidas con Framer Motion, modo oscuro dinámico, integración de Instagram y SEO local.',
      stack: ['React', 'Framer Motion', 'Dark Mode', 'SEO Local'],
      repoUrl: 'https://github.com/BrisaGiavedoni/Lemax_pilates',
      liveUrl: 'https://lemax-pilates.vercel.app',
      accent: 'amber',
    },
    {
      name: 'ADAPets',
      category: 'REACT · INTERFAZ',
      status: 'Proyecto Destacado',
      description:
        'Aplicación web de adopción de mascotas enfocada en navegación clara, componentes reutilizables en React y diseño CSS 100% responsivo.',
      stack: ['React.js', 'JavaScript', 'CSS Responsivo', 'UX'],
      repoUrl: 'https://github.com/BrisaGiavedoni/ADAPets',
      accent: 'cyan',
    },
    {
      name: "Chulita's Page",
      category: 'FRONTEND · PRODUCCIÓN',
      status: 'Online en Vercel',
      description:
        'Landing interactiva orientada a marca y experiencia de usuario, combinando estética visual cuidada con diseño adaptable a dispositivos móviles.',
      stack: ['JavaScript', 'HTML5', 'CSS3', 'Responsive'],
      repoUrl: 'https://github.com/BrisaGiavedoni/Chulita-s-Page',
      liveUrl: 'https://chulita-s-page.vercel.app',
      accent: 'amber',
    },
    {
      name: 'TFI Backend & APIs REST',
      category: 'NODE.JS · EXPRESS',
      status: 'Full Stack Lab',
      description:
        'Trabajo Final Integrador de servidor con Node.js y Express complementado con módulos de consumo de APIs REST, manejo de estado y validaciones.',
      stack: ['Node.js', 'Express', 'REST APIs', 'JavaScript'],
      repoUrl: 'https://github.com/BrisaGiavedoni/TFI-Back',
      accent: 'cyan',
    },
  ] satisfies ProjectItem[],

  stackMatrix: [
    {
      label: 'FRONTEND',
      items: ['React.js', 'JavaScript ES6+', 'HTML5 & CSS3', 'Tailwind CSS', 'Astro', 'Responsive UI'],
    },
    {
      label: 'BACKEND & APIS',
      items: ['Node.js', 'Express', 'APIs REST', 'JSON / Fetch', 'Arquitectura MVC'],
    },
    {
      label: 'FLUJO & DEPLOY',
      items: ['Git', 'GitHub', 'GitHub Actions', 'VS Code', 'Vercel', 'Cloudflare Pages'],
    },
    {
      label: 'ERP & IA',
      items: ['Odoo 18', 'IA Generativa', 'Automatización', 'Prompt Engineering'],
    },
    {
      label: 'DISEÑO & PRODUCTO',
      items: ['Adobe Illustrator', 'Canva', 'UI / UX', 'Marketing Digital'],
    },
    {
      label: 'GESTIÓN & SOFT SKILLS',
      items: ['CRM & Excel', 'Pensamiento lógico', 'Trabajo en equipo', 'Aprendizaje autónomo'],
    },
  ] satisfies StackCategory[],

  education: [
    {
      period: '2025 – 2026',
      title: 'Desarrollo Frontend',
      institution: 'ADA ITW',
      focus: 'React.js, consumo de APIs REST, maquetado avanzado, accesibilidad y buenas prácticas.',
    },
    {
      period: '2024 – 2025',
      title: 'Desarrollo Web Full Stack',
      institution: 'Cuatro Vientos',
      focus: 'Fundamentos web, JavaScript, Node.js, Express, lógica de servidor y proyectos integradores.',
    },
    {
      period: 'Egresada 2017',
      title: 'Educación Secundaria',
      institution: 'E.E.S.O. Nro 243',
      focus: 'Formación base completa en Rosario, Santa Fe.',
    },
  ] satisfies EducationItem[],

  certifications: [
    { title: 'Bootcamp Odoo 18', issuer: 'UBIAR', year: '2025' },
    { title: 'Generación IA', issuer: 'Eidos Global', year: '2025' },
    { title: 'Marketing Digital', issuer: 'Centro Cultural La Trinchera', year: '2025' },
    { title: 'Programa de Empleabilidad', issuer: 'Fundación EMPUJAR', year: '2024' },
  ] satisfies CertificationItem[],

  softSkills: [
    'Resolución de problemas y pensamiento lógico',
    'Trabajo en equipo y comunicación eficaz',
    'Adaptabilidad y aprendizaje autónomo',
    'Proactividad y atención al detalle',
    'Organización y gestión del tiempo',
  ],

  faq: [
    {
      question: '¿Qué tipo de oportunidad estás buscando hoy?',
      answer:
        'Busco mi primera oportunidad laboral como Desarrolladora Frontend o Full Stack Junior (React.js / Node.js), en modalidad remota o híbrida desde Rosario, donde pueda aportar desde el día uno y crecer con mentoría y buenas prácticas.',
    },
    {
      question: '¿Cómo funciona este CV dinámico y sus updates diarios?',
      answer:
        'Está construido en Astro + Tailwind y conectado a un flujo híbrido en GitHub: puedo registrar avances diarios desde terminal en segundos (npm run update) y además un GitHub Action sincroniza automáticamente mis repositorios, lenguajes y actividad reciente para mantener el portfolio siempre vivo.',
    },
    {
      question: '¿Qué valor suma tu experiencia previa en diseño y back office?',
      answer:
        'Haber trabajado en diseño gráfico digital (Illustrator/Canva) me da criterio visual para cuidar espaciados, jerarquías y UI responsiva. Y mi paso por back office y CRM me entrenó en prolijidad con datos, documentación y comunicación clara con clientes.',
    },
    {
      question: '¿Tienes disponibilidad para entrevistas técnicas o desafíos prácticos?',
      answer:
        'Sí, disponibilidad inmediata. Puedes escribirme directo por WhatsApp, LinkedIn o email y coordinamos una charla o challenge técnico en menos de 24 horas.',
    },
  ] satisfies FaqItem[],

  assistantKnowledge: [
    {
      keywords: ['react', 'frontend', 'front', 'ui', 'css', 'tailwind', 'astro'],
      title: 'Perfil Frontend',
      response:
        'Brisa se especializa en interfaces responsivas con React.js, JavaScript ES6+, HTML5, CSS3 y consumo de APIs REST, combinando formación en ADA ITW con criterio visual de diseño gráfico.',
    },
    {
      keywords: ['node', 'express', 'backend', 'back', 'api', 'rest', 'full'],
      title: 'Perfil Full Stack & Backend',
      response:
        'Formada en Desarrollo Web Full Stack (Cuatro Vientos), trabaja con Node.js, Express y diseño/consumo de APIs REST. Puedes ver su Trabajo Final Integrador en el repo TFI-Back.',
    },
    {
      keywords: ['proyecto', 'proyectos', 'portfolio', 'lemax', 'adapets', 'github'],
      title: 'Proyectos Destacados',
      response:
        'Entre sus 17+ repositorios destacan Le Max Centro de Pilates (en vivo en Vercel), ADAPets (React responsive), Chulita’s Page (en vivo en Vercel) y TFI-Back (Node.js/Express).',
    },
    {
      keywords: ['odoo', 'ia', 'ai', 'certificacion', 'curso', 'cursos'],
      title: 'Certificaciones y Plus Técnico',
      response:
        'Completó Bootcamp Odoo 18 (UBIAR 2025), Generación IA (Eidos Global 2025), Marketing Digital (2025) y Programa de Empleabilidad (Fundación EMPUJAR 2024).',
    },
    {
      keywords: ['disponibilidad', 'contacto', 'ubicacion', 'rosario', 'remoto', 'trabajo', 'entrevista', 'ingles'],
      title: 'Disponibilidad y Contacto',
      response:
        'Reside en Rosario, Santa Fe (Argentina), disponible para modalidad remota o híbrida. Español nativo e Inglés A1 en progreso. Contacto directo: giavedonibrisa@gmail.com o WhatsApp +54 9 341 313-0778.',
    },
  ],
};
