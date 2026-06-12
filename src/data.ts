import { Pizza, PromoCard, Review, FAQItem } from './types';

export const POPULAR_PIZZAS: Pizza[] = [
  {
    id: 'pepperoni',
    name: 'Pepperoni Classica',
    description: 'Doble de pepperoni americano premium, mozzarella fundida de alta calidad y nuestra salsa exclusiva de tomate italiano.',
    basePrice: 9.95,
    image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=500&q=80',
    rating: 4.9,
    tags: ['Más Vendida', 'Favorita'],
    ingredients: ['Salsa de Tomate', 'Doble Mozzarella', 'Pepperoni']
  },
  {
    id: 'cuatro-quesos',
    name: 'Cinco Quesos Gourmet',
    description: 'Una mezcla divina de queso azul danés, gouda suave, cheddar ahumado, parmesano curado y base de mozzarella cremosa.',
    basePrice: 11.95,
    image: 'https://images.unsplash.com/photo-1573821663912-569905455b1c?auto=format&fit=crop&w=500&q=80',
    rating: 4.8,
    tags: ['Gourmet', 'Clásica'],
    ingredients: ['Salsa de Tomate', 'Mozzarella', 'Queso Azul', 'Gouda', 'Cheddar', 'Parmesano']
  },
  {
    id: 'carbonara',
    name: 'Carbonara Deluxe',
    description: 'Salsa blanca suave, bacon ahumado crujiente, cebolla dulce picada y champiñones laminados frescos con topping de parmesano.',
    basePrice: 10.95,
    image: 'https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?auto=format&fit=crop&w=500&q=80',
    rating: 4.7,
    tags: ['Receta Italiana', 'Premium'],
    ingredients: ['Crema de Leche', 'Mozzarella', 'Bacon Crujiente', 'Cebolla', 'Champiñones Frescos']
  },
  {
    id: 'barbacoa',
    name: 'Barbacoa BBQ Pulled Beef',
    description: 'Carne de vacuno jugosa cocinada a fuego lento, bacon seleccionado, cebolla y salsa BBQ original americana caramelizada.',
    basePrice: 11.50,
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?auto=format&fit=crop&w=500&q=80',
    rating: 4.9,
    tags: ['Salsa BBQ', 'Para Carnívoros'],
    ingredients: ['Salsa Barbacoa', 'Mozzarella', 'Carne Deshilachada', 'Bacon', 'Cebolla']
  },
  {
    id: 'vegetariana',
    name: 'Vegetariana Huerto Fresh',
    description: 'Pimientos verdes y rojos asados, aceitunas negras deshuesadas, cebolla morada, champiñones frescos y tomates cherry ecológicos.',
    basePrice: 9.95,
    image: 'https://images.unsplash.com/photo-1571066811602-71683a3f680d?auto=format&fit=crop&w=500&q=80',
    rating: 4.7,
    tags: ['Saludable', 'Fresh'],
    ingredients: ['Salsa de Tomate', 'Mozzarella', 'Champiñón', 'Cebolla Morada', 'Pimiento Verde', 'Aceituna Negra', 'Tomate Cherry']
  }
];

export const PROMO_OFFERS: PromoCard[] = [
  {
    id: 'promo-2x1',
    title: '🔥 Super 2x1 Martes',
    description: 'Pide 2 pizzas medianas o familiares y paga solo 1. Válido para reparto a domicilio y recoger.',
    badge: 'OFERTA FLASH',
    originalPrice: 23.90,
    currentPrice: 11.95,
    pizzaId: 'pepperoni',
    image: 'https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'promo-combo',
    title: '🍕 Familiar + Bebida Especial',
    description: 'Una Pizza Familiar (cualquier especialidad) + Refresco de 1.5L + Ensalada o Pan de Ajo de entrante.',
    badge: 'COMBO REY',
    originalPrice: 28.50,
    currentPrice: 17.90,
    pizzaId: 'barbacoa',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=500&q=80'
  },
  {
    id: 'promo-gratis',
    title: '🚀 Envío Totalmente Gratis',
    description: 'Ahórrate los gastos de envío en pedidos superiores a 15€ utilizando el código GRATIS15.',
    badge: 'AHORRO EXTRA',
    originalPrice: 3.50,
    currentPrice: 0.00,
    image: 'https://images.unsplash.com/photo-1616644978596-f942f6fb39e7?auto=format&fit=crop&w=500&q=80'
  }
];

export const SOCIAL_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: 'Carlos Mendoza',
    rating: 5,
    comment: 'Impresionante. Pedí por la web y la pizza llegó en 21 minutos, crujiente, caliente y el queso se estiraba una barbaridad. El creador interactivo es super cómodo.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
    platform: 'Google',
    verified: true
  },
  {
    id: 'rev-2',
    name: 'Sofía Guerrero',
    rating: 5,
    comment: 'La pizza Carbonara Deluxe está espectacular. Aproveché la oferta de 2x1 y cenamos toda la familia por un precio genial. La entrega se realiza de forma muy rápida y segura.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
    platform: 'Trustpilot',
    verified: true
  },
  {
    id: 'rev-3',
    name: 'Mateo Ortega',
    rating: 4,
    comment: 'Soy muy exigente con la masa fina. La de Vale\'s Pizza está super conseguida. Además en mi última entrega tardaban 5 min más de la cuenta y me compensaron con descuento para la próxima.',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=120&q=80',
    platform: 'App Store',
    verified: true
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Cuánto tiempo aproximado tarda la entrega a domicilio?',
    answer: 'Nuestra promesa de oro es que tu pizza llegará en menos de 30 minutos desde la confirmación de la orden. En promedio logramos entregar en 22 minutos gracias a nuestro sistema de horneado ultra-rápido y optimización de rutas.'
  },
  {
    id: 'faq-2',
    question: '¿Qué coste tiene el envío?',
    answer: 'El coste de envío estándar es de solo 1.95€. No obstante, si tu pedido supera los de 15€, el envío es 100% gratuito utilizando el cupón en pantalla o directamente añadiéndolo desde nuestra sección de Promociones.'
  },
  {
    id: 'faq-3',
    question: '¿Qué métodos de pago son admitidos?',
    answer: 'Aceptamos pagos directos y 100% seguros mediante Tarjeta de Crédito/Débito (Visa, Mastercard, AMEX), Apple Pay, Google Pay, PayPal, y también pago en efectivo o con datáfono en tu domicilio en el momento de la entrega.'
  },
  {
    id: 'faq-4',
    question: '¿Puedo programar una entrega para más tarde?',
    answer: '¡Por supuesto! Durante el proceso de confirmación de pedido, puedes elegir entre entrega inmediata (ASAP) o programar la fecha y hora exacta (con intervalos de 15 minutos) que más te convenga para ese mismo día.'
  }
];
