import type { ImageMetadata } from 'astro';
import type { L } from '../i18n';
import { site } from '../config/site';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/media/**/*.{png,jpg}', { eager: true });

export type MediaItem = { key: string; src: ImageMetadata; alt: L };
export const media = (key: string, alt: L): MediaItem => {
  const mod = files[`../assets/media/${key}.png`] ?? files[`../assets/media/${key}.jpg`];
  if (!mod) throw new Error(`Missing media: ${key}`);
  return { key, src: mod.default, alt };
};

export type Discipline = 'social' | 'photo' | 'video' | 'events' | 'design';

export type Project = {
  slug: string;
  title: L;
  clients: string[];
  summary: L;
  body: L;
  disciplines: Discipline[];
  did: L[];
  cover: MediaItem;
  gallery: MediaItem[];
  /** Instagram handles managed by COMCO, shown as phone feeds and links. */
  feeds?: { handle: string; name: string; image: MediaItem }[];
  /** Typographic list of events covered. */
  events?: { name: string; venue?: string }[];
};

const a = (en: string, es: string): L => ({ en, es });

/** The owner's photos, supplied by COMCO (full resolution, not stand-ins). */
export const owner = {
  portrait: media('owner/pink-hoodie', a('COMCO’s owner in a black hoodie against a pink wall', 'El dueño de COMCO con sudadera negra frente a una pared rosada')),
  rooftop: media('owner/rooftop', a('COMCO’s owner on a rooftop at dusk, city lights behind', 'El dueño de COMCO en una azotea al atardecer, con las luces de la ciudad detrás')),
};

