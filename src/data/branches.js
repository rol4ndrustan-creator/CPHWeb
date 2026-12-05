// Locations exactly as the 2026 company profile states them, with the owner's
// Morowali correction (decision record 5 Dec 2026). Ternate does not exist: never add it.
// lat/lng are city-level coordinates used only for the network diagram, not map pins.

module.exports = [
  {
    slug: 'makassar', city: 'Makassar', role: 'Head office and warehouse', province: 'South Sulawesi',
    address: ['Jl. Prof. Ir. Sutami No. 12 (Tol)', 'Makassar 90212', 'South Sulawesi'],
    area: { value: 20000, status: 'confirmed' },
    lat: -5.14, lng: 119.42,
    photos: [
      { src: 'makassar-drum-aisle.jpg', alt: 'Red lubricant drums racked three levels high along a central aisle, Makassar warehouse' },
      { src: 'makassar-branch-frontage.jpg', alt: 'Makassar branch frontage with Dunlop and Mobil signage and delivery trucks in the yard' },
      { src: 'makassar-tire-aisle.jpg', alt: 'Aisle between stacked truck tires, Makassar warehouse' },
      { src: 'makassar-tire-stacks.jpg', alt: 'Truck tires stacked on pallets, Makassar warehouse' },
    ],
    summary: 'CPH began here in 1972 as Bengkel Mahaputra. Makassar is the head office and the largest stated warehouse in the network.',
    pinStatus: 'pending',
  },
  {
    slug: 'kendari', city: 'Kendari', role: 'Branch and warehouse', province: 'Southeast Sulawesi',
    address: ['Jl. Y Wayong No. 9 (Bypass)', 'Kendari 93117', 'Southeast Sulawesi'],
    area: { value: 20000, status: 'confirmed' },
    lat: -3.97, lng: 122.51,
    photos: [
      { src: 'kendari-drum-hall.jpg', alt: 'Hall of red lubricant drums on pallets under a steel roof, Kendari warehouse' },
      { src: 'kendari-tire-yard.jpg', alt: 'Truck tires stacked in rows in the yard outside the Kendari branch building' },
      { src: 'kendari-tire-racks.jpg', alt: 'Truck tires on high racks, Kendari warehouse' },
      { src: 'kendari-drum-stock.jpg', alt: 'Silver Mobil drums stacked on pallets, Kendari warehouse' },
      { src: 'kendari-pail-stock.jpg', alt: 'Red Mobil grease pails stacked on pallets, Kendari warehouse' },
    ],
    summary: 'Serves Southeast Sulawesi mining and hauling operations from a warehouse stated at 20,000 m².',
    pinStatus: 'pending',
  },
  {
    slug: 'palu', city: 'Palu', role: 'Branch and warehouse', province: 'Central Sulawesi',
    address: ['Jl. I Gusti Ngurah Rai No. 39C', 'Tawanjuka, Palu 94116', 'Central Sulawesi'],
    area: { value: null, status: 'pending', note: 'Warehouse area not stated in the profile.' },
    lat: -0.9, lng: 119.87,
    photos: [
      { src: 'palu-warehouse-hall.jpg', alt: 'Cartons and tires on pallets inside the Palu warehouse' },
      { src: 'palu-office-entrance.jpg', alt: 'Entrance to the Palu branch office' },
      { src: 'palu-tire-handling.jpg', alt: 'Truck tires stacked beside a pallet jack, Palu warehouse' },
      { src: 'palu-carton-pallets.jpg', alt: 'Lubricant cartons stacked on pallets, Palu warehouse' },
    ],
    summary: 'Branch for Central Sulawesi, between Makassar and the Morowali industrial area.',
    pinStatus: 'pending',
  },
  {
    slug: 'morowali', city: 'Morowali', role: 'Office and warehouse', province: 'Central Sulawesi',
    address: ['Jalan Trans Sulawesi, Desa Bahomoleo', 'Bungku Tengah, Morowali', 'Central Sulawesi 94973'],
    area: { value: 8000, status: 'confirmed', note: 'Owner confirmed 0.8 ha (8,000 m²) at Bahomoleo. Supersedes the 9,000 m² figure in the profile map.' },
    lat: -2.55, lng: 121.97,
    photos: [
      { src: 'morowali-office-exterior.jpg', alt: 'Morowali office building with Mobil signage at dusk' },
      { src: 'morowali-warehouse-interior.jpg', alt: 'Empty steel-framed warehouse hall with tires on the floor, Morowali' },
    ],
    summary: 'Closest CPH site to the Morowali nickel processing area in Bungku Tengah.',
    pinStatus: 'pending',
  },
  {
    slug: 'jakarta', city: 'Jakarta', role: 'Branch and warehouse', province: 'DKI Jakarta',
    address: ['Jl. Yos Sudarso North No. 14, RT.6/RW.14', 'Rawabadak Utara, Koja', 'Jakarta Utara 14230'],
    area: { value: 2000, status: 'confirmed' },
    lat: -6.12, lng: 106.88,
    photos: [
      { src: 'jakarta-racking-aisle.jpg', alt: 'Tall pallet racking with drums and cartons along a narrow aisle, Jakarta warehouse' },
      { src: 'jakarta-warehouse-exterior.jpg', alt: 'Jakarta warehouse exterior with red drums and pallets at the loading dock' },
      { src: 'jakarta-warehouse-yard.jpg', alt: 'Trucks loading drums at the Jakarta warehouse' },
      { src: 'jakarta-racking-pallets.jpg', alt: 'Pallet racking with lubricant stock, Jakarta warehouse' },
    ],
    summary: 'Supports supply into the Sulawesi network and customers who buy through Jakarta.',
    pinStatus: 'pending',
  },
];

module.exports.contactNote = 'Branch phone numbers, business hours and map pins have not been supplied yet.';
