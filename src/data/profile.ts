export interface ExperienceItem {
  id: string;
  badge: string;
  role: string;
  company: string;
  period: string;
  type: 'tech' | 'work';
  summary: string;
  highlights: string[];
  tags: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface ProjectItem {
  name: string;
  category: string;
  roleBadge: string;
  status: string;
  featured?: boolean;
  teamProject?: boolean;
  description: string;
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  note?: string;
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

export const profile = {
  fullName: 'Brisa Naiara Giavedoni',
  shortName: 'Brisa Giavedoni',
  brandHandle: 'brisa.dev',
  role: 'Desarrolladora Full Stack Junior',
  subtitle: 'React.js · Node.js · Express · PostgreSQL',
  location: 'Rosario, Santa Fe, Argentina',
  availability: 'Disponible · Remoto / Híbrido',
  githubUsername: 'BrisaGiavedoni',
  avatarUrl: 'https://avatars.githubusercontent.com/u/211418039?v=4',
  email: 'giavedonibrisa@gmail.com',
  phoneDisplay: '+54 9 341 313-0778',
  whatsappUrl:
    'https://wa.me/5493413130778?text=Hola%20Brisa%2C%20vi%20tu%20CV%20din%C3%A1mico%20y%20me%20gustar%C3%ADa%20conversar%20contigo.',
  linkedinUrl: 'https://www.linkedin.com/in/brisa-giavedoni',
  githubUrl: 'https://github.com/BrisaGiavedoni',

  hero: {
    eyebrow: '¿POR QUÉ SUMARME A TU EQUIPO?',
    headlineStart: 'Creo páginas y sistemas web que ',
    headlineAccent: 'funcionan bien',
    headlineMid: ' y son fáciles de usar para ',
    headlineEnd: 'personas reales.',
    description:
      'Me encargo tanto de lo que el usuario ve y toca como de la lógica interna que hace que todo ande seguro y sin fallas. Ya trabajé en equipos reales cumpliendo entregas, traigo experiencia en diseño y atención a clientes, y aprendo todos los días.',
    whyReasons: [
      {
        num: '01',
        title: 'Experiencia en equipos reales',
        text: 'No es solo teoría: trabajé con 9 personas (diseño, datos, producto y programación) construyendo una plataforma educativa real.',
      },
      {
        num: '02',
        title: 'Técnica + ojo de diseño',
        text: 'Combino programación con experiencia previa en diseño gráfico y trato con clientes, para lograr productos prolijos y claros.',
      },
      {
        num: '03',
        title: 'Constancia comprobable',
        text: 'Actualizo mis avances y aprendizajes todos los días en GitHub, demostrando compromiso real y aprendizaje rápido.',
      },
    ],
  },

  talentlySpotlight: {
    org: 'Talently Lab · Simulación Laboral Tech',
    project: 'SkillUp Campus (EdTech MVP)',
    role: 'Desarrolladora Backend (Node.js)',
    period: 'Sep 2026 – Nov 2026',
    team: 'Equipo ágil de 9 integrantes (PM, Backend, Frontend, UX/UI, Data, QA & Marketing)',
    summary:
      'Construcción de una plataforma EdTech integral para centralizar cursos, inscripciones y panel administrador. Lideré mejoras clave de seguridad, validación y producción en la API REST.',
    prs: [
      'Validación y sanitización estricta de endpoints con express-validator',
      'Seguridad en autenticación (JWT, bcryptjs y express-rate-limit)',
      'Endpoints de métricas resumidas para el dashboard administrador',
      'Envío automático de correo de bienvenida en registro con Nodemailer',
      'Estabilización de errores, logs, CORS y despliegue público en Render',
    ],
    repoUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus',
    apiUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus/tree/main/backend',
  },

  about: {
    paragraphs: [
      'Me formé en Desarrollo Web Full Stack (Cuatro Vientos) y Desarrollo Frontend (ADA ITW), y llevé esos conocimientos a entornos colaborativos reales como la simulación de Talently Lab y el proyecto Unlimited.',
      'En backend disfruto diseñar APIs claras, seguras y bien validadas con Node.js, Express y PostgreSQL/Sequelize; en frontend sumo mi experiencia previa en diseño gráfico digital para cuidar la claridad visual y la experiencia responsiva.',
      'Busco mi primera oportunidad laboral formal en desarrollo donde aportar proactividad, código prolijo y aprendizaje diario constante.',
    ],
    languages: [
      { name: 'Español', level: 'Nativo' },
      { name: 'Inglés', level: 'A1 · En progreso' },
    ],
  },

  experience: [
    {
      id: 'talently',
      badge: 'SIMULACIÓN TECH',
      role: 'Desarrolladora Backend (Node.js)',
      company: 'Talently Lab · SkillUp Campus',
      period: 'Sep 2026 – Nov 2026',
      type: 'tech',
      summary:
        'Participación en simulación de proyecto real dentro de un equipo multidisciplinario de 9 personas bajo metodología ágil, desarrollando la API REST de la plataforma EdTech SkillUp Campus.',
      highlights: [
        'Implementé validación y sanitización de entradas de la API (express-validator) y fortalecí la seguridad de autenticación con JWT, bcryptjs y rate limiting.',
        'Desarrollé el endpoint de métricas para el dashboard administrativo e integré correos automáticos de bienvenida al registrarse con Nodemailer.',
        'Estabilicé el manejo centralizado de errores, logs y configuración CORS para el despliegue en producción en Render, gestionando entregas mediante Pull Requests en GitHub.',
      ],
      tags: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT', 'Nodemailer', 'Render'],
      repoUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus',
      liveUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus/tree/main/backend',
    },
    {
      id: 'unlimited',
      badge: 'PROYECTO COLABORATIVO',
      role: 'Colaboradora Full Stack',
      company: 'Proyecto Unlimited',
      period: '2026',
      type: 'tech',
      summary:
        'Participación colaborativa en el desarrollo del proyecto Unlimited (repositorio privado en GitHub), aplicando trabajo con ramas, Pull Requests e integración Full Stack.',
      highlights: [
        'Colaboración activa en equipo con control de versiones en Git y GitHub sobre repositorio privado.',
        'Aplicación de buenas prácticas de desarrollo web moderno y arquitectura escalable.',
      ],
      tags: ['Colaboración Git', 'Full Stack', 'JavaScript', 'Repositorio Privado'],
      repoUrl: 'https://github.com/jletelier1/Unlimited',
    },
    {
      id: 'hackathon-odoo',
      badge: 'HACKATHON ERP',
      role: 'Desarrolladora Módulo Odoo 18 (Python)',
      company: 'Hackathon UBIAR · Módulo Estacionamiento',
      period: '2025',
      type: 'tech',
      summary:
        'Desarrollo de un módulo completo e instalable para Odoo 18 orientado a la gestión operativa de estacionamientos durante el hackathon de UBIAR.',
      highlights: [
        'Modelé la lógica de negocio en Python para registro de entradas/salidas con fecha y hora, asignación de lugares y validación de disponibilidad.',
        'Implementé verificación automática de mensualidades de clientes, resumen de ocupación (totales, ocupados y libres), vistas XML y reglas de acceso (ir.model.access.csv).',
      ],
      tags: ['Python', 'Odoo 18', 'XML Views', 'ORM / ACL', 'Hackathon'],
      repoUrl: 'https://github.com/BrisaGiavedoni/modulo-estacionamiento-odoo18',
    },
    {
      id: 'encanto',
      badge: 'DISEÑO DIGITAL',
      role: 'Diseñadora Gráfica Digital',
      company: 'Imprenta Digital Encanto',
      period: 'Feb 2026 – Abr 2026',
      type: 'work',
      summary:
        'Diseño de piezas digitales personalizadas, preparación técnica de archivos y trato directo con clientes.',
      highlights: [
        'Gestioné y diseñé pedidos personalizados asegurando la correcta preparación técnica de archivos para impresión.',
        'Uso profesional de Adobe Illustrator y Canva con foco en estética, jerarquía visual y tiempos de entrega.',
      ],
      tags: ['Adobe Illustrator', 'Canva', 'Atención al cliente', 'Criterio UX/UI'],
    },
    {
      id: 'emprendimiento',
      badge: 'AUTÓNOMO',
      role: 'Emprendimiento Independiente',
      company: 'Trabajo autónomo',
      period: '2022 – 2023',
      type: 'work',
      summary:
        'Administración integral de negocio propio: agenda, finanzas y seguimiento de clientes.',
      highlights: [
        'Organicé de forma autónoma presupuestos, entregas, finanzas y relación directa con clientes.',
      ],
      tags: ['Autonomía', 'Gestión', 'Resolución de problemas'],
    },
    {
      id: 'previ',
      badge: 'BACK OFFICE',
      role: 'Auxiliar de Back Office',
      company: 'Previ S.R.L.',
      period: '2020 – 2021',
      type: 'work',
      summary:
        'Administración de datos en sistema CRM, reportes en Excel y soporte administrativo.',
      highlights: [
        'Garanticé la integridad y actualización continua de registros en CRM.',
        'Elaboré reportes periódicos en Microsoft Excel y brindé soporte operativo al equipo.',
      ],
      tags: ['CRM', 'Microsoft Excel', 'Integridad de datos'],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      name: 'SkillUp Campus · API & Plataforma EdTech',
      category: 'TALENTLY LAB · BACKEND',
      roleBadge: 'Backend Dev (Node.js) · Equipo de 9',
      status: 'MVP Simulación Tech',
      featured: true,
      teamProject: true,
      description:
        'MVP EdTech desarrollado en equipo de 9 personas en Talently Lab. Aporté autenticación segura (JWT + bcrypt), validación/sanitización de API, métricas de dashboard admin, emails con Nodemailer y configuración CORS/deploy en Render.',
      stack: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'JWT', 'Nodemailer'],
      repoUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus',
      liveUrl: 'https://github.com/Talently-Lab/S2626-SkillUp-Campus/tree/main/backend',
    },
    {
      name: 'Unlimited',
      category: 'PROYECTO COLABORATIVO',
      roleBadge: 'Desarrollo Web · En Equipo',
      status: 'Repo Privado · Activo',
      featured: true,
      teamProject: true,
      description:
        'Proyecto colaborativo desarrollado en equipo junto a @jletelier1. Enfoque en construcción iterativa, integración de funcionalidades y flujo profesional en GitHub.',
      stack: ['JavaScript', 'Full Stack', 'Git Workflow', 'Equipo'],
      repoUrl: 'https://github.com/jletelier1/Unlimited',
      note: 'Acceso privado en GitHub (solicitar demo o recorrido en entrevista).',
    },
    {
      name: 'Le Max Centro de Pilates',
      category: 'FRONTEND · PRODUCCIÓN',
      roleBadge: 'Frontend & UI · En Equipo',
      status: 'Online en Vercel',
      teamProject: true,
      description:
        'Sitio web desarrollado en equipo con enfoque mobile-first, animaciones fluidas en Framer Motion, modo oscuro dinámico, integración de Instagram, accesibilidad y SEO local.',
      stack: ['React', 'Framer Motion', 'Dark Mode', 'SEO Local'],
      repoUrl: 'https://github.com/BrisaGiavedoni/Lemax_pilates',
      liveUrl: 'https://lemax-pilates.vercel.app',
    },
    {
      name: 'ADAPets',
      category: 'REACT · PRODUCCIÓN',
      roleBadge: 'Frontend React · En Equipo',
      status: 'Online en Netlify',
      teamProject: true,
      description:
        'Aplicación web de adopción de mascotas desarrollada en equipo con React, componentes reutilizables y diseño CSS 100% responsivo.',
      stack: ['React.js', 'JavaScript', 'CSS Responsivo', 'UX'],
      repoUrl: 'https://github.com/BrisaGiavedoni/ADAPets',
      liveUrl: 'https://adapets.netlify.app/',
    },
    {
      name: 'Módulo Estacionamiento · Odoo 18',
      category: 'HACKATHON · ERP PYTHON',
      roleBadge: 'Python & Odoo 18',
      status: 'Hackathon UBIAR',
      description:
        'Módulo instalable para Odoo 18 desarrollado en hackathon: registro de entrada/salida de vehículos, asignación de plazas disponibles, validación de mensualidades, tablero de ocupación, vistas XML y seguridad ACL.',
      stack: ['Python', 'Odoo 18', 'XML Views', 'ORM / ACL'],
      repoUrl: 'https://github.com/BrisaGiavedoni/modulo-estacionamiento-odoo18',
    },
    {
      name: "Chulita's Page",
      category: 'LANDING · REACT',
      roleBadge: 'Frontend',
      status: 'Código en GitHub',
      description:
        'Landing web responsiva enfocada en identidad visual, navegación directa y experiencia fluida en dispositivos móviles.',
      stack: ['React', 'Vite', 'JavaScript', 'CSS Modular'],
      repoUrl: 'https://github.com/BrisaGiavedoni/Chulita-s-Page',
    },
  ] satisfies ProjectItem[],

  stackMatrix: [
    {
      label: 'BACKEND & DATOS',
      items: ['Node.js', 'Express', 'PostgreSQL', 'Sequelize', 'APIs REST', 'JWT & bcrypt'],
    },
    {
      label: 'FRONTEND & UI',
      items: ['React.js', 'JavaScript ES6+', 'HTML5 & CSS3', 'Tailwind CSS', 'Astro', 'Framer Motion'],
    },
    {
      label: 'SEGURIDAD & SERVICIOS',
      items: ['express-validator', 'Rate Limiting', 'CORS & Logs', 'Nodemailer', 'Render / Vercel', 'Cloudflare Pages'],
    },
    {
      label: 'FLUJO & COLABORACIÓN',
      items: ['Git & GitHub', 'Pull Requests', 'GitHub Actions', 'Postman', 'Trello / Notion', 'Metodologías Ágiles'],
    },
    {
      label: 'ERP, IA & DISEÑO',
      items: ['Odoo 18 (Python)', 'IA Generativa', 'Adobe Illustrator', 'Canva', 'Figma (handoff)'],
    },
    {
      label: 'SOFT SKILLS',
      items: ['Trabajo en equipo', 'Pensamiento lógico', 'Aprendizaje autónomo', 'Atención al detalle', 'Gestión del tiempo'],
    },
  ] satisfies StackCategory[],

  education: [
    {
      period: '2025 – 2026',
      title: 'Desarrollo Frontend',
      institution: 'ADA ITW',
      focus: 'React.js, consumo de APIs REST, diseño responsivo, accesibilidad y proyectos integradores.',
    },
    {
      period: '2024 – 2025',
      title: 'Desarrollo Web Full Stack',
      institution: 'Cuatro Vientos',
      focus: 'JavaScript, Node.js, Express, bases de datos, arquitectura web y trabajo final integrador.',
    },
    {
      period: 'Egresada 2017',
      title: 'Educación Secundaria',
      institution: 'E.E.S.O. Nro 243',
      focus: 'Formación base completa en Rosario, Santa Fe.',
    },
  ] satisfies EducationItem[],

  certifications: [
    { title: 'Simulación Laboral Backend (SkillUp Campus)', issuer: 'Talently Lab', year: '2026' },
    { title: 'Bootcamp Odoo 18', issuer: 'UBIAR', year: '2025' },
    { title: 'Generación IA', issuer: 'Eidos Global', year: '2025' },
    { title: 'Marketing Digital', issuer: 'Centro Cultural La Trinchera', year: '2025' },
    { title: 'Programa de Empleabilidad', issuer: 'Fundación EMPUJAR', year: '2024' },
  ] satisfies CertificationItem[],

  assistantKnowledge: [
    {
      keywords: ['talently', 'skillup', 'simulacion', 'campus', 'render', 'equipo'],
      title: 'Talently Lab · SkillUp Campus (Backend)',
      response:
        'Participó como Desarrolladora Backend (Node.js) en la simulación laboral de Talently Lab (Sep–Nov 2026) con un equipo de 9 personas. Implementó validaciones de API (express-validator), seguridad de autenticación (JWT/bcrypt), métricas de dashboard admin, emails con Nodemailer y estabilización CORS en Render.',
    },
    {
      keywords: ['unlimited', 'jletelier', 'colaborativo', 'privado'],
      title: 'Proyecto Unlimited',
      response:
        'Colabora en el proyecto Unlimited (github.com/jletelier1/Unlimited), trabajando en equipo con flujo de ramas y Pull Requests. Como el repositorio es privado, puede mostrar una demo o recorrido técnico en entrevista.',
    },
    {
      keywords: ['node', 'express', 'backend', 'postgres', 'postgresql', 'sequelize', 'jwt', 'api', 'rest'],
      title: 'Stack Backend',
      response:
        'Experiencia práctica con Node.js, Express, PostgreSQL, Sequelize, JWT, bcryptjs, express-validator, express-rate-limit, Nodemailer y despliegues en Render.',
    },
    {
      keywords: ['react', 'frontend', 'tailwind', 'astro', 'css', 'diseno', 'ui', 'ux'],
      title: 'Stack Frontend & Diseño',
      response:
        'Formada en ADA ITW (Desarrollo Frontend) con React.js, JavaScript ES6+, Tailwind CSS, Astro y experiencia previa en diseño gráfico digital (Adobe Illustrator y Canva).',
    },
    {
      keywords: ['odoo', 'python', 'hackathon', 'estacionamiento', 'ubiar', 'ia', 'certificacion'],
      title: 'Hackathon Odoo 18 (Python) e IA',
      response:
        'En el hackathon de UBIAR (2025) desarrolló desde cero un módulo instalable para Odoo 18 en Python (gestión de estacionamiento con movimientos, disponibilidad de lugares, control de mensualidades, vistas XML y ACL). Además completó Generación IA en Eidos Global.',
    },
    {
      keywords: ['disponibilidad', 'contacto', 'rosario', 'remoto', 'entrevista', 'ingles', 'whatsapp'],
      title: 'Disponibilidad y Contacto',
      response:
        'Rosario, Santa Fe (Argentina), disponible para roles Junior remotos o híbridos. Español nativo e Inglés A1 en progreso. Email: giavedonibrisa@gmail.com · WhatsApp: +54 9 341 313-0778.',
    },
  ],
};
