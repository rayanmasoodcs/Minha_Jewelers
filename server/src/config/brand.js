/**
 * Single source of truth for brand configuration in backend.
 * Synced with PRD and frontend specs.
 */
export const BRAND = {
  name: 'Minha Jewellers',
  shortName: 'Minha',
  tagline: 'Pieces you’ll reach for every morning.',
  currency: 'PKR',
  
  shipping: {
    standardFee: 250, // flat delivery charge on every order
    expressFee: 450,
    estimatedDays: '2 - 4 business days',
    codAvailable: true,
  },

  pricing: {
    boxPrice: 250, // optional jewelry box, charged per piece
    gstPercent: 4, // GST applied on goods (items + boxes, after discounts)
  },

  contact: {
    phone: '+92 370 4464619',
    displayPhone: '+92 370 4464619',
    whatsapp: '923704464619',
    email: 'minhajewellers@gmail.com',
    ordersEmail: 'minhajewellers@gmail.com',
    address: 'Studio 14, M.M. Alam Road, Gulberg III, Lahore, Pakistan',
  },
};