export const projects: Project[] = [
  {
    slug: 'hospitality',
    title: a('Hospitality & food', 'Gastronomía y hospitalidad'),
    clients: ['Café Mis Raíces', "Trompo's", 'Pidekeai', 'Brasas', 'Los 3 Cuernos'],
    summary: a(
      'Daily feeds, food photography and reels for restaurants and cafés.',
      'Feeds diarios, fotografía gastronómica y reels para restaurantes y cafés.',
    ),
    body: a(
      'For restaurants, every post is a reason to visit. We run the feeds, shoot the plates and the people behind them, and cut reels that put viewers at the table. Each account keeps its own voice, posted consistently and answered daily.',
      'Para un restaurante, cada publicación es una razón para visitarlo. Manejamos los feeds, fotografiamos los platos y a la gente detrás de ellos, y editamos reels que sientan al público en la mesa. Cada cuenta mantiene su propia voz, con publicaciones constantes y respuestas diarias.',
    ),
    disciplines: ['social', 'photo', 'video'],
    did: [
      a('Social media management', 'Manejo de redes sociales'),
      a('Community management', 'Manejo de comunidad'),
      a('Food & commercial photography', 'Fotografía gastronómica y comercial'),
      a('Reels', 'Reels'),
      a('Copywriting', 'Copywriting'),
    ],
    cover: media('hospitality/burger-fries', a('Burger and fries on a checkered paper tray', 'Hamburguesa con papas en una bandeja de papel a cuadros')),
    gallery: [
      media('hospitality/misraices-chef', a('Chef at Café Mis Raíces presenting a dish in front of the red logo wall', 'Chef de Café Mis Raíces presentando un plato frente a la pared roja con el logo')),
      media('hospitality/terrace-dining', a('Couple sharing a meal on a sunny terrace', 'Pareja compartiendo una comida en una terraza soleada')),
      media('hospitality/margarita', a('Salt-rimmed margarita held over a table of food', 'Margarita con borde de sal sobre una mesa con comida')),
      media('hospitality/chef-prep', a('Chef in gloves preparing meat in a professional kitchen', 'Chef con guantes preparando carne en una cocina profesional')),
      media('hospitality/pink-cocktail', a('Pink cocktail being garnished', 'Cóctel rosado mientras le añaden la decoración')),
      media('hospitality/grilled-sandwich', a('Stacked grilled cheese sandwiches', 'Sándwiches de queso a la plancha apilados')),
      media('hospitality/coco-can-spread', a('Coco soda can beside fried food', 'Lata de refresco Coco junto a comida frita')),
      media('hospitality/chef-plate', a('Smiling chef holding a plated dish', 'Chef sonriente sosteniendo un plato servido')),
      media('hospitality/reel-misraices', a('Reel still: Mis Raíces owner at the counter', 'Escena de reel: dueño de Mis Raíces en el mostrador')),
      media('hospitality/reel-trompos', a("Reel still: a guest eating at Trompo's", "Escena de reel: un cliente comiendo en Trompo's")),
      media('hospitality/reel-brasas', a('Reel still: meat on the grill at Brasas', 'Escena de reel: carne en la parrilla de Brasas')),
      media('hospitality/reel-los3cuernos', a('Reel still: street outside Los 3 Cuernos on a sunny day', 'Escena de reel: la calle frente a Los 3 Cuernos en un día soleado')),
    ],
    feeds: [
      { handle: site.instagram.misraices, name: 'Café Mis Raíces', image: media('hospitality/feed-misraices', a('Café Mis Raíces Instagram feed', 'Feed de Instagram de Café Mis Raíces')) },
      { handle: site.instagram.pidekeai, name: 'Pidekeai', image: media('hospitality/feed-pidekeai', a('Pidekeai Instagram feed', 'Feed de Instagram de Pidekeai')) },
      { handle: site.instagram.trompos, name: "Trompo's", image: media('hospitality/feed-trompos', a("Trompo's Instagram feed", "Feed de Instagram de Trompo's")) },
    ],
  },
  {
    slug: 'monarca-fitness',
    title: a('Monarca Fitness', 'Monarca Fitness'),
    clients: ['Monarca Fitness'],
    summary: a(
      'A studio’s feed and photography, from the owners to the spin bikes.',
      'El feed y la fotografía de un estudio, desde sus dueños hasta las bicicletas de spinning.',
    ),
    body: a(
      'A fitness brand sells energy and community. We photographed the studio, its owners and its classes, and built a feed with a consistent look that reflects the space: bright, personal and ready to move.',
      'Una marca de fitness vende energía y comunidad. Fotografiamos el estudio, a sus dueños y sus clases, y creamos un feed con una línea visual constante que refleja el espacio: luminoso, cercano y en movimiento.',
    ),
    disciplines: ['social', 'photo'],
    did: [
      a('Social media management', 'Manejo de redes sociales'),
      a('Brand & studio photography', 'Fotografía de marca y del estudio'),
      a('Content strategy', 'Estrategia de contenido'),
    ],
    cover: media('monarca/owners', a('Monarca Fitness owners at the front desk, below the butterfly logo', 'Los dueños de Monarca Fitness en la recepción, bajo el logo de la mariposa')),
    gallery: [
      media('monarca/spin', a('Instructor riding a spin bike', 'Instructora en una bicicleta de spinning')),
      media('monarca/cable-row', a('Athlete training with cable handles', 'Atleta entrenando con agarres de cable')),
    ],
    feeds: [
      { handle: site.instagram.monarca, name: 'Monarca Fitness', image: media('monarca/feed-monarca', a('Monarca Fitness Instagram feed', 'Feed de Instagram de Monarca Fitness')) },
    ],
  },
  {
    slug: 'brand-activations',
    title: a('Brand activations', 'Activaciones de marca'),
    clients: ['Bacardí', "Dewar's"],
    summary: a(
      'Photography for spirits activations and nightlife, from the photo wall to the last pour.',
      'Fotografía para activaciones de licores y vida nocturna, desde la pared de fotos hasta el último trago.',
    ),
    body: a(
      'Activations last one night. The content has to last much longer. We cover the guests, the bartenders and the product in context, so the brand gets imagery it can use for months.',
      'Una activación dura una noche, pero el contenido tiene que durar mucho más. Cubrimos a los invitados, a los bartenders y el producto en su ambiente, para que la marca tenga imágenes que pueda usar por meses.',
    ),
    disciplines: ['photo', 'events'],
    did: [
      a('Event photography', 'Fotografía de eventos'),
      a('Product photography', 'Fotografía de producto'),
      a('Nightlife coverage', 'Cobertura de vida nocturna'),
    ],
    cover: media('activations/bacardi-wall', a('Guest posing at a tropical Bacardí photo wall', 'Invitada posando frente a una pared tropical de Bacardí')),
    gallery: [
      media('activations/dewars-bottle', a("Dewar's bottle next to a cocktail", "Botella de Dewar's junto a un cóctel")),
      media('activations/bartenders', a('Bartenders mixing drinks at the bar', 'Bartenders preparando tragos en la barra')),
      media('activations/bacardi-shaker', a('Bartender shaking a cocktail under the Bacardí sign', 'Bartender batiendo un cóctel bajo el letrero de Bacardí')),
      media('activations/bacardi-cup', a('Bacardí cup being filled', 'Vaso de Bacardí mientras lo sirven')),
      media('activations/club-crowd', a('Crowd under purple club lights', 'Público bajo las luces moradas de un club')),
      media('activations/nightlife-host', a('Host holding a bottle at a nightclub', 'Anfitriona sosteniendo una botella en una discoteca')),
    ],
  },
  {
    slug: 'artists-live',
    title: a('Artists & live shows', 'Artistas y en vivo'),
    clients: [],
    summary: a('Stage and backstage photography for music artists.', 'Fotografía en tarima y tras bastidores para artistas de música.'),
    body: a(
      'Concerts move fast and never repeat. We shoot from the pit, the stage and backstage, capturing the moments artists and their teams need for socials, press and the next tour announcement.',
      'Los conciertos pasan rápido y no se repiten. Fotografiamos desde el foso, la tarima y tras bastidores, capturando los momentos que los artistas y sus equipos necesitan para redes, prensa y el próximo anuncio de gira.',
    ),
    disciplines: ['photo', 'events'],
    did: [a('Concert photography', 'Fotografía de conciertos'), a('Backstage coverage', 'Cobertura tras bastidores'), a('Artist portraits', 'Retratos de artistas')],
    cover: media('artists/white-outfit', a('Singer in white performing under blue stage light', 'Cantante vestido de blanco actuando bajo luz azul')),
    gallery: [
      media('artists/orange-suit', a('Performer in an orange suit on stage', 'Artista con traje anaranjado en tarima')),
      media('artists/red-stage-duo', a('Two performers under red stage lights', 'Dos artistas bajo luces rojas')),
      media('artists/stage-flag', a('Artist with a flag under bright stage lights', 'Artista con una bandera bajo luces brillantes')),
      media('artists/bandana', a('Artist in a red bandana and sunglasses', 'Artista con pañuelo rojo y gafas de sol')),
      media('artists/yellow-hoodie', a('Portrait of an artist in a yellow hoodie', 'Retrato de un artista con sudadera amarilla')),
      media('artists/vip-crowd', a('Crowded VIP area during a show', 'Área VIP llena durante un espectáculo')),
      media('artists/mic-closeup', a('Artist singing into a microphone', 'Artista cantando al micrófono')),
    ],
  },
  {
    slug: 'event-recaps',
    title: a('Event recaps', 'Resúmenes de eventos'),
    clients: ['Jameson', 'Dermablend', "Pudge's Pizza", 'PR Cocktail Week'],
    summary: a('Recap videos and photos for concerts, launches and brand nights.', 'Videos y fotos resumen de conciertos, lanzamientos y noches de marca.'),
    body: a(
      'A good recap makes people who were there relive it, and people who weren’t wish they had been. We plan the coverage, shoot on the night and deliver edits ready to post.',
      'Un buen resumen hace que quien estuvo lo reviva, y que quien no estuvo desee haber ido. Planificamos la cobertura, filmamos esa noche y entregamos ediciones listas para publicar.',
    ),
    disciplines: ['video', 'events'],
    did: [a('Event planning & coverage', 'Planificación y cobertura de eventos'), a('Recap video', 'Video resumen'), a('Event photography', 'Fotografía de eventos')],
    cover: media('events/pudges-night', a("Pudge's Pizza storefront lit up at night", "La fachada de Pudge's Pizza iluminada de noche")),
    gallery: [
      media('events/la-destileria', a('Sign at La Destilería for PR Cocktail Week', 'Letrero en La Destilería durante PR Cocktail Week')),
      media('events/jameson', a('Jameson Irish Whiskey logo', 'Logo de Jameson Irish Whiskey')),
    ],
    events: [
      { name: 'Nio García', venue: 'Coca-Cola Music Hall' },
      { name: 'Rauw Alejandro', venue: 'El Choli' },
      { name: 'PR Cocktail Week', venue: 'La Destilería' },
      { name: 'Jameson' },
      { name: 'Dermablend' },
      { name: "Pudge's Pizza" },
    ],
  },
  {
    slug: 'portraits',
    title: a('Portraits', 'Retratos'),
    clients: [],
    summary: a('Editorial and creative portraits, on location and in studio.', 'Retratos editoriales y creativos, en exteriores y en estudio.'),
    body: a(
      'From a waterfall to the Capitol steps, we direct portraits with a concept behind them: styled, lit and composed to say something about the person in front of the lens.',
      'Desde una cascada hasta las escaleras del Capitolio, dirigimos retratos con un concepto detrás: con estilismo, iluminación y composición que dicen algo de la persona frente al lente.',
    ),
    disciplines: ['photo'],
    did: [a('Creative direction', 'Dirección creativa'), a('Portrait photography', 'Fotografía de retrato'), a('Styling & location scouting', 'Estilismo y búsqueda de locaciones')],
    cover: media('portraits/white-suit', a('Man in a white suit dancing against a white backdrop', 'Hombre con traje blanco bailando frente a un fondo blanco')),
    gallery: [
      media('portraits/scooters', a('Three women posing with scooters in front of a Puerto Rican flag mural', 'Tres mujeres posando con scooters frente a un mural de la bandera de Puerto Rico')),
      media('portraits/heist', a('Figure in a red jumpsuit and mask outside the Capitol', 'Figura con mameluco rojo y máscara frente al Capitolio')),
      media('portraits/waterfall', a('Woman laughing beside a waterfall', 'Mujer riendo junto a una cascada')),
      media('portraits/beard', a('Close portrait of a bearded man', 'Retrato cercano de un hombre con barba')),
      media('portraits/fruit', a('Man with arms crossed surrounded by flying fruit', 'Hombre de brazos cruzados rodeado de frutas en el aire')),
      media('portraits/masks-crowd', a('Woman in a crowd of people wearing paper bags', 'Mujer en medio de personas con bolsas de papel en la cabeza')),
      media('portraits/table-talk', a('Two men talking across a table', 'Dos hombres conversando en una mesa')),
    ],
  },
  {
    slug: 'design',
    title: a('Design', 'Diseño'),
    clients: [],
    summary: a('Billboards, album covers, menus and campaign graphics.', 'Vallas, portadas de álbumes, menús y gráficos de campaña.'),
    body: a(
      'Design is where a brand gets its look. We create identities, social graphics, print and outdoor pieces, from a billboard on the highway to a menu on the counter.',
      'El diseño es donde una marca encuentra su imagen. Creamos identidades, gráficos para redes, piezas impresas y exteriores, desde una valla en la autopista hasta un menú en el mostrador.',
    ),
    disciplines: ['design'],
    did: [a('Brand identity', 'Identidad de marca'), a('Social & campaign graphics', 'Gráficos para redes y campañas'), a('Print & outdoor', 'Impresos y exteriores'), a('Cover art', 'Arte de portadas')],
    cover: media('design/billboard', a('Billboard reading "cobertura en todo Puerto Rico" against a blue sky', 'Valla que dice "cobertura en todo Puerto Rico" contra un cielo azul')),
    gallery: [
      media('design/food-promo', a('Restaurant promo graphic of a woman laughing with a burger', 'Gráfico promocional de restaurante con una mujer riendo con una hamburguesa')),
      media('design/midnight-crisis', a('"Midnight Crisis" cover art with a neon city', 'Arte de portada "Midnight Crisis" con una ciudad de neón')),
      media('design/until-i-met-you', a('"Until I Met You" release banner', 'Banner de lanzamiento de "Until I Met You"')),
      media('design/barking-lounge', a('The Barking Lounge pet hotel banner', 'Banner del hotel de mascotas The Barking Lounge')),
      media('design/menu-flyers', a('Set of restaurant menu flyers', 'Serie de flyers de menú para restaurante')),
    ],
  },
];

export const nextProject = (slug: string): Project => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

/** Tiles for the home "work wall": every image across projects, interleaved for variety. */
