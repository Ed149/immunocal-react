// Datos del consultor: cambia aquí nombre, teléfono o enlaces y se actualiza todo el sitio.
export const SITE = {
  consultant: 'Jesus Vazquez',
  role: 'Consultor Independiente Immunotec',
  phone: '528911230872', // formato internacional sin "+" ni espacios (para wa.me y tel:)
  phoneDisplay: '+52 891 123 0872',
  email: 'inmunocaljvs@gmail.com',
  shopUrl: 'https://www.immunotec.com/JesusVazquez21/enrollment/packs', // tienda personal del consultor
  officialUrl: 'https://www.immunotec.com/es-MX/jesusvazquez21', // sitio oficial de Immunotec con el código de Jesus
  officialLabel: 'immunotec.com/es-MX/jesusvazquez21',
  testimonialsUrl: 'https://www.immunotec.com/es-MX/testimonial',
};

export const initial = SITE.consultant.charAt(0).toUpperCase();
export const firstName = SITE.consultant.split(' ')[0];

export const waLink = (message) =>
  `https://wa.me/${SITE.phone}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:+${SITE.phone}`;

export const mailLink = `mailto:${SITE.email}`;

export const NAV_LINKS = [
  { href: '#glutation', label: 'Glutatión' },
  { href: '#productos', label: 'Productos' },
  { href: '#comparar', label: 'Comparar' },
  { href: '#testimonios', label: 'Testimonios' },
  { href: '#faq', label: 'Preguntas' },
];
