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
  | "workflow";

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
      "Control en tiempo real de existencias, facturación, cuentas y reportes sin depender de hojas de cálculo dispersas.",
    problemSolved:
      "Muchos negocios y emprendimientos pierden horas cuadrando inventario en Excel, duplicando facturas o sin saber con certeza cuánto venden y qué tienen disponible. Diseñamos un ERP a tu medida con los módulos que realmente usas.",
    idealFor: [
      "Comercios, ferreterías, distribuidoras y tiendas con inventario activo",
      "Emprendedores que quieren ordenar sus ventas, compras y control de stock",
      "Empresas con varias sucursales, almacenes o roles de usuario diferenciados",
      "Negocios que buscan reportes diarios claros sin pagar licencias rígidas",
    ],
    modules: [
      "Control de inventario en tiempo real con alertas de stock mínimo",
      "Facturación, cotizaciones, comprobantes y registro de pagos",
      "Gestión de compras, proveedores y cuentas por pagar o cobrar",
      "Roles y permisos por usuario (administrador, vendedor, almacén)",
      "Panel de reportes gerenciales con exportación a Excel y PDF",
      "Historial auditable de movimientos y cierres de caja",
    ],
    benefits: [
      "Reduce errores manuales de inventario y diferencias en caja",
      "Visibilidad diaria de ventas, márgenes y productos con mayor rotación",
      "Adaptado exactamente a tu operación, sin módulos que estorben",
      "Preparado para sumar nuevas sucursales o funciones cuando crezcas",
    ],
    architectureHighlights: [
      "Acceso seguro vía web desde oficina o celular",
      "Respaldos automáticos y registro de actividad por usuario",
      "Preparado para integrarse con impresoras térmicas o APIs externas",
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
      "Coordinar citas manualmente por mensajes sueltos genera choques de horario, olvidos y clientes perdidos fuera de horario laboral. Creamos tu propia plataforma de reservas con tu marca y tus reglas de disponibilidad.",
    idealFor: [
      "Profesionales independientes (médicos, odontólogos, abogados, asesores, entrenadores)",
      "Salones de belleza, barberías, spas y centros estéticos",
      "Clínicas, consultorios y centros con varios especialistas o cabinas",
      "Negocios de alquiler de espacios, canchas, estudios o eventos",
    ],
    modules: [
      "Calendario de disponibilidad en tiempo real por servicio o especialista",
      "Reserva rápida desde el celular sin obligar al cliente a instalar aplicaciones",
      "Confirmaciones y recordatorios automáticos por correo o WhatsApp",
      "Reprogramación y cancelación según tus políticas de tiempo",
      "Ficha e historial de visitas de cada cliente",
      "Panel administrativo con ocupación diaria y control de asistencia",
    ],
    benefits: [
      "Recibe citas de noche o fines de semana sin responder manualmente",
      "Reduce ausencias de último minuto gracias a los recordatorios automáticos",
      "Ofrece una experiencia ordenada bajo tu propio dominio y marca",
      "Ahorra horas semanales en coordinación por chat o teléfono",
    ],
    architectureHighlights: [
      "Bloqueo de horarios para evitar reservas duplicadas",
      "Interfaz ligera pensada primero para teléfonos móviles",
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
      "Cuando el seguimiento de clientes vive en chats individuales o cuadernos, se pierden oportunidades de venta y el cliente no tiene claridad sobre su servicio. Centralizamos el ciclo comercial y la atención postventa.",
    idealFor: [
      "Equipos de ventas, agencias, inmobiliarias y empresas de servicios",
      "Emprendedores y consultores que gestionan varios clientes y propuestas",
      "Empresas que quieren ofrecer un portal privado de documentos, pagos o tickets",
      "Negocios que necesitan medir cierre de ventas sin CRMs sobrecargados",
    ],
    modules: [
      "Tablero visual de oportunidades y etapas de seguimiento comercial",
      "Directorio unificado de clientes con notas, archivos e historial",
      "Generación y seguimiento de cotizaciones o propuestas en PDF",
      "Portal privado de clientes para revisar avances, facturas o solicitudes",
      "Sistema de tickets o incidencias con estados y responsables",
      "Recordatorios de seguimiento y reportes de ventas por periodo",
    ],
    benefits: [
      "Evita que un prospecto o cliente quede sin respuesta ni seguimiento",
      "Mejora la experiencia del cliente con acceso claro a su información",
      "Resguarda la cartera y el historial comercial de tu negocio en un solo sitio",
      "Interfaz directa que tu equipo aprende a usar en minutos",
    ],
    architectureHighlights: [
      "Separación estricta de permisos entre equipo interno y clientes",
      "Búsqueda rápida y filtros por estado, etiqueta o asesor",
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
      "Supervisa órdenes de trabajo, entregas, rutas y equipos en campo con visibilidad en tiempo real.",
    summary:
      "Seguimiento paso a paso de operaciones, asignaciones, evidencias fotográficas y métricas de cumplimiento desde cualquier dispositivo.",
    problemSolved:
      "Coordinar técnicos, mensajeros, entregas o flotillas por llamadas y grupos de chat dificulta saber qué se completó, qué se retrasó y dónde están los cuellos de botella. Construimos tu panel de control operativo.",
    idealFor: [
      "Empresas de mensajería, distribución, transporte y logística local",
      "Equipos de soporte técnico, mantenimiento, instalaciones o servicios en campo",
      "Negocios con entregas programadas que requieren confirmación y evidencia",
      "Operaciones que necesitan visibilidad en tiempo real para supervisores",
    ],
    modules: [
      "Creación y asignación de órdenes de trabajo o rutas de entrega",
      "Actualización de estados desde el celular (en camino, entregado, incidencia)",
      "Carga de evidencia fotográfica, firmas digitales o notas de cierre",
      "Control de unidades, vehículos, mantenimientos o equipos asignados",
      "Enlace de seguimiento de estado para clientes o supervisores",
      "Indicadores de puntualidad, incidencias y productividad por equipo",
    ],
    benefits: [
      "Visibilidad inmediata del estado de cada entrega u orden de servicio",
      "Respaldo verificable con evidencia digital en cada cierre",
      "Menos llamadas de seguimiento y coordinación más ágil en calle",
      "Datos claros para optimizar tiempos, rutas y costos operativos",
    ],
    architectureHighlights: [
      "Diseñado para operar cómodamente desde teléfonos en calle o planta",
      "Registro cronológico exacto de cada cambio de estado",
      "Preparado para integrarse con mapas, alertas o sistemas ERP",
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
      "Sitios rápidos, claros y tiendas online diseñadas desde cero para convertir visitas en clientes.",
    summary:
      "Presencia digital sólida, catálogos interactivos y comercio electrónico adaptado a tus productos, envíos y cobros.",
    problemSolved:
      "Las plantillas genéricas lentas no transmiten confianza ni se adaptan bien a cómo vendes realmente. Construimos plataformas web rápidas, bien posicionadas en Google y pensadas para marcas personales, emprendimientos y empresas.",
    idealFor: [
      "Empresas que buscan una web corporativa seria, veloz y bien posicionada en Google",
      "Emprendedores y marcas que desean lanzar su catálogo o tienda online propia",
      "Profesionales independientes que necesitan una web personal clara y confiable",
      "Negocios que quieren recibir pedidos por carrito web o directo a WhatsApp",
    ],
    modules: [
      "Diseño visual a medida alineado a la identidad de tu marca",
      "Catálogo administrable con categorías, variantes, fotos y buscador",
      "Flujo de pedidos online o cotización rápida integrada con WhatsApp",
      "SEO técnico bien configurado (velocidad, sitemap y datos estructurados)",
      "Integración con pasarelas de pago locales o internacionales según necesidad",
      "Panel simple para gestionar pedidos, clientes y contenido",
    ],
    benefits: [
      "Primera impresión profesional que respalda el valor de tu marca",
      "Carga rápida en móviles y mejor base para posicionar en Google",
      "Sin limitaciones de plantillas rígidas ni exceso de plugins pesados",
      "Propiedad total del proyecto y libertad para evolucionarlo con el tiempo",
    ],
    architectureHighlights: [
      "Despliegue en red Edge global con HTTPS y cabeceras de seguridad estrictas",
      "Buenas prácticas de rendimiento y SEO estructurado desde el inicio",
      "Diseño responsivo adaptado a móvil, tablet y escritorio",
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
    icon: "workflow",
    featured: true,
    tagline:
      "Conecta tus herramientas, elimina tareas repetitivas y aplica inteligencia artificial práctica a tu operación.",
    summary:
      "Flujos automáticos entre sistemas, asistentes para atención o consulta interna y procesamiento automático de datos.",
    problemSolved:
      "Copiar datos a mano entre plataformas, responder las mismas preguntas cada día o revisar documentos uno por uno consume tiempo valioso. Automatizamos esas tareas con flujos confiables e inteligencia artificial aplicada a casos concretos.",
    idealFor: [
      "Negocios y personas que pierden horas en tareas administrativas repetitivas",
      "Empresas con varias herramientas que hoy no se comunican entre sí",
      "Equipos que quieren asistentes entrenados con sus propios documentos o catálogo",
      "Proyectos que buscan extraer datos de facturas, formularios o reportes automáticamente",
    ],
    modules: [
      "Integración vía API y webhooks entre tus sistemas actuales",
      "Automatización de reportes, notificaciones y sincronización de datos",
      "Asistentes conversacionales con IA para atención inicial o consulta interna",
      "Extracción y clasificación automática de documentos, PDFs o correos",
      "Flujos de aprobación y alertas automáticas por correo o mensajería",
      "Registro de ejecuciones con monitoreo de errores y supervisión humana",
    ],
    benefits: [
      "Ahorra horas semanales en trabajo operativo repetitivo",
      "Disminuye errores manuales al sincronizar datos automáticamente",
      "Respuestas más ágiles para tus clientes y mejor orden interno",
      "Implementación práctica enfocada en resultados medibles para tu operación",
    ],
    architectureHighlights: [
      "Controles de privacidad y manejo seguro de credenciales y datos",
      "Flujos con reintentos y trazabilidad clara de cada tarea",
      "Integrable con modelos modernos de IA y servicios en la nube",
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
