// Contenido SEO por página: title, meta description, eyebrow y H1, en ES y EN.
// Estos textos son la arquitectura de keywords concreta. El cuerpo de cada página
// se completa en las siguientes fases; los títulos/meta/H1 ya están listos para indexar.

import type { Lang } from './routes';

interface PageCopy {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
}

type ContentMap = Record<string, Record<Lang, PageCopy>>;

export const content: ContentMap = {
  home: {
    es: {
      title: 'Sul Mineira | Despachante de Aduana y Comercio Exterior',
      description: 'Despachantes de aduana con más de 40 años de experiencia. Exportación de vino, aceite de oliva y frutas secas, logística internacional y comercialización desde Mendoza al mundo.',
      eyebrow: 'Comercio exterior · Desde 1980',
      h1: 'Más de 40 años llevando los productos de la región al mundo',
      intro: 'Despachantes de aduana, agentes de transporte y comercializadores. Resolvemos la operación de punta a punta: del trámite aduanero al flete internacional.',
    },
    en: {
      title: 'Sul Mineira | Customs Broker & International Trade',
      description: 'Customs brokers with over 40 years of experience. Export of wine, olive oil and dried fruits, international logistics and commercialization from Argentina to the world.',
      eyebrow: 'International trade · Since 1980',
      h1: 'Over 40 years bringing the region\u2019s products to the world',
      intro: 'Customs brokers, freight agents and trade specialists. We handle the full operation: from customs clearance to international freight.',
    },
  },
  empresa: {
    es: {
      title: 'Empresa | 40 años en comercio exterior — Sul Mineira',
      description: 'Conocé Sul Mineira: más de 40 años como despachantes de aduana y especialistas en comercio internacional, con oficinas en Argentina, Chile y Rusia.',
      eyebrow: 'Quiénes somos',
      h1: 'Cuatro décadas de experiencia en comercio internacional',
      intro: 'Brindamos servicios integrales de comercio exterior para industrias regionales, con el respaldo de un equipo que conoce cada negocio.',
    },
    en: {
      title: 'Company | 40 years in international trade — Sul Mineira',
      description: 'About Sul Mineira: over 40 years as customs brokers and international trade specialists, with offices in Argentina, Chile and Russia.',
      eyebrow: 'About us',
      h1: 'Four decades of experience in international trade',
      intro: 'We provide end-to-end foreign trade services for regional industries, backed by a team that knows every business.',
    },
  },
  servicios: {
    es: {
      title: 'Servicios de Comercio Exterior y Aduana | Sul Mineira',
      description: 'Despacho aduanero, logística internacional y comercialización. Una propuesta integral para importar y exportar sin complicaciones.',
      eyebrow: 'Servicios',
      h1: 'Servicios integrales de comercio exterior',
      intro: 'Cubrimos cada etapa de la operación internacional con un solo socio responsable.',
    },
    en: {
      title: 'Foreign Trade & Customs Services | Sul Mineira',
      description: 'Customs brokerage, international logistics and commercialization. An end-to-end solution to import and export without friction.',
      eyebrow: 'Services',
      h1: 'End-to-end foreign trade services',
      intro: 'We cover every stage of the international operation with a single accountable partner.',
    },
  },
  'servicios.despacho': {
    es: {
      title: 'Despacho Aduanero | Trámites de Importación y Exportación',
      description: 'Gestionamos todos los trámites aduaneros de importación y exportación: clasificación, inscripciones, autorizaciones y liberación de mercadería.',
      eyebrow: 'Servicio',
      h1: 'Despacho aduanero de importación y exportación',
      intro: 'Nos ocupamos de todo el proceso administrativo y documental ante la aduana, con la precisión que cada operación necesita.',
    },
    en: {
      title: 'Customs Brokerage | Import & Export Clearance',
      description: 'We manage all import and export customs procedures: classification, registrations, authorizations and cargo release.',
      eyebrow: 'Service',
      h1: 'Import and export customs clearance',
      intro: 'We handle the full administrative and documentary process before customs, with the precision each operation requires.',
    },
  },
  'servicios.logistica': {
    es: {
      title: 'Logística Internacional y Transporte | Sul Mineira',
      description: 'Logística integral y transporte internacional: coordinamos cargas, fletes y envíos para que tu mercadería llegue a destino en tiempo y forma.',
      eyebrow: 'Servicio',
      h1: 'Logística internacional y flete',
      intro: 'Del proceso administrativo al flete internacional: coordinamos la cadena completa de tu operación.',
    },
    en: {
      title: 'International Logistics & Freight | Sul Mineira',
      description: 'Integral logistics and international freight: we coordinate cargo, shipping and deliveries so your goods arrive on time.',
      eyebrow: 'Service',
      h1: 'International logistics and freight',
      intro: 'From paperwork to international freight, we coordinate the full chain of your operation.',
    },
  },
  'servicios.comercializacion': {
    es: {
      title: 'Comercialización y Brokerage Internacional | Sul Mineira',
      description: 'Brokers de vino a granel, embotellado y mosto concentrado. Conectamos productores con compradores en mercados de todo el mundo.',
      eyebrow: 'Servicio',
      h1: 'Comercialización y brokerage',
      intro: 'Hacemos crecer tu negocio a través de nuestra red internacional de ventas, generando vínculos a largo plazo entre productores y compradores.',
    },
    en: {
      title: 'Commercialization & International Brokerage | Sul Mineira',
      description: 'Brokers of bulk wine, bottled wine and concentrated grape must. We connect producers with buyers in markets worldwide.',
      eyebrow: 'Service',
      h1: 'Commercialization and brokerage',
      intro: 'We grow your business through our international sales network, building long-term relationships between producers and buyers.',
    },
  },
  exportacion: {
    es: {
      title: 'Exportación de Productos Regionales | Sul Mineira',
      description: 'Exportamos vino, mosto, aceite de oliva, frutas secas y agroindustria desde Argentina al mundo, con todos los trámites aduaneros incluidos.',
      eyebrow: 'Exportación',
      h1: 'Exportamos los productos de la región al mundo',
      intro: 'Cada producto tiene sus requerimientos. Trabajamos de forma personalizada con cada productor siguiendo los estándares internacionales.',
    },
    en: {
      title: 'Export of Regional Products | Sul Mineira',
      description: 'We export wine, must, olive oil, dried fruits and agribusiness goods from Argentina to the world, with all customs procedures included.',
      eyebrow: 'Export',
      h1: 'We export the region\u2019s products to the world',
      intro: 'Every product has its own requirements. We work hand in hand with each producer to international standards.',
    },
  },
  'exportacion.vino': {
    es: {
      title: 'Exportación de Vino a Granel y Mosto Concentrado | Sul Mineira',
      description: 'Especialistas en exportación de vino a granel, embotellado y mosto concentrado de uva. Despacho aduanero y logística para bodegas y productores.',
      eyebrow: 'Exportación · Vitivinicultura',
      h1: 'Exportación de vino a granel y mosto concentrado',
      intro: 'Exportamos vinos a granel, embotellados y mosto concentrado de uva de Argentina al mundo, con trayectoria comprobada en el sector.',
    },
    en: {
      title: 'Bulk Wine & Concentrated Grape Must Export | Sul Mineira',
      description: 'Specialists in bulk wine, bottled wine and concentrated grape must export. Customs clearance and logistics for wineries and producers.',
      eyebrow: 'Export · Wine industry',
      h1: 'Bulk wine and concentrated grape must export',
      intro: 'We export bulk wine, bottled wine and concentrated grape must from Argentina to the world, with a proven track record in the sector.',
    },
  },
  'exportacion.aceite': {
    es: {
      title: 'Exportación de Aceite de Oliva y Aceitunas | Sul Mineira',
      description: 'Pioneros desde hace 25 años en la exportación de aceite de oliva, aceitunas y derivados de la industria olivícola desde Argentina al mundo.',
      eyebrow: 'Exportación · Olivícola',
      h1: 'Exportación de aceite de oliva y aceitunas',
      intro: 'Somos pioneros en la exportación de los productos derivados de la industria olivícola, con un servicio de punta a punta.',
    },
    en: {
      title: 'Olive Oil & Olives Export | Sul Mineira',
      description: 'Pioneers for 25 years in the export of olive oil, olives and olive-industry products from Argentina to the world.',
      eyebrow: 'Export · Olive industry',
      h1: 'Olive oil and olives export',
      intro: 'We are pioneers in exporting olive-industry products, with end-to-end service.',
    },
  },
  'exportacion.frutas': {
    es: {
      title: 'Exportación de Frutas Secas y Desecadas | Sul Mineira',
      description: 'Acompañamos de punta a punta la exportación de frutas secas y desecadas de calidad, un sector en el que Argentina es líder.',
      eyebrow: 'Exportación · Fruta desecada',
      h1: 'Exportación de frutas secas y desecadas',
      intro: 'Argentina es líder en la exportación de frutas secas de calidad y acompañamos ese proceso de principio a fin.',
    },
    en: {
      title: 'Dried Fruits & Nuts Export | Sul Mineira',
      description: 'We support end-to-end the export of quality dried fruits and nuts, a sector where Argentina is a leader.',
      eyebrow: 'Export · Dried fruit',
      h1: 'Dried fruits and nuts export',
      intro: 'Argentina is a leader in quality dried fruit exports, and we support that process from start to finish.',
    },
  },
  'exportacion.agro': {
    es: {
      title: 'Importación y Exportación de Agroindustria y Maquinaria',
      description: 'Gestionamos la importación y exportación de maquinaria e insumos para la industria del agro, según los requerimientos de cada cliente.',
      eyebrow: 'Exportación · Agroindustria',
      h1: 'Agroindustria, maquinaria e insumos',
      intro: 'Resolvemos la importación y exportación de maquinaria e insumos clave para las regiones productoras de todo el mundo.',
    },
    en: {
      title: 'Agribusiness & Machinery Import and Export | Sul Mineira',
      description: 'We manage the import and export of machinery and supplies for the agricultural industry, tailored to each client\u2019s requirements.',
      eyebrow: 'Export · Agribusiness',
      h1: 'Agribusiness, machinery and supplies',
      intro: 'We handle the import and export of key machinery and supplies for producing regions worldwide.',
    },
  },
  despachante: {
    es: {
      title: 'Despachante de Aduana en Argentina | Sul Mineira',
      description: 'Despachantes de aduana matriculados con más de 40 años de experiencia. Oficinas en Mendoza, San Juan, La Rioja y Buenos Aires.',
      eyebrow: 'Despachante de aduana',
      h1: 'Despachante de aduana en Argentina',
      intro: 'Te acompañamos en cada trámite aduanero con presencia real en las principales regiones productoras del país.',
    },
    en: {
      title: 'Customs Broker in Argentina | Sul Mineira',
      description: 'Licensed customs brokers with over 40 years of experience. Offices in Mendoza, San Juan, La Rioja and Buenos Aires.',
      eyebrow: 'Customs broker',
      h1: 'Customs broker in Argentina',
      intro: 'We support you in every customs procedure with real presence across the country\u2019s main producing regions.',
    },
  },
  'despachante.mendoza': {
    es: {
      title: 'Despachante de Aduana en Mendoza | Sul Mineira',
      description: 'Despachante de aduana en Mendoza con casa central en Bº Bombal. Más de 40 años gestionando importaciones y exportaciones de la región.',
      eyebrow: 'Despachante de aduana · Mendoza',
      h1: 'Despachante de aduana en Mendoza',
      intro: 'Nuestra casa central está en Mendoza. Desde acá coordinamos las operaciones de comercio exterior de toda la región de Cuyo.',
    },
    en: {
      title: 'Customs Broker in Mendoza | Sul Mineira',
      description: 'Customs broker in Mendoza, headquartered in Bº Bombal. Over 40 years handling the region\u2019s imports and exports.',
      eyebrow: 'Customs broker · Mendoza',
      h1: 'Customs broker in Mendoza',
      intro: 'Our headquarters are in Mendoza. From here we coordinate foreign trade operations across the Cuyo region.',
    },
  },
  'despachante.sanjuan': {
    es: {
      title: 'Despachante de Aduana en San Juan | Sul Mineira',
      description: 'Despachante de aduana en San Juan. Gestionamos los trámites de importación y exportación de productores e industrias sanjuaninas.',
      eyebrow: 'Despachante de aduana · San Juan',
      h1: 'Despachante de aduana en San Juan',
      intro: 'Acompañamos a productores e industrias de San Juan en sus operaciones de comercio exterior.',
    },
    en: {
      title: 'Customs Broker in San Juan | Sul Mineira',
      description: 'Customs broker in San Juan. We manage import and export procedures for San Juan producers and industries.',
      eyebrow: 'Customs broker · San Juan',
      h1: 'Customs broker in San Juan',
      intro: 'We support San Juan producers and industries in their foreign trade operations.',
    },
  },
  'despachante.larioja': {
    es: {
      title: 'Despachante de Aduana en La Rioja | Sul Mineira',
      description: 'Despachante de aduana en La Rioja con oficina propia. Trámites de importación y exportación para la industria regional.',
      eyebrow: 'Despachante de aduana · La Rioja',
      h1: 'Despachante de aduana en La Rioja',
      intro: 'Contamos con oficina propia en La Rioja para gestionar las operaciones de comercio exterior de la provincia.',
    },
    en: {
      title: 'Customs Broker in La Rioja | Sul Mineira',
      description: 'Customs broker in La Rioja with its own office. Import and export procedures for the regional industry.',
      eyebrow: 'Customs broker · La Rioja',
      h1: 'Customs broker in La Rioja',
      intro: 'We have our own office in La Rioja to manage the province\u2019s foreign trade operations.',
    },
  },
  'despachante.bsas': {
    es: {
      title: 'Despachante de Aduana en Buenos Aires | Sul Mineira',
      description: 'Despachante de aduana en Buenos Aires. Operamos en los principales puntos de entrada y salida del comercio exterior argentino.',
      eyebrow: 'Despachante de aduana · Buenos Aires',
      h1: 'Despachante de aduana en Buenos Aires',
      intro: 'Operamos en los principales puertos y puntos aduaneros de Buenos Aires, el mayor nodo del comercio exterior del país.',
    },
    en: {
      title: 'Customs Broker in Buenos Aires | Sul Mineira',
      description: 'Customs broker in Buenos Aires. We operate at the main entry and exit points of Argentine foreign trade.',
      eyebrow: 'Customs broker · Buenos Aires',
      h1: 'Customs broker in Buenos Aires',
      intro: 'We operate at the main ports and customs points of Buenos Aires, the country\u2019s largest foreign trade hub.',
    },
  },
  contacto: {
    es: {
      title: 'Contacto | Sul Mineira — Comercio Exterior',
      description: 'Contactá a Sul Mineira. Oficinas en Mendoza, San Juan, La Rioja, Buenos Aires, Chile y Rusia a disposición para asesorarte.',
      eyebrow: 'Contacto',
      h1: 'Hablemos de tu operación',
      intro: 'Nuestros colaboradores en Argentina, Chile y Rusia están a disposición para responder tus consultas.',
    },
    en: {
      title: 'Contact | Sul Mineira — International Trade',
      description: 'Contact Sul Mineira. Offices in Mendoza, San Juan, La Rioja, Buenos Aires, Chile and Russia ready to assist you.',
      eyebrow: 'Contact',
      h1: 'Let\u2019s talk about your operation',
      intro: 'Our teams in Argentina, Chile and Russia are ready to answer your questions.',
    },
  },
  blog: {
    es: {
      title: 'Blog de Comercio Exterior y Aduana | Sul Mineira',
      description: 'Novedades, guías y análisis sobre comercio exterior, despacho aduanero, exportación e importación en Argentina.',
      eyebrow: 'Blog',
      h1: 'Comercio exterior, en claro',
      intro: 'Guías y novedades sobre exportación, importación y trámites aduaneros.',
    },
    en: {
      title: 'Foreign Trade & Customs Blog | Sul Mineira',
      description: 'News, guides and analysis on foreign trade, customs brokerage, export and import in Argentina.',
      eyebrow: 'Blog',
      h1: 'Foreign trade, made clear',
      intro: 'Guides and news on export, import and customs procedures.',
    },
  },
};

export function getCopy(key: string, lang: Lang): PageCopy {
  const entry = content[key];
  if (!entry) {
    throw new Error(`Falta contenido SEO para la clave: ${key}`);
  }
  return entry[lang];
}
