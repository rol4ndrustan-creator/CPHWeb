// Owner-provided brand roster (decision record, 5 Dec 2026; duplicate Dunlop removed).
// The roster is NOT proof of authorised distributorship. `categories` for brands without
// catalog records are a working assumption and are marked pending until the owner
// confirms the product families CPH supplies and the territory.
// `inRoster: false` brands exist only to label held catalog records.

module.exports = [
  { slug: 'mobil', name: 'Mobil', maker: 'ExxonMobil', categories: ['lubricants', 'grease'], inRoster: true, status: 'confirmed', note: 'Roster lists "Mobil 1". The catalog lists Mobil industrial and heavy-duty families. Confirm which Mobil families and territory are covered.' },
  { slug: 'hankook', name: 'Hankook', categories: ['tires'], inRoster: true, status: 'confirmed' },
  { slug: 'westlake', name: 'Westlake', categories: ['tires'], inRoster: true, status: 'confirmed' },
  { slug: 'dunlop', name: 'Dunlop', categories: ['tires'], inRoster: true, status: 'confirmed' },
  { slug: 'maxam', name: 'Maxam', categories: ['tires'], inRoster: true, status: 'confirmed' },
  { slug: 'michelin', name: 'Michelin', categories: ['tires'], inRoster: true, status: 'pending', note: 'No catalog pages. Confirm product families supplied.' },
  { slug: 'falken', name: 'Falken', categories: ['tires'], inRoster: true, status: 'pending', note: 'No catalog pages. Confirm product families supplied.' },
  { slug: 'laufen', name: 'Laufen', categories: ['tires'], inRoster: true, status: 'pending', note: 'Owner roster spelling. Verify whether "Laufenn" is intended before publication.' },
  { slug: 'maxima', name: 'Maxima', categories: [], inRoster: true, status: 'pending', note: 'Category not stated in sources. Confirm.' },
  { slug: 'champoil', name: 'Champoil', categories: ['grease'], inRoster: true, status: 'confirmed' },
  { slug: 'liqui-moly', name: 'Liqui Moly', categories: ['lubricants'], inRoster: true, status: 'pending', note: 'No catalog pages. Confirm product families supplied.' },
  { slug: 'gs-astra', name: 'GS Astra', categories: ['batteries'], inRoster: true, status: 'confirmed' },
  { slug: 'incoe', name: 'Incoe', categories: ['batteries'], inRoster: true, status: 'confirmed' },
  { slug: 'aspira', name: 'Aspira', categories: [], inRoster: true, status: 'pending', note: 'Spare parts brand (Astra Otoparts). Confirm scope.' },
  { slug: 'denso', name: 'Denso', categories: [], inRoster: true, status: 'pending', note: 'Automotive parts. Confirm scope.' },
  { slug: 'aeolus', name: 'Aeolus', categories: ['tires'], inRoster: false, status: 'hold', note: 'In catalog p.21, omitted from owner roster. Held from public listing.' },
];
