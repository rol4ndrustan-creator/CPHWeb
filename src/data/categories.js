// Product categories. `groups` order sub-groups on the category page.
// `rfqFields` drive the dynamic fields in the RFQ form for this category.

module.exports = [
  {
    slug: 'tires',
    name: 'Tires',
    singular: 'tire',
    lead: true,
    h1: 'Tires for trucks, haulers and earthmoving equipment',
    intro: 'Truck and bus radial, bias and off-the-road tires from the CPH catalog. Send us the tire size, unit type, load and road condition, and our team will confirm suitable patterns and availability.',
    ask: 'Send tire size',
    photo: { src: 'makassar-tire-aisle.jpg', alt: 'Truck tires stacked on both sides of an aisle in the CPH Makassar warehouse' },
    sendUs: ['Tire size as marked on the sidewall (for example 12.00R20)', 'Unit type and axle position (steer, drive, trailer)', 'Load per axle or payload', 'Road condition: highway, mixed, haul road, quarry floor', 'Average speed and haul distance', 'Quantity and required date'],
    profileSizes: { value: ['10.00R20', '12.00R20', '7.50R16', '23.5R25', '29.5R25'], status: 'confirmed', note: 'Sizes named in the company profile. Size availability per pattern is confirmed by quotation.' },
    groups: [
      { key: 'tbr-longhaul', name: 'Truck & bus radial: long haul and regional' },
      { key: 'tbr-mixed', name: 'Truck & bus radial: mixed service, on and off road' },
      { key: 'tbr-other', name: 'Truck & bus radial: application to be confirmed' },
      { key: 'lt', name: 'Light truck' },
      { key: 'tbb', name: 'Truck & bus bias: medium and heavy truck' },
      { key: 'otr', name: 'Off-the-road: mining and earthmoving' },
      { key: 'construction', name: 'Construction equipment' },
    ],
    rfqFields: [
      { name: 'tire_size', label: 'Tire size', placeholder: 'e.g. 12.00R20 or 29.5R25', required: true },
      { name: 'unit_type', label: 'Unit type', placeholder: 'e.g. dump truck, wheel loader, tractor head' },
      { name: 'position', label: 'Position', type: 'select', options: ['Not sure', 'Steer', 'Drive', 'Trailer', 'All position', 'Loader / OTR'] },
      { name: 'road', label: 'Road condition', type: 'select', options: ['Not sure', 'Highway / paved', 'Mixed paved and unpaved', 'Haul road', 'Quarry / rock', 'Mud / soft ground'] },
    ],
  },
  {
    slug: 'lubricants',
    name: 'Lubricants',
    singular: 'lubricant',
    lead: true,
    h1: 'Engine, hydraulic, gear and turbine oils',
    intro: 'Mobil industrial and heavy-duty lubricants from the CPH catalog. Tell us the equipment model, OEM specification, operating temperature and pack size, and we will match products that have the documentation to support them.',
    ask: 'Send lubricant specification',
    photo: { src: 'makassar-drum-aisle.jpg', alt: 'Long aisle of red lubricant drums on pallet racking at the CPH Makassar warehouse' },
    sendUs: ['Equipment make and model', 'OEM specification or current product in use', 'Viscosity grade (SAE or ISO VG)', 'Operating temperature and duty cycle', 'Current drain interval', 'Pack size: pail, drum or bulk, and quantity'],
    groups: [
      { key: 'engine', name: 'Heavy-duty diesel engine oils' },
      { key: 'hydraulic', name: 'Hydraulic oils' },
      { key: 'gear', name: 'Industrial gear oils' },
      { key: 'turbine', name: 'Turbine oils' },
      { key: 'gas-engine', name: 'Gas engine oils' },
      { key: 'specialty', name: 'Compressor, circulating and slideway oils' },
    ],
    rfqFields: [
      { name: 'equipment', label: 'Equipment make and model', placeholder: 'e.g. Komatsu HD785, Caterpillar 3516' },
      { name: 'oem_spec', label: 'OEM specification or viscosity', placeholder: 'e.g. API CK-4, SAE 15W-40, ISO VG 46' },
      { name: 'pack', label: 'Pack size', type: 'select', options: ['Not sure', 'Pail (~20 L)', 'Drum (~208 L)', 'IBC / bulk'] },
    ],
  },
  {
    slug: 'grease',
    name: 'Grease',
    singular: 'grease',
    lead: false,
    h1: 'Grease for bearings, pins and wheel ends',
    intro: 'Synthetic and mineral greases from Mobil and Champoil. Grease selection depends on the application point, NLGI grade, thickener compatibility, temperature and load.',
    ask: 'Discuss your grease requirement',
    photo: { src: 'mobilgrease-xhp222-drum.jpg', alt: 'Label on a 180 kg drum of Mobilgrease XHP 222, NLGI 2, in the CPH Kendari warehouse' },
    sendUs: ['Application point: bearing, pin, fifth wheel, wheel end, central lube system', 'NLGI grade in use', 'Current grease and thickener type, if known', 'Operating temperature, load and water exposure', 'Pack size and quantity'],
    groups: [
      { key: 'synthetic', name: 'Synthetic grease' },
      { key: 'mineral', name: 'Mineral grease' },
      { key: 'heavy-duty', name: 'Heavy-duty and wheel grease' },
    ],
    rfqFields: [
      { name: 'application_point', label: 'Application point', placeholder: 'e.g. bucket pins, electric motor bearings' },
      { name: 'nlgi', label: 'NLGI grade', type: 'select', options: ['Not sure', '00', '0', '1', '2', '3'] },
    ],
  },
  {
    slug: 'batteries',
    name: 'Batteries',
    singular: 'battery',
    lead: false,
    h1: 'Batteries for trucks, light vehicles and equipment',
    intro: 'GS Astra and Incoe batteries in premium, maintenance-free and hybrid series. Send voltage, capacity, terminal layout and the unit it goes into.',
    ask: 'Send battery specification',
    photo: { src: 'palu-carton-stock.jpg', alt: 'Cartons of stock on pallets in the CPH Palu warehouse' },
    sendUs: ['Voltage and capacity (Ah)', 'Cold cranking amps, if specified', 'Terminal layout and box dimensions', 'Vehicle or equipment it is fitted to', 'Quantity'],
    capacityRange: { value: '50 Ah to 120 Ah', status: 'pending', note: 'Range from the company profile; confirm against the current battery list.' },
    groups: [
      { key: 'premium', name: 'Premium series' },
      { key: 'mf', name: 'Maintenance-free' },
      { key: 'hybrid', name: 'Hybrid series' },
    ],
    rfqFields: [
      { name: 'voltage_ah', label: 'Voltage and capacity', placeholder: 'e.g. 12 V 100 Ah' },
      { name: 'terminal', label: 'Terminal layout / battery code', placeholder: 'e.g. N100, 95E41R' },
    ],
  },
];

// Categories listed in the profile but not yet confirmed for the website.
module.exports.conditional = [
  { name: 'Coolant', status: 'pending', note: 'Listed in the company profile. Confirm products before adding a category page.' },
  { name: 'Spare parts', status: 'pending', note: 'Listed in the company profile (Aspira, Denso in roster). Confirm scope before adding a category page.' },
];
