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
  hours: "Lunes a Viernes, 9:00 a.m. a 6:00 p.m. (AST / UTC-4)",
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
    "GEMAK es un estudio de desarrollo de software en República Dominicana dedicado a diseñar y construir sistemas a la medida para empresas, emprendedores y personas con una necesidad o idea concreta.",
  aboutBody:
    "Combinamos ingeniería moderna, seguridad desde el diseño y un trato directo para convertir cualquier proyecto, desde una herramienta personal o un negocio independiente hasta una plataforma empresarial, en software claro, rápido y confiable.",
  mission:
    "Acercar el desarrollo de software a la medida a personas, emprendedores y empresas, construyendo sistemas seguros, intuitivos y bien hechos para resolver necesidades reales y acompañar el crecimiento de cada proyecto.",
  vision:
    "Consolidarnos como un referente de ingeniería de software y productos digitales en República Dominicana y Latinoamérica, reconocidos por la calidad técnica, la cercanía y la confiabilidad de cada sistema que entregamos.",
  values: [
    {
      number: "1",
      title: "Precisión técnica",
      description:
        "Cada sistema se diseña para ser rápido, mantenible y estable en producción desde el primer día.",
    },
    {
      number: "2",
      title: "Seguridad desde la base",
      description:
        "Protegemos los datos, los accesos y la continuidad del servicio como parte central de la arquitectura, nunca como un añadido tardío.",
    },
    {
      number: "3",
      title: "Claridad y honestidad",
      description:
        "Hablamos claro sobre alcances, tiempos y soluciones reales, sin promesas infladas ni letra pequeña.",
    },
    {
      number: "4",
      title: "Valor práctico",
      description:
        "Ya sea para un proyecto personal o para una empresa consolidada, priorizamos funciones útiles que resuelvan problemas reales.",
    },
    {
      number: "5",
      title: "Acompañamiento continuo",
      description:
        "Seguimos disponibles después del lanzamiento para dar soporte, mejorar funciones y adaptar el sistema cuando el proyecto crece.",
    },
  ] as ValuePillar[],
} as const;

export const WORK_PROCESS: ProcessStep[] = [
  {
    number: "01",
    title: "Diagnóstico y alcance",
    description:
      "Escuchamos tu idea o proceso actual, definimos objetivos claros y acordamos exactamente qué necesita tu sistema.",
  },
  {
    number: "02",
    title: "Diseño y arquitectura",
    description:
      "Definimos pantallas, estructura de datos y medidas de seguridad antes de empezar a programar.",
  },
  {
    number: "03",
    title: "Desarrollo por entregas",
    description:
      "Trabajamos con avances verificables para que pruebes el sistema en proceso y podamos ajustar detalles a tiempo.",
  },
  {
    number: "04",
    title: "Publicación y soporte",
    description:
      "Ponemos tu plataforma en producción con buen rendimiento, te enseñamos a usarla y te acompañamos en la operación.",
  },
];

export const TECHNICAL_CAPABILITIES = [
  {
    title: "Aplicaciones web y plataformas a medida",
    description:
      "Interfaces rápidas y cómodas de usar desde computadora, tablet o celular.",
  },
  {
    title: "Arquitectura en la nube y rendimiento",
    description:
      "Infraestructura moderna, respaldos ordenados y tiempos de carga bajos para crecer sin rehacer el proyecto.",
  },
  {
    title: "Seguridad y control de accesos",
    description:
      "Autenticación segura, permisos por rol, cifrado HTTPS estricto y resguardo de información sensible.",
  },
  {
    title: "Integraciones y automatización",
    description:
      "Conexión con APIs externas, correo, mensajería, reportes automáticos y herramientas de inteligencia artificial.",
  },
] as const;
