const brand = {
  name: "GymCesar",
  shortName: "GC",
  tagline: "Entrena con proposito",
  since: "Desde 2016",
};

const navigation = [
  { id: "home", label: "Inicio", href: "index.html" },
  { id: "services", label: "Servicios", href: "servicios.html" },
  { id: "about", label: "Nosotros", href: "nosotros.html" },
  { id: "community", label: "Comunidad", href: "comunidad.html" },
  { id: "contact", label: "Contacto", href: "contacto.html" },
];

const slides = [
  {
    eyebrow: "Promocion de bienvenida",
    title: "Inscripcion del mes con clase de prueba y evaluacion inicial.",
    description:
      "El slider ahora puede comunicar una promo principal y llevar al usuario directo al plan o al detalle sin sobrecargar la portada.",
    image: "assets/img/hero-strength.svg",
    tag: "Nuevo ingreso",
    ctaLabel: "Ver planes",
    ctaHref: "servicios.html",
    detailLabel: "Solicitar detalle",
    detailHref: "contacto.html",
    note: "Promocion pensada para convertir primeras visitas en nuevas membresias.",
  },
  {
    eyebrow: "Clases destacadas",
    title: "Funcional, HIIT y movilidad con horarios claros para cada nivel.",
    description:
      "Presenta las sesiones mas buscadas y facilita el acceso a horarios o detalles de clase con un enfoque mas informativo.",
    image: "assets/img/hero-functional.svg",
    tag: "Horarios activos",
    ctaLabel: "Ver horarios",
    ctaHref: "servicios.html#horarios",
    detailLabel: "Conocer clases",
    detailHref: "servicios.html",
    note: "Bloques dinamicos, escalables y faciles de comunicar desde la portada.",
  },
  {
    eyebrow: "Planes y acompanamiento",
    title: "Empieza con un plan que combine fuerza, seguimiento y una meta real.",
    description:
      "Usa este espacio para empujar el plan recomendado o una promocion temporal con acceso directo al detalle.",
    image: "assets/img/hero-community.svg",
    tag: "Plan recomendado",
    ctaLabel: "Conocer plan Power",
    ctaHref: "servicios.html",
    detailLabel: "Hablar con asesoria",
    detailHref: "contacto.html",
    note: "Un mensaje mas comercial y ordenado para orientar mejor la decision del usuario.",
  },
];

const stats = [
  { value: "650+", label: "socios activos" },
  { value: "7", label: "zonas de entrenamiento" },
  { value: "28", label: "clases por semana" },
  { value: "92%", label: "retencion trimestral" },
];

const services = [
  {
    icon: "ST",
    title: "Sala de fuerza",
    description:
      "Racks, barras olimpicas, mancuernas y estaciones para trabajar desde basicos hasta rutinas avanzadas.",
    bullets: ["Rutinas por objetivo", "Progresion guiada", "Zona libre amplia"],
    tag: "Hipertrofia y fuerza",
  },
  {
    icon: "HI",
    title: "Funcional + HIIT",
    description:
      "Sesiones dinamicas para mejorar resistencia, agilidad y control corporal con un formato energico.",
    bullets: ["Circuitos intensos", "Trabajo por estaciones", "Escalables por nivel"],
    tag: "45 minutos",
  },
  {
    icon: "CR",
    title: "Cardio inteligente",
    description:
      "Bicicletas, caminadoras, remos y assault bikes integradas a planes de perdida de grasa y acondicionamiento.",
    bullets: ["Monitoreo de intensidad", "Rutinas de quema calorica", "Zonas claras"],
    tag: "Resistencia",
  },
  {
    icon: "MV",
    title: "Movilidad y recovery",
    description:
      "Espacio para activar, estirar y recuperar con secuencias cortas que mejoran tecnica y previenen lesiones.",
    bullets: ["Estiramientos guiados", "Foam rollers", "Movilidad previa y posterior"],
    tag: "Recuperacion",
  },
  {
    icon: "NU",
    title: "Asesoria nutricional",
    description:
      "Acompanamiento inicial con lineamientos practicos para alinear alimentacion y entrenamiento.",
    bullets: ["Metas realistas", "Habitos sostenibles", "Check-ins basicos"],
    tag: "Habitos y energia",
  },
  {
    icon: "PT",
    title: "Personal training",
    description:
      "Sesiones uno a uno para tecnica, recomposicion corporal, rendimiento o regreso despues de una pausa.",
    bullets: ["Seguimiento cercano", "Evaluacion de avance", "Atencion personalizada"],
    tag: "Coaching premium",
  },
];

