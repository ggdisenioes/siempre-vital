import { Category, ContentItem, User } from './types';

export const CATEGORIES: Category[] = [
  { id: 'c1', name: 'Dietas', slug: 'dietas', imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop' },
  { id: 'c2', name: 'Ejercicios', slug: 'ejercicios', imageUrl: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2070&auto=format&fit=crop' },
  { id: 'c3', name: 'Prevención', slug: 'prevencion', imageUrl: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2070&auto=format&fit=crop' },
  { id: 'c4', name: 'Cocina Saludable', slug: 'cocina', imageUrl: 'https://images.unsplash.com/photo-1556910103-1c02745a30bf?q=80&w=2070&auto=format&fit=crop' },
];

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: '1',
    title: 'Dieta & Salud: Vientre Plano',
    slug: 'dieta-salud-vientre-plano',
    type: 'MAGAZINE',
    description: 'Todo lo que tienes que hacer para evitar la hinchazón abdominal.',
    fullDescription: 'Descubre los alimentos que desinflaman, la dieta purificadora y los ejercicios clave para sentirte liviana. Una guía completa para recuperar tu bienestar digestivo.',
    coverUrl: 'https://m.media-amazon.com/images/I/51sw5k5yQHL.jpg',
    pageCount: 24,
    categoryIds: ['c1', 'c3'],
    isFeatured: true,
    publishedAt: '2023-10-01',
    pdfStorageKey: 'secure/1/full.pdf',
    previewStorageKey: 'public/1/preview',
  },
  {
    id: '2',
    title: 'Vida Saludable: Ajo y Cebolla',
    slug: 'vida-saludable-ajo-cebolla',
    type: 'MAGAZINE',
    description: 'Las virtudes medicinales y el poder curativo de la naturaleza.',
    fullDescription: 'Mejoran la piel, purifican el sistema digestivo y adelgazan. Aprende a utilizar estos ingredientes básicos en tu terapia de salud diaria.',
    coverUrl: 'https://m.media-amazon.com/images/I/51w7gY1tJ+L.jpg',
    pageCount: 30,
    categoryIds: ['c1', 'c4'],
    isFeatured: true,
    publishedAt: '2023-11-15',
    pdfStorageKey: 'secure/2/full.pdf',
    previewStorageKey: 'public/2/preview',
  },
  {
    id: '3',
    title: 'Guía Práctica de Maternidad',
    slug: 'guia-maternidad',
    type: 'BOOK',
    description: 'Todo lo que hay que saber de la gestación y el embarazo.',
    fullDescription: 'En la dulce espera, surgen muchas dudas. Esta guía responde a los temores más comunes y ofrece consejos para facilitar el embarazo de manera natural.',
    coverUrl: 'https://m.media-amazon.com/images/I/51t0v-vV7PL.jpg',
    pageCount: 120,
    categoryIds: ['c3'],
    isFeatured: false,
    publishedAt: '2023-09-20',
    pdfStorageKey: 'secure/3/full.pdf',
    previewStorageKey: 'public/3/preview',
  },
  {
    id: '4',
    title: 'PsicoActual: Autoestima',
    slug: 'psico-actual-autoestima',
    type: 'MAGAZINE',
    description: 'La importancia de tener buena autoestima y reducir el estrés.',
    fullDescription: 'Tips y consejos para reducir el estrés. El buen humor como gran ayuda para sentirnos mejor. Edición coleccionable.',
    coverUrl: 'https://m.media-amazon.com/images/I/51r2F2p+kFL.jpg',
    pageCount: 18,
    categoryIds: ['c3'],
    isFeatured: true,
    publishedAt: '2023-12-05',
    pdfStorageKey: 'secure/4/full.pdf',
    previewStorageKey: 'public/4/preview',
  },
  {
    id: '5',
    title: 'Yoga en Casa',
    slug: 'yoga-en-casa',
    type: 'EDITION',
    description: 'Posturas básicas para principiantes.',
    fullDescription: 'Inicia tu camino en el yoga sin salir de casa. Rutinas de 15 minutos para energizar tu mañana.',
    coverUrl: 'https://m.media-amazon.com/images/I/51a3b5c7d9L.jpg',
    pageCount: 45,
    categoryIds: ['c2'],
    isFeatured: false,
    publishedAt: '2024-01-10',
    pdfStorageKey: 'secure/5/full.pdf',
    previewStorageKey: 'public/5/preview',
  },
  {
    id: '6',
    title: 'Batidos Detox',
    slug: 'batidos-detox',
    type: 'BOOK',
    description: '100 recetas de batidos para limpiar tu organismo.',
    fullDescription: 'Recetas deliciosas y fáciles de preparar para desintoxicar tu cuerpo después de las fiestas.',
    coverUrl: 'https://m.media-amazon.com/images/I/61kRkfsS-uL.jpg',
    pageCount: 80,
    categoryIds: ['c1', 'c4'],
    isFeatured: true,
    publishedAt: '2024-02-01',
    pdfStorageKey: 'secure/6/full.pdf',
    previewStorageKey: 'public/6/preview',
  }
];

export const MOCK_BLOG_POSTS = [
  {
    id: 'b1',
    title: 'Cómo los medicamentos contra la obesidad cambiarán nuestra relación con la comida',
    date: 'diciembre 5, 2024',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'b2',
    title: 'El frío no siempre es la mejor opción: 5 alimentos que no se deberían guardar en la heladera',
    date: 'diciembre 5, 2024',
    image: 'https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'b3',
    title: 'Fibrilación auricular: cómo detectarla a tiempo para disminuir los riesgos',
    date: 'octubre 8, 2024',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'b4',
    title: 'Los líderes mundiales se comprometen a tomar medidas decisivas',
    date: 'octubre 8, 2024',
    image: 'https://images.unsplash.com/photo-1521791136064-798591d72485?q=80&w=2069&auto=format&fit=crop'
  }
];

export const MOCK_USERS: User[] = [
  { id: 'u1', email: 'admin@siemprevital.com', name: 'Super Admin', role: 'ADMIN', subscriptionStatus: 'ACTIVE' },
  { id: 'u2', email: 'manager@siemprevital.com', name: 'Content Manager', role: 'MANAGER', subscriptionStatus: 'ACTIVE' },
  { id: 'u3', email: 'cliente@gmail.com', name: 'Maria Perez', role: 'CLIENT', subscriptionStatus: 'ACTIVE', nextChargeDate: '2024-06-01' },
  { id: 'u4', email: 'vencido@gmail.com', name: 'Juan Vencido', role: 'CLIENT', subscriptionStatus: 'PAST_DUE' },
];