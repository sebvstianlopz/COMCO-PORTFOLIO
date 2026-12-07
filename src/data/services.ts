import type { L } from '../i18n';

const a = (en: string, es: string): L => ({ en, es });

export type Pillar = { id: string; title: L; summary: L; items: { title: L; text: L }[]; work: string };

export const pillars: Pillar[] = [
  {
    id: 'digital-marketing',
    title: a('Digital marketing', 'Mercadeo digital'),
    summary: a('Social media strategy, local SEO and pay-per-click campaigns.', 'Estrategia de redes sociales, SEO local y campañas de pago por clic.'),
    work: 'hospitality',
    items: [
      { title: a('Social media management', 'Manejo de redes sociales'), text: a('Daily management of Instagram, Facebook and other platforms: consistent posting, copywriting, and answering your followers.', 'Manejo diario de Instagram, Facebook y otras plataformas: publicaciones constantes, copywriting y respuestas a tus seguidores.') },
      { title: a('Community management', 'Manejo de comunidad'), text: a('Active conversations with your audience, in comments and messages, and encouraging user-generated content.', 'Conversaciones activas con tu audiencia en comentarios y mensajes, y fomento de contenido generado por usuarios.') },
      { title: a('Strategy development', 'Desarrollo de estrategia'), text: a('A social strategy built for your brand to drive traffic, grow awareness and boost engagement.', 'Una estrategia de redes hecha para tu marca, para atraer tráfico, darte a conocer y aumentar la interacción.') },
      { title: a('Analytics & reporting', 'Analítica e informes'), text: a('Monthly reports on what is working, so the strategy keeps improving.', 'Informes mensuales sobre lo que funciona, para que la estrategia siga mejorando.') },
      { title: a('Consultation & support', 'Asesoría y apoyo'), text: a('Ongoing expert advice and troubleshooting for your online presence.', 'Asesoría experta continua y solución de problemas para tu presencia digital.') },
    ],
  },
  {
    id: 'content-creation',
    title: a('Content creation', 'Creación de contenido'),
    summary: a('Photos, video and graphic design that show off your products, events and promotions.', 'Fotos, video y diseño gráfico que lucen tus productos, eventos y promociones.'),
    work: 'brand-activations',
    items: [
      { title: a('Photography', 'Fotografía'), text: a('Commercial stills, food, product, portraits, artists and events.', 'Fotos comerciales, gastronomía, producto, retratos, artistas y eventos.') },
      { title: a('Video & reels', 'Video y reels'), text: a('Reels for social and recap videos for events and launches.', 'Reels para redes y videos resumen de eventos y lanzamientos.') },
      { title: a('Graphic design', 'Diseño gráfico'), text: a('Social graphics, campaigns, menus, flyers, cover art and outdoor.', 'Gráficos para redes, campañas, menús, flyers, portadas y exteriores.') },
      { title: a('Printing services', 'Servicios de impresión'), text: a('From design to the printed piece in your hands.', 'Desde el diseño hasta la pieza impresa en tus manos.') },
      { title: a('3D rendering & mapping', 'Renders y mapping 3D'), text: a('Three-dimensional visuals for products, spaces and events.', 'Visuales tridimensionales para productos, espacios y eventos.') },
    ],
  },
  {
    id: 'brand-development',
    title: a('Brand development', 'Desarrollo de marca'),
    summary: a('A brand in all its elements: logo, fonts, colors, presence and concept.', 'Una marca en todos sus elementos: logo, tipografías, colores, presencia y concepto.'),
    work: 'design',
    items: [
      { title: a('Brand analysis & identity', 'Análisis e identidad de marca'), text: a('Where your brand stands today and what it should look like.', 'Dónde está tu marca hoy y cómo debería verse.') },
      { title: a('Vision, mission & values', 'Visión, misión y valores'), text: a('The beliefs that guide every decision your brand makes.', 'Las creencias que guían cada decisión de tu marca.') },
      { title: a('Personality & voice', 'Personalidad y voz'), text: a('How your brand sounds, everywhere it speaks.', 'Cómo suena tu marca, en todos los lugares donde habla.') },
      { title: a('Audience & positioning', 'Audiencia y posicionamiento'), text: a('Who you serve, your unique selling proposition and where you stand in the market.', 'A quién le sirves, tu propuesta única de valor y tu lugar en el mercado.') },
      { title: a('Brand strategy', 'Estrategia de marca'), text: a('A plan that ties it all together and keeps every channel consistent.', 'Un plan que lo une todo y mantiene cada canal consistente.') },
    ],
  },
];

export const whyPoints: { title: L; text: L }[] = [
  { title: a('Every skill in one team', 'Todas las destrezas en un equipo'), text: a('Marketing, content, analytics, design and strategy, so every part of your digital presence is covered.', 'Mercadeo, contenido, analítica, diseño y estrategia, para que cada parte de tu presencia digital esté cubierta.') },
  { title: a('Always covered', 'Siempre cubiertos'), text: a('Holidays, sick days or emergencies, service doesn’t stop. A dedicated team is always available.', 'Vacaciones, días de enfermedad o emergencias: el servicio no se detiene. Siempre hay un equipo disponible.') },
  { title: a('A long-term plan', 'Un plan a largo plazo'), text: a('A structured strategy with regular updates, analytics and room to optimize as trends change.', 'Una estrategia estructurada con actualizaciones, analítica y espacio para optimizar según cambian las tendencias.') },
  { title: a('Scales with you', 'Crece contigo'), text: a('Launching a product, expanding or running a seasonal campaign? We scale up or down with your needs.', '¿Lanzas un producto, te expandes o tienes una campaña de temporada? Ajustamos el servicio a tus necesidades.') },
  { title: a('Less risk', 'Menos riesgo'), text: a('More people and resources mean fewer delays and steady quality, even when the unexpected happens.', 'Más personas y recursos significan menos retrasos y calidad constante, aun ante lo inesperado.') },
  { title: a('Better tools', 'Mejores herramientas'), text: a('We invest in professional tools for social, SEO, content and analytics that are often out of reach for one person.', 'Invertimos en herramientas profesionales de redes, SEO, contenido y analítica que muchas veces están fuera del alcance de una sola persona.') },
];

export const brands = [
  'Walmart', 'Bacardí', 'Jameson', "Dewar's", 'Fairmont', 'Garnier', 'Dermablend', "Pudge's Pizza",
  'Mis Raíces', 'Pidekeai', 'La Feria The Park', 'Mixto', "Angelo's", 'Louisiana Kitchen', 'PR Cocktail Week',
];