const plans = [
  {
    name: "Start",
    price: "$499",
    period: "/mes",
    description: "Perfecto para nuevos integrantes que quieren una entrada clara y comoda.",
    features: [
      "Acceso a sala de fuerza y cardio",
      "Evaluacion inicial",
      "1 clase grupal por semana",
    ],
    emphasis: "Ideal para comenzar",
  },
  {
    name: "Power",
    price: "$799",
    period: "/mes",
    description: "La opcion mas equilibrada para combinar maquinas, clases y seguimiento.",
    features: [
      "Acceso total al gimnasio",
      "Clases grupales ilimitadas",
      "Revision mensual de objetivos",
    ],
    emphasis: "Plan recomendado",
  },
  {
    name: "Elite",
    price: "$1,290",
    period: "/mes",
    description: "Pensado para quienes buscan mas estructura, coaching y resultados medibles.",
    features: [
      "Todo lo de Power",
      "2 sesiones de personal training",
      "Asesoria nutricional inicial",
    ],
    emphasis: "Mayor acompanamiento",
  },
];

const signaturePoints = [
  "Experiencia visual moderna y ambiente energico",
  "Distribucion clara para flujo de entrenamiento",
  "Atencion inicial a nuevos socios",
];

const schedule = [
  {
    day: "Lunes y miercoles",
    title: "Funcional AM",
    time: "7:00 - 8:00",
    detail: "Trabajo metabolicamente intenso con estaciones y descanso activo.",
  },
  {
    day: "Martes y jueves",
    title: "Power Legs",
    time: "19:00 - 20:00",
    detail: "Clase enfocada en fuerza, gluteo y tecnica de tren inferior.",
  },
  {
    day: "Lunes a viernes",
    title: "Mobility Reset",
    time: "20:15 - 20:45",
    detail: "Bloque corto para descarga, respiracion y movilidad articular.",
  },
  {
    day: "Sabado",
    title: "Bootcamp",
    time: "9:00 - 10:00",
    detail: "Sesion grupal de energia alta con desafios por equipos.",
  },
];

const about = {
  teaser:
    "GymCesar nace con una idea simple: que entrenar bien sea motivante, claro y sostenible. No se trata solo de equipo, sino de como se siente el espacio y de si la gente entiende que hacer para avanzar.",
  paragraphs: [
    "Creamos una experiencia de gimnasio que mezcla una identidad visual fuerte, coaches cercanos y recorridos pensados para que el usuario se sienta orientado desde el primer dia.",
    "La propuesta combina entrenamiento de fuerza, sesiones funcionales y acompanamiento practico. El objetivo es que el gimnasio se perciba moderno, confiable y con personalidad propia.",
  ],
  metrics: [
    { value: "10+", label: "anos de experiencia en operacion fitness" },
    { value: "3", label: "niveles de acompanamiento" },
    { value: "1", label: "comunidad con identidad clara" },
    { value: "100%", label: "enfoque en experiencia del usuario" },
  ],
  values: [
    {
      title: "Metodo",
      description: "Cada area y servicio debe ayudar a que el socio sepa que hacer y como progresar.",
    },
    {
      title: "Energia",
      description: "El espacio, el tono visual y las clases proyectan una identidad fuerte y actual.",
    },
    {
      title: "Cercania",
      description: "La bienvenida, la orientacion y el seguimiento hacen que la experiencia sea mas humana.",
    },
  ],
  timeline: [
    {
      title: "Concepto",
      description: "Definir marca, tono, distribucion de servicios y experiencia de llegada.",
    },
    {
      title: "Operacion",
      description: "Traducir el concepto a horarios, clases, onboarding y oferta comercial clara.",
    },
    {
      title: "Crecimiento",
      description: "Medir retencion, conversion de pruebas y valor percibido por la comunidad.",
    },
  ],
};

