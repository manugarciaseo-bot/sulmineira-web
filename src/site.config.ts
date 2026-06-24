// Datos centrales del negocio. Fuente única de verdad para Schema, footer y contacto.
// NOTA: verificar con Gisela los emails (el sitio viejo tenía inconsistencias .ar / .com.ar).

export const SITE_URL = 'https://sulmineira.com.ar';

export const business = {
  legalName: 'Sul Mineira S.A.',
  name: 'Sul Mineira',
  foundedYear: 1980, // 40+ años de trayectoria. Ajustar al año real exacto si difiere.
  linkedin: 'https://www.linkedin.com/company/sulmineira',
  whatsapp: '5492616407876',
  whatsappAlt: '5492616407862',
  email: 'giselah@sulmineira.ar', // verificar
  hq: {
    street: 'Serú 251, Bº Bombal',
    city: 'Mendoza',
    region: 'Mendoza',
    postalCode: 'M5500FNE',
    country: 'AR',
    phones: ['+542614248111', '+542614247404', '+542614247110'],
  },
};

export const offices = [
  {
    key: 'mendoza',
    name: 'Mendoza',
    role: 'Casa central',
    address: 'Serú 251, Bº Bombal (M5500FNE)',
    phones: ['(54 0261) 424 8111', '(54 0261) 424 7404', '(54 0261) 424 7110'],
  },
  {
    key: 'buenos-aires',
    name: 'Buenos Aires',
    contact: 'Gisela Herrera',
    phones: ['(54 0261) 424 7110', '(54 0261) 424 8111'],
  },
  {
    key: 'san-juan',
    name: 'San Juan',
    contact: 'Julio Blanc',
    phones: ['(54 0261) 424 7110', '(54 0261) 424 8111'],
  },
  {
    key: 'la-rioja',
    name: 'La Rioja',
    contact: 'Cristian Ulloque',
    address: 'Prof. Abraham Herrera s/n, Bº Jardín Norte (CP 5300)',
    phones: ['(54 0380) 446 0252', '(54 9 0380) 154 535317'],
  },
  {
    key: 'santiago',
    name: 'Santiago, Chile',
    contact: 'Mario Bartolucci',
  },
  {
    key: 'moscu',
    name: 'Moscú, Rusia',
  },
];
