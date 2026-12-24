import type {
  ArchitectureLayer,
  CaseStudy,
  FaqItem,
  SolutionPillar,
} from '../types/magicflow';

export const COMPANY_INFO = {
  brandName: 'Magicflow Technologies',
  ruc: '20616857208',
  location: 'Ate, Lima — Perú',
  phoneDisplay: '+51 941 523 331',
  phoneHref: 'tel:+51941523331',
  whatsappNumber: '51941523331',
  email: 'mquicano@magicflowtechnologies.com',
  websiteDisplay: 'www.magicflowtechnologies.com',
  websiteUrl: 'https://www.magicflowtechnologies.com',
  motto: 'El futuro no es mañana, es hoy.',
  footerTagline: 'Magicflow Technologies • Software | Cloud | IA',
} as const;

export const getWhatsAppUrl = (customText?: string): string => {
  const text =
    customText && customText.trim().length > 0
      ? customText
      : 'Hola Magicflow Technologies, deseo solicitar un diagnóstico técnico para potenciar mi operación.';
  return `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
};

export const TRUST_VERTICALS = [
  'Gestión Patrimonial',
  'Distribución Textil',
  'Seguridad M365',
  'Ecosistema BioVolt',
] as const;

export const SOLUTION_PILLARS: SolutionPillar[] = [
  {
    id: 'operacion',
    number: '01',
    shortTitle: 'Consultoría e Integraciones',
    title: 'Consultoría e Integraciones',
    cardSummary:
      'Revisamos tus procesos y conectamos tu Excel, sistema actual o nube sin empezar de cero.',
    summary:
      'Revisamos tus procesos y conectamos tus herramientas actuales sin rehacer lo que ya te funciona.',
    accent: 'cyan',
    timeline: '2 a 6 semanas',
    timelineLabel: 'Según alcance',
    downtime: 'Por etapas',
    downtimeLabel: 'Sin frenar ventas',
    downtimeIcon: 'layers',
    roiEstimate: 'Avance semanal',
    roiLabel: 'Entregas visibles',
    capabilities: [
      {
        title: 'Diagnóstico y orden de procesos',
        description:
          'Revisamos cómo trabaja tu equipo hoy (Excel, chats y sistemas) para priorizar qué conviene mejorar o integrar primero.',
        tag: 'Punto de partida',
      },
      {
        title: 'Conexión con tu sistema actual',
        description:
          'Conectamos tu ERP, software propio o base de datos (SQL Server / PostgreSQL) mediante APIs, sin alterar lo que ya opera.',
        tag: 'Sin rehacer',
      },
      {
        title: 'Nube, Microsoft 365 y permisos',
        description:
          'Configuramos Microsoft 365, SharePoint y Entra ID para ordenar accesos y conectar tus carpetas o flujos con apps externas.',
        tag: 'Cloud y APIs',
      },
      {
        title: 'Tableros y control operativo',
        description:
          'Centralizamos datos de ventas, pedidos, inventario y cobranzas en vistas claras con alertas cuando algo requiere atención.',
        tag: 'Indicadores',
      },
    ],
    integrations: [
      'ERP / Sistema actual',
      'SQL Server / PostgreSQL',
      'Microsoft 365 / Entra ID',
      'SharePoint y APIs REST',
      'Excel / Google Sheets',
    ],
    outcomes: [
      'Conservas tu inversión tecnológica actual sin migraciones traumáticas.',
      'Despliegue modular por fases con entregas verificables cada semana.',
      'Trazabilidad punta a punta de cada pedido, cobro y movimiento.',
    ],
  },
  {
    id: 'ia-whatsapp',
    number: '02',
    shortTitle: 'IA y Automatización',
    title: 'IA y Automatización',
    summary:
      'Asistentes por WhatsApp, lectura de boletas y alertas para ahorrar tiempo en tu negocio.',
    accent: 'violet',
    timeline: '1 a 3 semanas',
    downtime: '0 horas de paro',
    roiEstimate: '3.8x velocidad respuesta',
    capabilities: [
      {
        title: 'Asistente IA 24/7 por WhatsApp',
        description:
          'Agentes conversacionales entrenados con tus reglas de negocio para atender clientes, tomar pedidos y responder consultas 24/7.',
        tag: 'IA 24/7',
      },
      {
        title: 'Pagos Automáticos Yape / Mercado Pago',
        description:
          'Validación inteligente de pagos y comprobantes Yape / Mercado Pago con conciliación y registro directo en tu sistema.',
        tag: 'Cobros Auto',
      },
      {
        title: 'Filtro de Seguridad y Ficha Viva',
        description:
          'Verificación automatizada de identidad, historial dinámico del cliente y reglas antifraude antes de confirmar operaciones.',
        tag: 'Smart Filter',
      },
      {
        title: 'Escalamiento Humano con Contexto Completo',
        description:
          'Cuando un caso requiere criterio ejecutivo, el asistente transfiere el chat con resumen estructurado e historial listo.',
        tag: 'Human-in-the-loop',
      },
    ],
    integrations: ['WhatsApp Business API', 'Yape / Mercado Pago', 'OpenAI / Gemini', 'ERP & CRM', 'Webhooks & Colas'],
    outcomes: [
      'Atención inmediata 24/7 sin sobrecargar a tu equipo comercial.',
      'Cobros validados y conciliados automáticamente en segundos.',
      'Cero captura manual repetitiva en pedidos y registros.',
    ],
  },
  {
    id: 'desarrollo-web',
    number: '03',
    shortTitle: 'Desarrollo Web y Sistemas',
    title: 'Desarrollo Web y Sistemas',
    cardSummary:
      'Creamos sistemas a medida, plataformas internas y webs dinámicas para tu empresa.',
    summary:
      'Creamos sistemas a medida, paneles internos y páginas web dinámicas para tu empresa.',
    accent: 'cyan',
    timeline: 'Según alcance',
    downtime: 'Entrega modular',
    downtimeIcon: 'layers',
    roiEstimate: '100% a tu medida',
    capabilities: [
      {
        title: 'Sistemas Empresariales a Medida',
        description:
          'Diseñamos y construimos software interno adaptado exactamente a tus flujos operativos, roles y reglas de negocio.',
        tag: 'Full-Stack',
      },
      {
        title: 'Plataformas Internas & Portales Web',
        description:
          'Intranets, portales de clientes, paneles administrativos y módulos de autogestión rápidos, seguros y escalables.',
        tag: 'Portales B2B',
      },
      {
        title: 'Webs Dinámicas de Alto Rendimiento',
        description:
          'Sitios corporativos modernos, catálogos interactivos y landing pages optimizadas para velocidad, conversión y SEO.',
        tag: 'Web Dinámica',
      },
      {
        title: 'Arquitectura Escalable & Conectividad API',
        description:
          'Bases de datos modernas, autenticación segura y APIs listas para integrarse con tu ERP, WhatsApp o pasarelas de pago.',
        tag: 'API-First',
      },
    ],
    integrations: ['React / TypeScript', 'Node.js / APIs REST', 'PostgreSQL / SQL Server', 'Pasarelas de Pago', 'Despliegue Cloud / VPS'],
    outcomes: [
      'Software propio diseñado alrededor de tu operación sin adaptarte a plantillas rígidas.',
      'Entregas iterativas por hitos verificables desde las primeras semanas.',
      'Base sólida y escalable preparada para sumar nuevos módulos o capacidades IA.',
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    id: 'edge-experience',
    step: 'CAPA 01',
    name: 'Canales, IA & Operación 24/7',
    subtitle: 'WhatsApp & Web, Pagos Automáticos y Control en Nube',
    accent: 'violet',
    protocols: ['HTTPS / TLS 1.3', 'WhatsApp Cloud API', 'WebSockets'],
    components: ['WhatsApp & Web', 'Pagos Yape / Mercado Pago', 'Ficha Viva & Portales', 'Control en Nube'],
    description:
      'Interfaces veloces y asistentes IA que atienden clientes, validan pagos y muestran el estado operativo 24/7 sin exponer tu base de datos interna.',
    securityControl: 'WAF perimetral + Filtro de seguridad + Tokenización JWT de corta vida',
    latencyTarget: '< 120 ms p95',
  },
  {
    id: 'orchestration-core',
    step: 'CAPA 02',
    name: 'Capa MagicFlow (Orquestación Modular)',
    subtitle: 'APIs & Conectores, Seguridad Zero Trust y Motor IA',
    accent: 'cyan',
    protocols: ['REST / OpenAPI', 'Microsoft Graph API', 'Async Workers'],
    components: ['APIs & Conectores', 'Seguridad Zero Trust', 'Motor IA', 'Auditoría de Eventos'],
    description:
      'Desacopla tus capacidades modernas de los sistemas heredados. Si un servicio externo tarda o cae, las colas garantizan reintentos seguros sin perder operaciones.',
    securityControl: 'Validación estricta TypeScript + Trazabilidad completa por correlación ID',
    latencyTarget: '< 45 ms interno',
  },
  {
    id: 'legacy-erp',
    step: 'CAPA 03',
    name: 'Sistema Actual (Intacto)',
    subtitle: 'ERP / Software, Microsoft 365 y Bases de Datos existentes',
    accent: 'sky',
    protocols: ['Túnel Privado VPN', 'Read/Write Adapters', 'Sync en Vivo'],
    components: ['ERP / Software', 'Microsoft 365', 'Bases de Datos', 'Sistemas Contables'],
    description:
      'Adaptadores no invasivos que leen y sincronizan bajo tus reglas de negocio actuales. Tu operación diaria no se detiene mientras gana capacidades de nueva generación.',
    securityControl: 'Acceso de mínimo privilegio + Túnel cifrado punto a punto (sin puertos públicos)',
    latencyTarget: 'Sync real-time / < 2s',
  },
  {
    id: 'zero-trust-cloud',
    step: 'CAPA 04',
    name: 'Blindaje Zero Trust & Infraestructura Continua',
    subtitle: 'Entra ID (Sites.Selected), VPS Hardened y respaldo inmutable',
    accent: 'cyan',
    protocols: ['Zero Trust', 'Sites.Selected', 'Encrypted Snapshots'],
    components: ['Microsoft Entra ID', 'Graph API Aislado', 'VPS Docker Hardened', 'Backups Inmutables'],
    description:
      'Cada solicitud verifica identidad, permisos granulares y origen. Toda la nube se opera con monitoreo continuo y recuperación rápida.',
    securityControl: 'MFA condicional + Cifrado AES-256 + Aislamiento por sitio/contenedor',
    latencyTarget: '99.95% Disponibilidad',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'ecosistema-biovolt',
    vertical: 'BIOVOLT',
    clientLabel: 'PRODUCTO EN PRODUCCIÓN',
    title: 'Ecosistema BioVolt: Asistente IA 24/7, Ficha Viva y cobros automáticos',
    pillar: 'ia-whatsapp',
    pillarLabel: '02 · IA y Automatización',
    summary:
      'Producto en producción con asistente IA 24/7 por WhatsApp, filtro de seguridad con Ficha Viva y pagos automáticos integrados con Yape y Mercado Pago.',
    challenge:
      'Se requería atender clientes en cualquier horario, verificar identidad y estado de cuenta al instante y confirmar pagos digitales sin intervención manual.',
    solution:
      'Desplegamos la Capa MagicFlow con motor IA conversacional en WhatsApp, módulo de filtro de seguridad + Ficha Viva en tiempo real y conciliación automática Yape / Mercado Pago.',
    architectureUsed: [
      'Asistente IA 24/7 por WhatsApp',
      'Filtro de seguridad y Ficha Viva',
      'Pagos automáticos Yape / Mercado Pago',
      'Control en Nube VPS',
    ],
    metrics: [
      { label: 'Atención autónoma', value: '24/7' },
      { label: 'Validación pagos', value: 'Auto' },
      { label: 'Uptime plataforma', value: '99.97%' },
    ],
    timeframe: 'En producción',
  },
  {
    id: 'seguridad-m365',
    vertical: 'SEGURIDAD M365 & ENTRA ID',
    clientLabel: 'Cliente Institucional',
    title: 'Arquitectura Zero Trust (Sites.Selected) y aislamiento vía Graph API',
    pillar: 'operacion',
    pillarLabel: '01 · Consultoría e Integraciones',
    summary:
      'Arquitectura Zero Trust (Sites.Selected) y aislamiento vía Graph API para cliente institucional, eliminando privilegios excesivos sobre Microsoft 365.',
    challenge:
      'Las integraciones tradicionales solicitaban permisos globales sobre todo SharePoint y Exchange, generando riesgo crítico de exposición documental y lateralidad.',
    solution:
      'Implementamos aislamiento estricto con permisos granulares Sites.Selected en Entra ID, acceso controlado vía Microsoft Graph API, MFA condicional y auditoría continua.',
    architectureUsed: [
      'Microsoft Entra ID',
      'Sites.Selected Zero Trust',
      'Aislamiento Graph API',
      'Acceso Condicional & Auditoría',
    ],
    metrics: [
      { label: 'Superficie expuesta', value: '-94%' },
      { label: 'Permisos mínimos', value: '100%' },
      { label: 'Paro operativo', value: '0 min' },
    ],
    timeframe: '3 semanas',
  },
  {
    id: 'gestion-patrimonial',
    vertical: 'GESTIÓN PATRIMONIAL',
    clientLabel: 'Operación Financiera & Patrimonial',
    title: 'Módulos de trazabilidad y control financiero integrados sobre su sistema existente',
    pillar: 'operacion',
    pillarLabel: '01 · Consultoría e Integraciones',
    summary:
      'Módulos de trazabilidad y control financiero integrados directamente sobre su sistema existente sin migraciones disruptivas.',
    challenge:
      'Consolidar movimientos patrimoniales y auditoría financiera requería cruces manuales en hojas de cálculo con alta latencia y riesgo de inconsistencias.',
    solution:
      'Construimos APIs no invasivas sobre su base de datos actual, un módulo de trazabilidad auditable y vistas ejecutivas de control financiero en tiempo real.',
    architectureUsed: [
      'APIs & Conectores ERP',
      'Trazabilidad Financiera',
      'Control Patrimonial Live',
      'Seguridad Zero Trust',
    ],
    metrics: [
      { label: 'Cierre de reportes', value: '9d → 2h' },
      { label: 'Errores manuales', value: '-98%' },
      { label: 'Sistema intacto', value: '100%' },
    ],
    timeframe: '4 semanas',
  },
  {
    id: 'distribucion-textil',
    vertical: 'DISTRIBUCIÓN TEXTIL',
    clientLabel: 'Comercialización & Inventario Textil',
    title: 'Automatización de flujo comercial e inventarios sin frenar la operación diaria',
    pillar: 'operacion',
    pillarLabel: '01 · Consultoría e Integraciones',
    summary:
      'Automatización de flujo comercial e inventarios sin frenar la operación diaria, conectando ventas, stock y seguimiento de pedidos.',
    challenge:
      'El alto volumen de consultas de stock, cotizaciones y pedidos generaba cuellos de botella entre ventas y almacén con quiebres de inventario.',
    solution:
      'Conectamos el flujo comercial y WhatsApp con el inventario en vivo mediante la Capa MagicFlow, automatizando reservas de stock, confirmaciones y alertas de reposición.',
    architectureUsed: [
      'Sincronización de Inventarios',
      'Flujo Comercial Automático',
      'Conectores ERP / Stock',
      'WhatsApp & Web B2B',
    ],
    metrics: [
      { label: 'Velocidad comercial', value: '3.5x' },
      { label: 'Precisión de stock', value: '99.4%' },
      { label: 'Paro operativo', value: '0 min' },
    ],
    timeframe: '3 semanas',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '¿Tenemos que reemplazar nuestro ERP o software actual para trabajar con Magicflow Technologies?',
    answer:
      'No. Nuestra Capa MagicFlow se integra mediante APIs y conectores no invasivos sobre tu ERP, Microsoft 365 o bases de datos existentes para que no pierdas información ni detengas tu operación.',
  },
  {
    question: '¿Cómo funcionan los pagos automáticos con Yape y Mercado Pago?',
    answer:
      'Conectamos tus canales de atención (WhatsApp y portal web) con validadores y webhooks que verifican pagos de Yape y Mercado Pago en tiempo real, actualizando tu Ficha Viva y tu sistema contable automáticamente.',
  },
  {
    question: '¿Qué significa la arquitectura Zero Trust con Sites.Selected y Graph API?',
    answer:
      'En lugar de otorgar permisos globales a toda tu organización en Microsoft 365, aislamos el acceso exclusivamente a los sitios y recursos autorizados mediante Microsoft Entra ID y Sites.Selected, reduciendo drásticamente el riesgo de brechas.',
  },
  {
    question: '¿Qué incluye el diagnóstico técnico inicial?',
    answer:
      'Analizamos tus sistemas actuales, flujos críticos y postura de seguridad para entregarte una propuesta modular clara con tiempos de despliegue, arquitectura recomendada y retorno esperado.',
  },
];