const testimonials = [
  {
    quote:
      "Lo que mas engancha es que no te sientes perdido. Todo esta claro y el ambiente te empuja a volver.",
    author: "Andrea M.",
    role: "Socia desde 2024",
  },
  {
    quote:
      "El area funcional tiene mucha energia y los coaches corrigen sin que la clase pierda ritmo.",
    author: "Luis R.",
    role: "Clases grupales",
  },
  {
    quote:
      "Se nota cuando un gym piensa en la experiencia completa, no solo en llenar el espacio de maquinas.",
    author: "Karla P.",
    role: "Plan Power",
  },
];

const community = {
  eyebrow: "Comunidad",
  title: "La energia del gym tambien se cuenta con imagenes, eventos y momentos reales.",
  description:
    "Esta seccion agrega prueba visual de la comunidad: entrenamientos grupales, concursos, activaciones y un espacio listo para mostrar el video destacado de YouTube.",
  gallery: [
    {
      src: "assets/img/community-bootcamp.svg",
      alt: "Bootcamp grupal de la comunidad GymCesar",
      title: "Bootcamp de comunidad",
      copy: "Sesiones especiales de fin de semana para reforzar energia, convivencia y visibilidad del gym.",
      tag: "Evento especial",
      featured: true,
    },
    {
      src: "assets/img/community-podium.svg",
      alt: "Participacion de atletas GymCesar en una competencia",
      title: "Presencia en competencias",
      copy: "Participaciones, retos internos y presencia de la comunidad en escenarios de alto esfuerzo.",
      tag: "Competencia",
    },
    {
      src: "assets/img/community-open.svg",
      alt: "Clase abierta y dia de activacion de GymCesar",
      title: "Clases abiertas y activaciones",
      copy: "Espacios ideales para captar nuevos miembros y reforzar el sentido de pertenencia.",
      tag: "Open day",
    },
  ],
  video: {
    title: "Video destacado del evento",
    description:
      "Deje una playlist publica de CrossFit Games como ejemplo funcional. Luego podemos reemplazarla por el video oficial del gimnasio o de un evento propio.",
    embedUrl: "https://www.youtube.com/embed/videoseries?list=PLOUJdfGFdEe1SZvfv2KKnxIbj7edlA9RP",
    watchUrl: "https://www.youtube.com/playlist?list=PLOUJdfGFdEe1SZvfv2KKnxIbj7edlA9RP",
    poster: "assets/img/community-video-poster.svg",
    label: "YouTube activo",
  },
};

const contact = {
  phone: "+52 55 1234 5678",
  whatsapp: "https://wa.me/525512345678",
  email: "hola@gymcesar.com",
  address: "Av. Energia 145, Col. Centro, CDMX",
  hours: "Lunes a viernes 6:00 - 22:00 | Sabado 8:00 - 14:00",
  mapsLabel: "Zona centrica con acceso rapido y estacionamiento cercano.",
};

const faqs = [
  {
    question: "Puedo tomar una clase de prueba?",
    answer: "Si. Puedes agendar una visita y conocer el gimnasio antes de elegir plan.",
  },
  {
    question: "Necesito experiencia previa?",
    answer: "No. La propuesta esta pensada para integrar desde principiantes hasta perfiles avanzados.",
  },
  {
    question: "Hay planes con seguimiento?",
    answer: "Si. Desde la evaluacion inicial hasta opciones con personal training y asesoria basica.",
  },
  {
    question: "La web esta lista para crecer?",
    answer: "Si. La base MVC permite agregar reservas, membresias o panel administrativo despues.",
  },
];

export const siteModel = {
  getBrand() {
    return brand;
  },
  getNavigation() {
    return navigation;
  },
  getSlides() {
    return slides;
  },
  getStats() {
    return stats;
  },
  getServices() {
    return services;
  },
  getFeaturedServices(limit = 3) {
    return services.slice(0, limit);
  },
  getPlans() {
    return plans;
  },
  getSignaturePoints() {
    return signaturePoints;
  },
  getSchedule() {
    return schedule;
  },
  getAbout() {
    return about;
  },
  getTestimonials() {
    return testimonials;
  },
  getCommunity() {
    return community;
  },
  getContact() {
    return contact;
  },
  getFaqs() {
    return faqs;
  },
};
