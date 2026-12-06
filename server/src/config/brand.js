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
    prepaidDiscountPercentage: 5, // 5% incentive for prepaid payments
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

  bankDetails: {
    bankName: 'Meezan Bank Limited',
    accountTitle: 'Minha Jewellers Pvt Ltd',
    accountNumber: '02010108923412',
    iban: 'PK45MEZN0002010108923412',
    branch: 'Gulberg Main Boulevard Branch, Lahore',
  },

  wallets: {
    jazzcash: {
      title: 'JazzCash',
      accountNumber: '0370 4464619',
      accountTitle: 'Minha Jewellers',
    },
    easypaisa: {
      title: 'Easypaisa',
      accountNumber: '0370 4464619',
      accountTitle: 'Minha Jewellers',
    },
  },
};

