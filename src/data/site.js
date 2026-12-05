// Company facts and UI strings. Every fact carries a status:
// confirmed | pending | proposal. Pending/proposal items are shown with a
// review marker in the mockup build and removed in the production build.

module.exports = {
  company: {
    name: 'PT Catur Putraharmonis',
    short: 'CPH',
    legalNameNote: 'Sources alternate between "Catur Putraharmonis" and "Catur Putra Harmonis". Confirm registered spelling for legal footer.',
    origin: { year: 1972, text: 'Bengkel Mahaputra, a workshop in Makassar, South Sulawesi', status: 'confirmed' },
    email: { value: 'support@catur-putraharmonis.com', status: 'confirmed' },
    website: 'www.catur-putraharmonis.com',
    phone: { value: null, status: 'pending', note: 'Head office phone and verified WhatsApp not yet supplied.' },
    mandarinContact: { value: null, status: 'pending', note: 'Designated Mandarin-speaking salesperson to be named. Chinese enquiries route to this person.' },
    social: { value: ['@capumoni', '@bengkelmahaputra'], status: 'pending', note: 'Confirm platform and whether these handles are current.' },
    vision: 'To be the preferred partner in driving productivity and value creation for our customers’ operations.',
    mission: 'Deliver integrated solutions that enhance productivity and output, supported by reliable product availability, flexible commercial options, and continuous innovation to meet evolving customer needs.',
    values: [
      { letter: 'C', name: 'Creativity' },
      { letter: 'A', name: 'Adaptability' },
      { letter: 'T', name: 'Trustworthy' },
      { letter: 'U', name: 'Unity' },
      { letter: 'R', name: 'Results-driven' },
    ],
    timeline: [
      { year: '1972', text: 'Starts as Bengkel Mahaputra, a vehicle workshop in Makassar.', status: 'confirmed' },
      { year: '1993', text: 'Main branch established in Kendari, Southeast Sulawesi.', status: 'pending' },
      { year: '1996', text: 'PT Catur Putra Harmonis registered as distributor and workshop company, headquartered in Makassar.', status: 'pending' },
      { year: '2005', text: 'Main branch established in Palu, Central Sulawesi.', status: 'pending' },
      { year: '2011', text: 'MURI record as the largest workshop company; fifth workshop branch in Makassar.', status: 'pending' },
      { year: '2020', text: 'Three awards in one year as best distributor.', status: 'pending' },
      { year: '2025', text: 'Morowali operation established, Central Sulawesi.', status: 'pending' },
    ],
    timelineNote: 'Milestone years are read from the 2026 company profile timeline graphic. Only 1972 is confirmed; match the rest against records before publishing.',
  },

  // Primary navigation (order fixed by the brief)
  nav: [
    { key: 'products', label: 'Products', href: 'products/' },
    { key: 'industries', label: 'Industries', href: 'industries/' },
    { key: 'technical-support', label: 'Technical Support', href: 'technical-support/' },
    { key: 'distribution', label: 'Distribution', href: 'distribution/' },
    { key: 'about', label: 'About CPH', href: 'about/' },
  ],
  cta: { primary: 'Request a quote', secondary: 'Speak to our team' },
};
