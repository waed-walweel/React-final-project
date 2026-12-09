export const profileUser = {
  archiveId: '#AM-8841',
  memberSince: 2023,
  firstName: 'Alex',
  lastName: 'Morgan',
  email: 'alex.morgan@studiomono.io',
  phone: '+1 (555) 392-8012',
  dob: '1992-06-18',
  currency: 'USD',
  stats: { orders: 14, active: 2, archived: 8 },
}

export const currencies = ['USD', 'ILS', 'EUR']

export const orders = [
  {
    id: 'MO-98214',
    date: '2025-01-18',
    total: 540,
    status: 'delivered',
    items: [
      { id: 1, name: { en: 'Monolith Ceramic Vase', ar: 'مزهرية سيراميك مونوليث' }, qty: 1, variant: { en: 'Noir Matte', ar: 'أسود مطفي' } },
      { id: 2, name: { en: 'Modular Canvas Tote', ar: 'حقيبة قماشية مودولار' }, qty: 2, variant: { en: 'Pitch Black', ar: 'أسود فاحم' } },
    ],
    note: {
      en: 'Delivered via MONO Express Freight • Signature signed by A. Morgan',
      ar: 'تم التسليم عبر MONO Express Freight • وقّع على الاستلام A. Morgan',
    },
    signedAt: '2025-01-21T14:22:00',
  },
  {
    id: 'MO-87431',
    date: '2025-02-02',
    total: 1180,
    status: 'transit',
    items: [
      { id: 3, name: { en: 'Precision Task Luminaire', ar: 'مصباح مكتب دقيق' }, qty: 1, variant: { en: 'Raw Billet', ar: 'معدن خام' } },
      { id: 4, name: { en: 'Technical Wool Greatcoat', ar: 'معطف صوف تقني' }, qty: 1, variant: { en: 'Size 48 (M)', ar: 'مقاس 48 (M)' } },
    ],
    route: {
      en: 'Distribution Hub Berlin → New York JFK',
      ar: 'مركز التوزيع برلين ← نيويورك JFK',
    },
    eta: '2025-02-07',
    progress: 70,
  },
  {
    id: 'MO-75199',
    date: '2024-11-04',
    total: 220,
    status: 'delivered',
    items: [
      { id: 5, name: { en: 'Leather Folio Organizer', ar: 'منظّم جلدي' }, qty: 1, variant: { en: 'Matte Black', ar: 'أسود مطفي' } },
    ],
  },
]