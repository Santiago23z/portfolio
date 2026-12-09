import type { Dictionary } from './types'

export const es: Dictionary = {
  meta: {
    title: 'Santiago Zapata, desarrollador full stack',
    description: 'Desarrollador full stack: productos web y móviles donde se mueve dinero (pagos, membresías y ventas). Disponible para proyectos freelance y empleos remotos.',
    rondaTitle: 'Caso Ronda, Santiago Zapata',
    rondaDescription: 'Cómo Ronda permite que un grupo divida la cuenta del bar desde el celular sin cobrar nunca de más.',
  },
  nav: {
    home: 'Santiago Zapata', languages: { en: 'English', es: 'Español' }, languageLabel: 'Idioma',
    sections: { projects: 'Proyectos', experience: 'Experiencia', process: 'Cómo trabajo', contact: 'Contacto' },
    cta: 'Hablemos', openMenu: 'Abrir menú', closeMenu: 'Cerrar menú', menuLabel: 'Menú',
    social: { github: 'GitHub', linkedin: 'LinkedIn', email: 'Correo' },
    cv: 'Descargar CV', available: 'Disponible para trabajar',
    theme: { toDark: 'Cambiar a tema oscuro', toLight: 'Cambiar a tema claro' },
  },
  hero: {
    title: 'Desarrollador full stack. Construyo productos web y móviles donde se mueve dinero.',
    lead: 'Vivo en Medellín, Colombia. Disponible para proyectos freelance y empleos remotos.',
    email: 'Escríbeme',
  },
  experience: {
    title: 'Experiencia',
    items: [
      {
        org: 'Sharpods', role: 'Desarrollador full stack', period: 'may 2023 – hoy',
        body: 'Web en React y TypeScript, app móvil en Flutter y bots de Telegram que automatizan membresías para una comunidad de {count} usuarios.',
        countTo: 63000,
      },
      {
        org: 'K-Labs', role: 'Cofundador y desarrollador full stack', period: '2025 – hoy',
        body: 'Estudio que construye apps web y móviles para clientes: TouchUp, Obsesión, Deal Custody y Colombia Invierte.',
      },
      {
        org: 'Freelance', role: 'Desarrollador full stack', period: '2026',
        body: 'Dermafeet: sistema de inventario y ventas para una empresa en México.',
      },
      { org: 'Holberton School', role: 'Ingeniería de software', period: '2022', body: '' },
    ],
  },
  ronda: {
    title: 'Ronda',
    summary: 'Un grupo de amigos en un bar pide desde el celular a un carrito compartido y cada persona paga su parte. La cocina solo prepara lo que está pagado.',
    problem: 'La parte difícil: los pagos por Nequi y PSE son instantáneos y no se pueden reversar. Si dos personas pagan la misma cerveza en el mismo segundo, una no recupera ese dinero. Ronda lo hace imposible desde el diseño.',
    cta: 'Leer el caso completo',
    alts: {
      join: 'Ronda en el celular: entrar a la mesa con un apodo',
      menu: 'Ronda en el celular: la carta y el carrito compartido',
      pay: 'Ronda en el celular: pagar tu parte de la ronda',
      kitchen: 'Pantalla de cocina de Ronda con rondas pagadas y sin pagar',
    },
  },
  projects: {
    title: 'Proyectos',
    intro: 'Productos que construí donde se mueve dinero. Elige uno para ver qué hice.',
    filters: { all: 'Todos', payments: 'Pagos', creators: 'Creadores y membresías', blockchain: 'Blockchain' },
    filtersLabel: 'Filtrar proyectos',
    count: '{n} proyectos',
    featured: { cta: 'Leer el caso completo' },
    dialog: { role: 'Mi rol', stack: 'Tecnologías', visit: 'Ver sitio', close: 'Cerrar', desktop: 'Escritorio', mobile: 'Celular', shotsLabel: 'Vista de la captura' },
    items: {
      ronda: { name: 'Ronda', summary: 'Pedidos y pagos compartidos en la mesa del bar.', detail: 'Un grupo de amigos pide desde el celular a un carrito compartido y cada persona paga su parte. La cocina solo prepara lo que está pagado.', role: 'Proyecto propio: producto, backend, app web y pruebas.', stack: 'Supabase (PostgreSQL), Node.js, Wompi, PWA, Playwright' },
      touchup: { name: 'TouchUp', summary: 'Un marketplace donde creadores trabajan con agentes de ventas.', detail: 'Creadores de contenido trabajan con agentes de ventas independientes: membresías, venta de productos, gift cards (también pagadas con cripto), comisiones, pagos a creadores y recibos con IVA.', role: 'Desarrollador full stack en K-Labs: la app en Angular e Ionic y la API.', stack: 'Angular, Ionic, Node.js, WebSockets', alt: 'Página principal de TouchUp' },
      dealcustody: { name: 'Deal Custody', summary: 'Pagos en custodia para comercio internacional.', detail: 'El pago del importador queda en un contrato inteligente y se libera al exportador cuando llega la mercancía, con manejo de disputas incluido.', role: 'Desarrollador full stack en K-Labs: contratos inteligentes, frontend en React y backend en Node.', stack: 'Solidity (EVM, multicadena), React, Thirdweb, Node.js, MongoDB', alt: 'Página principal de Deal Custody' },
      obsesion: { name: 'Obsesión', summary: 'Un marketplace con IA para vender lo que sea.', detail: 'Catálogos de vendedores, videollamadas pagas, reservas, billetera con recargas y suscripciones.', role: 'Desarrollador full stack en K-Labs: dashboard en React y backend en NestJS.', stack: 'React, TypeScript, NestJS, PostgreSQL, TypeORM, Stripe, LiveKit' },
      invierte: { name: 'Colombia Invierte', summary: 'Ahorro en grupo, tokenizado en Celo.', detail: 'Las natilleras colombianas llevadas a una plataforma tokenizada en la red Celo.', role: 'Desarrollador full stack en K-Labs: integración de contratos inteligentes, backend en NestJS, panel de administración y app en Flutter.', stack: 'Celo, thirdweb, viem, ethers.js, React, Ionic, NestJS, PostgreSQL, Flutter', alt: 'Bienvenida de la app móvil de Colombia Invierte' },
      sharpods: { name: 'Sharpods', summary: 'Membresías para una comunidad de 63.000 usuarios.', detail: 'Módulos web en React, la app móvil en Flutter y los bots de Telegram que automatizan membresías y accesos premium.', role: 'Desarrollador full stack, desde 2023.', stack: 'React, TypeScript, Flutter, Node.js, MongoDB, GitHub Actions' },
      dermafeet: { name: 'Dermafeet', summary: 'Inventario y ventas para una empresa en México.', detail: 'Hecho desde cero: inventario, ventas, cuentas de usuario y pruebas de punta a punta.', role: 'Freelance, 2026.', stack: 'Next.js, TypeScript, PostgreSQL, Playwright, Docker' },
      creators: { name: 'Plataforma de suscripciones para creadores', summary: 'Membresías pagas para creadores de contenido.', detail: 'Una red social por suscripción: publicaciones, chat, membresías, pagos, verificación de identidad y moderación.', role: 'Desarrollador full stack en K-Labs: app en Angular y Capacitor, y backend.', stack: 'Angular, Capacitor, Node.js' },
    },
  },
  process: {
    title: 'Cómo trabajo',
    steps: [
      { title: 'Especificar', body: 'Acordamos por escrito qué hace el producto antes de escribir código.' },
      { title: 'Construir con pruebas', body: 'Cada función sale con pruebas automáticas, para que lo que funciona hoy siga funcionando.' },
      { title: 'Revisar', body: 'Cada cambio se revisa antes de llegarte. Uso herramientas de IA para avanzar más rápido, nunca para saltarme verificaciones.' },
      { title: 'Publicar', body: 'Publico y te entrego todo: código, accesos y documentación.' },
    ],
  },
  stack: {
    title: 'Herramientas que uso',
    groups: [
      { name: 'Frontend', items: ['TypeScript', 'React', 'Next.js', 'Angular', 'Ionic', 'Tailwind CSS'] },
      { name: 'Móvil', items: ['Flutter con Riverpod', 'Capacitor'] },
      { name: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'REST', 'WebSockets'] },
      { name: 'Datos', items: ['PostgreSQL', 'MongoDB', 'Prisma', 'Drizzle', 'Supabase'] },
      { name: 'Calidad', items: ['Vitest', 'Cypress', 'Playwright', 'GitHub Actions'] },
    ],
  },
  contact: {
    title: 'Cuéntame de tu proyecto o tu vacante',
    body: 'Escríbeme qué estás construyendo y para cuándo lo necesitas.',
    emailLabel: 'santizapataalvares@gmail.com',
    whatsappLabel: 'WhatsApp +57 304 454 3485',
    whatsappText: 'Hola Santiago, vi tu portafolio y quiero hablar de un proyecto.',
  },
  caseStudy: {
    back: 'Volver al inicio',
    title: 'Ronda: dividir la cuenta del bar sin cobrar de más',
    lead: 'Una app web para bares donde un grupo pide y paga desde su propio celular.',
    sections: [
      {
        title: 'El problema',
        paragraphs: [
          'En un bar, un grupo pide ronda tras ronda y nadie quiere esperar a que una persona pague por todos. Con Ronda, cada persona escanea un código QR, pide desde su celular a un carrito compartido y paga su parte. La cocina recibe la ronda cuando está pagada.',
        ],
      },
      {
        title: 'Por qué es difícil',
        paragraphs: [
          'Los pagos pasan por Nequi y PSE a través de Wompi. Son instantáneos: una vez se mueve el dinero, no vuelve solo. Por eso cobrar de más no se puede corregir después. Tiene que ser imposible.',
          'Varias personas pagan al mismo tiempo, desde celulares distintos y con conexiones inestables. Las confirmaciones de pago pueden llegar tarde, dos veces o en desorden.',
        ],
      },
      {
        title: 'Cómo funciona',
        paragraphs: [
          'Antes de pagar, cada persona aparta una fracción exacta de cada producto por cinco minutos. Dos personas nunca pueden apartar la misma fracción, así que la cuenta nunca se puede pagar de más.',
          'La cocina recibe cada ronda exactamente una vez, mediante una cola que reintenta hasta entregarla.',
          'Cada confirmación de pago se registra una sola vez, aunque llegue dos veces. Un pago tardío nunca se pierde: queda como saldo a favor de la mesa y se avisa al personal.',
        ],
      },
      {
        title: 'Cómo se verificó',
        paragraphs: [
          'Construido en 13 fases verificadas con 147+ comprobaciones automáticas, incluidas pruebas que envían pagos simultáneos a la base de datos y pruebas que usan la app en un navegador real.',
        ],
      },
    ],
    stack: 'Supabase (PostgreSQL), Node.js, Wompi, aplicación web progresiva, Playwright',
    repo: 'Ver el código en GitHub',
  },
  footer: { rights: 'Santiago Zapata' },
}
