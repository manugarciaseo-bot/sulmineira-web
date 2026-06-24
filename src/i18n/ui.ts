import type { Lang } from './routes';

export const ui = {
  es: {
    nav: {
      empresa: 'Empresa',
      servicios: 'Servicios',
      exportacion: 'Exportación',
      despachante: 'Despachante de aduana',
      blog: 'Blog',
      contacto: 'Contacto',
    },
    cta: 'Contactanos',
    whatsapp: 'Escribinos por WhatsApp',
    langSwitch: 'EN',
    footer: {
      offices: 'Oficinas y corresponsales',
      contact: 'Contacto',
      hq: 'Casa central',
      rights: 'Todos los derechos reservados.',
      tagline: 'Despachantes de aduana y comercio exterior desde 1980.',
    },
    skip: 'Saltar al contenido',
  },
  en: {
    nav: {
      empresa: 'Company',
      servicios: 'Services',
      exportacion: 'Export',
      despachante: 'Customs broker',
      blog: 'Blog',
      contacto: 'Contact',
    },
    cta: 'Get in touch',
    whatsapp: 'Message us on WhatsApp',
    langSwitch: 'ES',
    footer: {
      offices: 'Offices and correspondents',
      contact: 'Contact',
      hq: 'Headquarters',
      rights: 'All rights reserved.',
      tagline: 'Customs brokers and international trade since 1980.',
    },
    skip: 'Skip to content',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
