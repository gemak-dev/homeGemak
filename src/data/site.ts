export interface DepartmentEmail {
  id: "administracion" | "info" | "clientes" | "incidencias";
  label: string;
  description: string;
  address: string;
  active: boolean;
}

export interface SocialLink {
  name: string;
  href: string;
  handle: string;
}

export interface ValuePillar {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const SITE_CONFIG = {
  brandName: "GEMAK",
  legalTitle: "GEMAK · Desarrollo de Software",
  url: "https://gemak.dev",
  domain: "gemak.dev",
  country: "República Dominicana",
  countryCode: "DO",
  locale: "es_DO",
  hours: "Lunes a Viernes, 9:00 a.m. – 6:00 p.m. (AST / UTC-4)",
  coverage:
    "Atención en República Dominicana y modalidad remota para proyectos en cualquier ciudad.",
  whatsappNumber: "18099655507",
  whatsappDisplay: "+1 (809) 965-5507",
  whatsappInternational: "+1-809-965-5507",
  primaryEmail: "administracion@gemak.dev",
  githubUrl: "https://github.com/gemak-dev",
  githubHandle: "github.com/gemak-dev",
  defaultWhatsAppMessage:
    "Hola GEMAK, me gustaría cotizar o conversar sobre un sistema a medida.",
  tagline: "Software sólido y a la medida para tus ideas y tu negocio.",
  description:
    "Estudio de desarrollo de software en República Dominicana. Diseñamos y construimos sistemas digitales a la medida para empresas, emprendedores y particulares.",
  departmentEmails: [
    {
      id: "administracion",
      label: "Administración y Contacto General",
      description:
        "Cotizaciones, consultas de proyectos a medida, administración y soporte directo.",
      address: "administracion@gemak.dev",
      active: true,
    },
    {
      id: "info",
      label: "Información General",
      description: "Consultas informativas sobre GEMAK y servicios.",
      address: "info@gemak.dev",
      active: false,
    },
    {
      id: "clientes",
      label: "Atención a Clientes",
      description: "Seguimiento comercial, demos y propuestas.",
      address: "clientes@gemak.dev",
      active: false,
    },
    {
      id: "incidencias",
      label: "Soporte e Incidencias",
      description: "Reportes técnicos, soporte operativo y seguridad.",
      address: "incidencias@gemak.dev",
      active: false,
    },
  ] as DepartmentEmail[],
  socials: [
    {
      name: "GitHub",
      href: "https://github.com/gemak-dev",
      handle: "@gemak-dev",
    },
  ] as SocialLink[],
} as const;

export const MISSION_VISION_VALUES = {
  aboutLead:
    "GEMAK es un estudio de desarrollo de software en República Dominicana dedicado a diseñar y construir sistemas digitales a la medida para empresas, emprendedores y personas con una necesidad o idea concreta.",
  aboutBody:
    "Combinamos ingeniería moderna, seguridad desde el diseño y un trato cercano para convertir cualquier proyecto —desde una herramienta personal o un negocio independiente hasta una plataforma empresarial— en software claro, rápido y confiable.",
  mission:
    "Acercar el desarrollo de software a la medida a personas, emprendedores y empresas, construyendo sistemas seguros, intuitivos y diseñados con altos estándares de ingeniería para resolver necesidades reales e impulsar cada proyecto.",
  vision:
    "Consolidarnos como un referente de ingeniería de software y ecosistema de productos digitales en República Dominicana y Latinoamérica, reconocidos por nuestra calidad técnica, cercanía y capacidad para transformar ideas y operaciones en plataformas confiables.",
  values: [
    {
      number: "01",
      title: "Precisión técnica",
      description:
        "Cada sistema se diseña para ser rápido, mantenible y confiable en producción desde el primer lanzamiento.",
    },
    {
      number: "02",
      title: "Seguridad desde el diseño",
      description:
        "Protegemos los datos, los accesos y la continuidad operativa como base de la arquitectura, nunca como un añadido final.",
    },
    {
      number: "03",
      title: "Claridad y honestidad",
      description:
        "Comunicamos alcances, tiempos y soluciones reales con un lenguaje directo, sin promesas vacías ni sorpresas.",
    },
    {
      number: "04",
      title: "Enfoque en valor real",
      description:
        "Sin importar si eres un particular con una idea o una empresa consolidada, construimos herramientas útiles desde el primer día.",
    },
    {
      number: "05",
      title: "Evolución continua",
      description:
        "Acompañamos a cada cliente después de la entrega y mejoramos constantemente nuestras prácticas y tecnologías.",
    },
  ] as ValuePillar[],
} as const;

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico y alcance",
    description:
      "Escuchamos tu idea o proceso actual, definimos objetivos claros y aterrizamos exactamente qué necesita tu sistema.",
  },
  {
    number: "02",
    title: "Diseño y arquitectura",
    description:
      "Planificamos la experiencia de usuario, el modelo de datos y las medidas de seguridad antes de escribir código.",
  },
  {
    number: "03",
    title: "Desarrollo iterativo",
    description:
      "Construimos por entregas verificables para que revises avances reales, pruebes flujos y ajustes detalles a tiempo.",
  },
  {
    number: "04",
    title: "Despliegue y soporte",
    description:
      "Publicamos tu sistema en producción con buenas prácticas de rendimiento, capacitación práctica y acompañamiento continuo.",
  },
];

export const TECHNICAL_CAPABILITIES = [
  {
    title: "Aplicaciones web y plataformas a medida",
    description:
      "Interfaces rápidas, responsivas y claras pensadas para usarse cómodamente desde computadora, tablet o celular.",
  },
  {
    title: "Arquitectura en la nube y alto rendimiento",
    description:
      "Infraestructura moderna, respaldos ordenados y tiempos de carga mínimos para crecer sin rehacer todo desde cero.",
  },
  {
    title: "Seguridad y control de accesos",
    description:
      "Autenticación robusta, roles por usuario, cifrado HTTPS estricto y protección de información sensible.",
  },
  {
    title: "Integraciones y automatización inteligente",
    description:
      "Conexión con APIs externas, mensajería, facturación, reportes automáticos y asistentes con inteligencia artificial.",
  },
] as const;
