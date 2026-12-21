export type SystemCategory =
  | "Operaciones"
  | "Comercial"
  | "Web y Comercio"
  | "Automatización e IA";

export type DeliveryType = "a-medida" | "producto-propio";

export type SystemIconKey =
  | "layers"
  | "calendar"
  | "users"
  | "truck"
  | "globe"
  | "sparkles";

export interface SystemSolution {
  slug: string;
  name: string;
  shortTitle: string;
  category: SystemCategory;
  deliveryType: DeliveryType;
  status: "disponible" | "en-desarrollo";
  icon: SystemIconKey;
  featured: boolean;
  tagline: string;
  summary: string;
  problemSolved: string;
  idealFor: string[];
  modules: string[];
  benefits: string[];
  architectureHighlights: string[];
  whatsappPrompt: string;
  seoTitle: string;
  seoDescription: string;
}

export const SYSTEM_CATEGORIES: SystemCategory[] = [
  "Operaciones",
  "Comercial",
  "Web y Comercio",
  "Automatización e IA",
];

export const SYSTEMS: SystemSolution[] = [
  {
    slug: "gestion-empresarial-erp",
    name: "Gestión Empresarial (ERP, Inventario y Facturación)",
    shortTitle: "Gestión Empresarial y ERP",
    category: "Operaciones",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "layers",
    featured: true,
    tagline:
      "Centraliza inventario, ventas, compras y administración en un solo sistema adaptado a tu forma de trabajar.",
    summary:
      "Control en tiempo real de existencias, facturación, cuentas y reportes gerenciales sin depender de hojas de cálculo dispersas.",
    problemSolved:
      "Muchos negocios y emprendimientos pierden horas cuadrando inventario en Excel, duplicando facturas o sin saber exactamente cuánto venden y qué tienen disponible en cada momento. Diseñamos un ERP a tu medida con solo los módulos que realmente usas.",
    idealFor: [
      "Comercios, ferreterías, distribuidoras y tiendas con inventario activo",
      "Emprendedores que quieren profesionalizar sus ventas, compras y control de stock",
      "Empresas con varias sucursales, almacenes o roles de usuario diferenciados",
      "Negocios que buscan reportes claros diarios sin pagar licencias rígidas",
    ],
    modules: [
      "Control de inventario en tiempo real con alertas de stock mínimo",
      "Facturación, cotizaciones, comprobantes y registro de pagos",
      "Gestión de compras, proveedores y cuentas por pagar/cobrar",
      "Roles y permisos granulares (administrador, vendedor, almacén)",
      "Panel de reportes gerenciales y exportación a Excel/PDF",
      "Historial auditable de movimientos y cierres de caja",
    ],
    benefits: [
      "Elimina errores manuales de inventario y diferencias en caja",
      "Visibilidad inmediata de ventas, márgenes y productos más rentables",
      "Adaptado exactamente a tus flujos internos sin funciones innecesarias",
      "Escalable para agregar nuevas sucursales o módulos cuando crezcas",
    ],
    architectureHighlights: [
      "Acceso seguro vía web desde oficina o celular",
      "Respaldos automáticos y control de auditoría por usuario",
      "Preparado para integraciones con impresoras térmicas o APIs externas",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Gestión Empresarial (ERP, Inventario y Facturación).",
    seoTitle:
      "Sistema de Gestión Empresarial, Inventario y Facturación a Medida | GEMAK RD",
    seoDescription:
      "Desarrollamos sistemas ERP, control de inventario y facturación a la medida en República Dominicana para negocios, emprendedores y empresas.",
  },
  {
    slug: "reservas-y-citas",
    name: "Sistema de Reservas, Citas y Agenda Online",
    shortTitle: "Reservas, Citas y Agenda",
    category: "Comercial",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "calendar",
    featured: true,
    tagline:
      "Permite que tus clientes reserven en línea 24/7 con horarios reales, confirmaciones y menos ausencias.",
    summary:
      "Agenda digital automatizada por servicio, profesional o sucursal, pensada tanto para independientes como para centros completos.",
    problemSolved:
      "Coordinar citas manualmente por mensajes sueltos genera choques de horario, olvidos y clientes perdidos fuera de horario laboral. Creamos tu propia plataforma de reservas con tu marca y reglas de disponibilidad.",
    idealFor: [
      "Profesionales independientes (médicos, odontólogos, abogados, asesores, entrenadores)",
      "Salones de belleza, barberías, spas y centros estéticos",
      "Clínicas, consultorios y centros con múltiples especialistas o cabinas",
      "Negocios de alquiler de espacios, canchas, estudios o eventos",
    ],
    modules: [
      "Calendario de disponibilidad en tiempo real por servicio o especialista",
      "Reserva rápida desde móvil sin obligar al cliente a descargar apps",
      "Confirmaciones y recordatorios automáticos por correo o WhatsApp",
      "Reprogramación y cancelación controlada según tus políticas",
      "Ficha e historial de visitas de cada cliente",
      "Panel administrativo con ocupación diaria y métricas de asistencia",
    ],
    benefits: [
      "Recibe citas incluso de noche o fines de semana sin atender manualmente",
      "Reduce cancelaciones de último minuto gracias a recordatorios automáticos",
      "Proyecta una experiencia moderna y ordenada bajo tu propio dominio",
      "Ahorra horas semanales en coordinación por chat o teléfono",
    ],
    architectureHighlights: [
      "Bloqueo atómico de horarios para evitar reservas duplicadas",
      "Interfaz ultrarrápida optimizada para teléfonos móviles",
      "Configurable por zona horaria, sucursales y duración de servicios",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Sistema de Reservas, Citas y Agenda Online.",
    seoTitle:
      "Sistema de Reservas y Citas Online a Medida en República Dominicana | GEMAK",
    seoDescription:
      "Plataformas de agenda y reservas online a la medida para profesionales independientes, clínicas, salones y negocios en República Dominicana.",
  },
  {
    slug: "portal-clientes-crm",
    name: "Portal de Clientes y CRM Comercial",
    shortTitle: "Portal de Clientes y CRM",
    category: "Comercial",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "users",
    featured: true,
    tagline:
      "Organiza prospectos, seguimiento comercial y atención a clientes en una plataforma hecha a tu medida.",
    summary:
      "Embudo de ventas claro, historial completo de cada cliente, cotizaciones y portal privado para consultar estados o documentos.",
    problemSolved:
      "Cuando el seguimiento de clientes vive en chats individuales o cuadernos, se pierden oportunidades de venta y el cliente no tiene visibilidad de su servicio. Centralizamos todo el ciclo comercial y postventa.",
    idealFor: [
      "Equipos de ventas, agencias, inmobiliarias y empresas de servicios",
      "Emprendedores y consultores que gestionan múltiples clientes y propuestas",
      "Empresas que desean ofrecer un portal privado de documentos, pagos o tickets",
      "Negocios que necesitan medir conversión comercial sin CRMs complejos",
    ],
    modules: [
      "Pipeline visual de oportunidades y etapas de seguimiento comercial",
      "Directorio unificado de clientes con notas, archivos e historial",
      "Generación y seguimiento de cotizaciones o propuestas en PDF",
      "Portal privado de clientes para ver avances, facturas o solicitudes",
      "Sistema de tickets o incidencias con estados y responsables",
      "Recordatorios de seguimiento y reportes de cierre por periodo",
    ],
    benefits: [
      "Ningún prospecto o cliente se queda sin respuesta ni seguimiento",
      "Mejora la experiencia del cliente con transparencia en tiempo real",
      "Centraliza la memoria comercial de tu negocio en un lugar seguro",
      "Interfaz limpia que tu equipo adopta en minutos sin curvas complejas",
    ],
    architectureHighlights: [
      "Separación estricta de permisos entre equipo interno y clientes",
      "Búsqueda instantánea y filtros por estado, etiqueta o asesor",
      "Integrable con correo corporativo y accesos directos de WhatsApp",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Portal de Clientes y CRM Comercial.",
    seoTitle:
      "Portal de Clientes y CRM a Medida en República Dominicana | GEMAK",
    seoDescription:
      "Diseñamos CRM comerciales y portales privados de clientes a la medida para potenciar ventas y soporte en República Dominicana.",
  },
  {
    slug: "control-operativo-logistica",
    name: "Control y Seguimiento Operativo (Logística, Flotas y Equipos)",
    shortTitle: "Control Operativo y Logística",
    category: "Operaciones",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "truck",
    featured: true,
    tagline:
      "Supervisa órdenes de trabajo, entregas, rutas y equipos en campo con visibilidad clara en tiempo real.",
    summary:
      "Seguimiento paso a paso de operaciones, asignaciones, evidencias fotográficas y métricas de cumplimiento desde cualquier dispositivo.",
    problemSolved:
      "Coordinar técnicos, mensajeros, entregas o flotillas por llamadas y grupos de chat dificulta saber qué se completó, qué se retrasó y dónde están los cuellos de botella. Construimos tu centro de control operativo.",
    idealFor: [
      "Empresas de mensajería, distribución, transporte y logística local",
      "Equipos de soporte técnico, mantenimiento, instalaciones o servicios en campo",
      "Negocios con entregas programadas que requieren confirmación y evidencia",
      "Operaciones que necesitan tableros de estado en tiempo real para supervisores",
    ],
    modules: [
      "Creación y asignación de órdenes de trabajo o rutas de entrega",
      "Actualización de estados en campo desde celular (en camino, entregado, incidencia)",
      "Carga de evidencia fotográfica, firmas digitales o notas de cierre",
      "Control de unidades, vehículos, mantenimientos o equipos asignados",
      "Enlace de seguimiento de estado para clientes o supervisores",
      "Indicadores de puntualidad, incidencias y productividad por equipo",
    ],
    benefits: [
      "Visibilidad inmediata del estado de cada entrega u orden de servicio",
      "Respaldo verificable con evidencia digital en cada cierre",
      "Menos llamadas de seguimiento y coordinación mucho más ágil",
      "Datos confiables para optimizar tiempos, rutas y costos operativos",
    ],
    architectureHighlights: [
      "Experiencia mobile-first pensada para personal en calle o planta",
      "Registro cronológico exacto de cada cambio de estado",
      "Escalable para integrarse con mapas, alertas o sistemas ERP",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Control y Seguimiento Operativo (Logística, Flotas y Equipos).",
    seoTitle:
      "Sistema de Control Operativo, Logística y Flotas a Medida | GEMAK RD",
    seoDescription:
      "Software a la medida para control de órdenes de trabajo, entregas, flotas y seguimiento operativo en tiempo real en República Dominicana.",
  },
  {
    slug: "plataformas-web-ecommerce",
    name: "Plataformas Web Corporativas y E-Commerce a Medida",
    shortTitle: "Web Corporativa y E-Commerce",
    category: "Web y Comercio",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "globe",
    featured: true,
    tagline:
      "Sitios rápidos, elegantes y tiendas online diseñadas desde cero para convertir visitas en clientes.",
    summary:
      "Presencia digital de alto nivel, catálogos interactivos y comercio electrónico adaptado a tus productos, envíos y pagos.",
    problemSolved:
      "Las plantillas genéricas lentas no transmiten confianza ni se adaptan bien a cómo vendes realmente. Construimos plataformas web rápidas, optimizadas para Google y pensadas para marcas personales, emprendimientos y empresas.",
    idealFor: [
      "Empresas que buscan una web corporativa seria, veloz y bien posicionada en Google",
      "Emprendedores y marcas que desean lanzar su catálogo o tienda online propia",
      "Profesionales independientes que necesitan una web personal de alto impacto",
      "Negocios que quieren recibir pedidos por carrito web o directo a WhatsApp",
    ],
    modules: [
      "Diseño visual a medida alineado a la identidad de tu marca",
      "Catálogo administrable con categorías, variantes, fotos y buscador",
      "Flujo de pedidos online o cotización rápida integrada con WhatsApp",
      "Optimización SEO técnica (velocidad, sitemap, datos estructurados)",
      "Integración con pasarelas de pago locales o internacionales según necesidad",
      "Panel de gestión de pedidos, clientes y contenido sin complicaciones",
    ],
    benefits: [
      "Primera impresión profesional que eleva la percepción de tu marca",
      "Velocidad de carga sobresaliente en móviles y mejor posicionamiento en Google",
      "Sin limitaciones de plantillas rígidas ni costos inflados por plugins",
      "Propiedad total del diseño y evolución continua junto a tu negocio",
    ],
    architectureHighlights: [
      "Despliegue en red Edge global con HTTPS y cabeceras de seguridad estrictas",
      "Optimización de Core Web Vitals y SEO estructurado desde el primer día",
      "Diseño 100% responsivo para móvil, tablet y escritorio",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Plataformas Web Corporativas y E-Commerce a Medida.",
    seoTitle:
      "Diseño Web Corporativo y E-Commerce a Medida en República Dominicana | GEMAK",
    seoDescription:
      "Creamos páginas web corporativas, catálogos y tiendas online a la medida con alto rendimiento y SEO en República Dominicana.",
  },
  {
    slug: "automatizacion-integraciones-ia",
    name: "Automatización de Procesos e Integraciones con IA",
    shortTitle: "Automatización e IA",
    category: "Automatización e IA",
    deliveryType: "a-medida",
    status: "disponible",
    icon: "sparkles",
    featured: true,
    tagline:
      "Conecta tus herramientas, elimina tareas repetitivas y aplica inteligencia artificial práctica a tu operación.",
    summary:
      "Flujos automáticos entre sistemas, asistentes inteligentes para atención o consulta interna y procesamiento automático de datos.",
    problemSolved:
      "Copiar datos manualmente entre plataformas, responder las mismas preguntas una y otra vez o revisar documentos a mano consume tiempo valioso. Automatizamos esas tareas con flujos confiables e IA aplicada con criterio.",
    idealFor: [
      "Negocios y personas que pierden horas en tareas administrativas repetitivas",
      "Empresas con varias herramientas que no se comunican entre sí",
      "Equipos que quieren asistentes con IA entrenados con sus propios documentos o catálogo",
      "Proyectos que buscan extraer datos de facturas, formularios o reportes automáticamente",
    ],
    modules: [
      "Integración vía API y webhooks entre tus sistemas actuales",
      "Automatización de reportes, notificaciones y sincronización de datos",
      "Asistentes conversacionales con IA para atención inicial o soporte interno",
      "Extracción y clasificación automática de documentos, PDFs o correos",
      "Flujos de aprobación y alertas automáticas por correo o mensajería",
      "Monitoreo de ejecuciones con registro de errores y control humano",
    ],
    benefits: [
      "Ahorra horas semanales en trabajo operativo manual y repetitivo",
      "Reduce errores humanos al sincronizar información automáticamente",
      "Respuestas más rápidas para tus clientes y mejor organización interna",
      "Implementación práctica enfocada en retorno real, sin humo ni complejidad innecesaria",
    ],
    architectureHighlights: [
      "Controles de privacidad y manejo seguro de credenciales y datos",
      "Flujos resilientes con reintentos y trazabilidad clara",
      "Integrable con modelos modernos de IA y servicios cloud existentes",
    ],
    whatsappPrompt:
      "Hola GEMAK, me interesa cotizar o agendar una demo para: Automatización de Procesos e Integraciones con IA.",
    seoTitle:
      "Automatización de Procesos e Integraciones con IA a Medida | GEMAK RD",
    seoDescription:
      "Automatizamos procesos, conectamos APIs y desarrollamos soluciones prácticas con inteligencia artificial a la medida en República Dominicana.",
  },
];

export function getSystemBySlug(slug: string): SystemSolution | undefined {
  return SYSTEMS.find((system) => system.slug === slug);
}

export function getRelatedSystems(
  currentSlug: string,
  limit = 2,
): SystemSolution[] {
  const current = getSystemBySlug(currentSlug);
  const others = SYSTEMS.filter((system) => system.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const sameCategory = others.filter(
    (system) => system.category === current.category,
  );
  const differentCategory = others.filter(
    (system) => system.category !== current.category,
  );

  return [...sameCategory, ...differentCategory].slice(0, limit);
}

export function filterSystemsByCategory(
  category: SystemCategory | "Todas",
): SystemSolution[] {
  if (category === "Todas") {
    return SYSTEMS;
  }
  return SYSTEMS.filter((system) => system.category === category);
}
