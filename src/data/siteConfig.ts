export const siteConfig = {
  name: 'TecnoLab Mendoza',
  description:
    'Servicio técnico Apple especializado. Reparación de iPhone, Mac, iPad y Apple Watch, y venta de productos. Dos sucursales en Mendoza.',
  phone: '+54 261 469-9026',
  email: 'contacto@tecnolabmza.com',
  whatsapp: '5492614699026',
  addresses: [
    {
      name: 'Sucursal Dorrego',
      address: 'Moldes 635, Dorrego, Guaymallén',
      mapsUrl:
        'https://www.google.com/maps/place/TecnoLab+Suc.+Dorrego/@-32.9132971,-68.8322202,17z',
    },
    {
      name: 'Sucursal Challao',
      address: 'Av. Champagnat, Complejo Lomas',
      mapsUrl:
        'https://www.google.com/maps/place/Lomas+Plaza+Comercial/@-32.8714403,-68.8816322,17z',
    },
  ],
  schedule: 'Lunes a Sábado de 9:00 a 19:00',
  social: {
    instagram: 'https://www.instagram.com/tecnolabmza',
  },
  rating: {
    average: 4.8,
    count: 127,
  },
};

export const whatsappMessages = {
  hero: '¡Hola! Vi su sitio web y me interesa el servicio técnico Apple.',
  services: '¡Hola! Quiero saber más sobre los servicios de reparación.',
  products: '¡Hola! Me interesan los productos Apple que ofrecen.',
  contact: '¡Hola! Tengo una consulta sobre sus servicios.',
  final: '¡Hola! Quiero coordinar una reparación.',
};

export function getWhatsAppLink(message: string): string {
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.whatsapp}?text=${encodedMessage}`;
}
