// Industry landing pages. Copy follows the knowledge base draft (Industries section).
// Do not assert historical sales in a sector unless an approved reference exists.
// `photo` is null until a real, permission-cleared site photo exists; the page then
// shows a marked photo slot describing the picture needed.
// Products are linked by tag (products.js `industries`), so new products appear
// on the right industry pages automatically.

module.exports = [
  {
    slug: 'mining', name: 'Mining and hauling', short: 'Mining',
    h1: 'Tires, lubricants and grease for mining and hauling',
    problem: 'Dump truck, loader and support vehicle tires behave differently by payload, haul road condition, haul distance and speed. Engines, hydraulics and pins on the same fleet need lubricants that hold up to dust, heat and long shifts.',
    send: ['Unit type, make and model, and fleet size', 'Tire size and current pattern', 'Haul road condition, cycle distance and average speed', 'Payload per unit', 'Current engine and hydraulic oil, and drain interval', 'Site location'],
    services: ['tire-management', 'lubricant-analysis', 'field-support'],
    branches: ['kendari', 'morowali', 'makassar'],
    photoNeeded: 'Dump truck or wheel loader on a Sulawesi haul road, at a customer site with permission.',
  },
  {
    slug: 'smelters', name: 'Smelters and industrial parks', short: 'Smelters',
    h1: 'Supply for smelters and industrial parks',
    problem: 'Smelter sites run heavy equipment, internal fleets and plant machinery side by side. Hydraulic oil, gear oil, grease and tires need to match each unit and the maintenance plan behind it.',
    send: ['Plant area and equipment list (mobile and fixed)', 'Gearbox, hydraulic and compressor makes and models', 'OEM lubricant specifications', 'Tire sizes for internal fleet and loaders', 'Delivery point inside the park and access requirements', 'Preferred language for correspondence'],
    services: ['lubrication-management', 'lubricant-analysis', 'plant-study', 'tire-management'],
    branches: ['morowali', 'palu', 'kendari'],
    photoNeeded: 'Loader or internal fleet at a Morowali-area processing site, with permission.',
    chinese: true,
  },
  {
    slug: 'logistics', name: 'Transport and logistics', short: 'Logistics',
    h1: 'Tires and engine oil for distribution fleets',
    problem: 'Distribution trucks, trailers and service vehicles are chosen and maintained by route, load and service interval. Tire and engine oil decisions show up directly in cost per kilometre.',
    send: ['Truck types and axle configuration', 'Tire sizes by position', 'Main routes and share of paved vs unpaved road', 'Typical load', 'Engine oil in use and drain interval', 'Depot locations'],
    services: ['tire-management', 'lubricant-selection'],
    branches: ['makassar', 'jakarta', 'kendari'],
    photoNeeded: 'Customer distribution truck or trailer at a depot, with permission.',
  },
  {
    slug: 'construction', name: 'Construction and stone crushing', short: 'Construction',
    h1: 'Products for construction sites and stone crushers',
    problem: 'Loaders, excavators, dump trucks and crushers work on abrasive ground with shock loads. Include the machine type and ground condition in your request so the tire and lubricant choice fits the work.',
    send: ['Machine types and models', 'Ground condition: rock, mud, mixed', 'Tire sizes', 'Gear and hydraulic oil in use', 'Grease points and greasing frequency', 'Project location and duration'],
    services: ['tire-management', 'lubricant-selection', 'field-support'],
    branches: ['makassar', 'palu', 'kendari'],
    photoNeeded: 'Wheel loader or crusher at a construction or quarry site, with permission.',
  },
  {
    slug: 'manufacturing', name: 'Plants and manufacturing', short: 'Manufacturing',
    h1: 'Industrial lubricants and grease for production plants',
    problem: 'Hydraulic systems, gearboxes, compressors, bearings and machine tools each have a manufacturer requirement. We work from the OEM specification to the product, not the other way around.',
    send: ['Machine list with OEM lubricant specifications', 'Gearbox and compressor makes and models', 'Electric motor bearing greasing practice', 'Current products and consumption', 'Storage and handling arrangements on site'],
    services: ['lubrication-management', 'lubricant-analysis', 'training', 'plant-study'],
    branches: ['makassar', 'jakarta'],
    photoNeeded: 'Gearbox, compressor or production line at a customer plant, with permission.',
  },
  {
    slug: 'power', name: 'Power generation and utilities', short: 'Power',
    h1: 'Turbine, gas engine and gear oils for power generation',
    problem: 'Turbines, gas engines, gearboxes and hydraulic systems in power plants are lubricated to the equipment maker’s requirements. Send the asset type and OEM specification and we will check which documented products fit.',
    send: ['Asset type: steam, gas or hydro turbine, gas engine, diesel genset', 'Equipment make and model', 'OEM lubricant specification and approval needed', 'Reservoir volume and current product', 'Oil analysis history, if available'],
    services: ['lubricant-analysis', 'engineering-services', 'lubricant-selection'],
    branches: ['makassar', 'palu'],
    photoNeeded: 'Turbine hall or gas engine room at a customer site, with permission.',
  },
  {
    slug: 'plantation', name: 'Plantation and forestry', short: 'Plantation',
    h1: 'Tires and lubricants for plantation fleets',
    problem: 'Haul trucks, tractors, loaders and heavy equipment on plantation roads deal with mud, ruts and long distances between workshops. Tire choice and greasing practice matter more where service points are far apart.',
    send: ['Unit types: haul truck, tractor, loader', 'Tire sizes, including any forestry sizes', 'Road condition in wet and dry season', 'Engine and transmission oils in use', 'Estate location'],
    services: ['tire-management', 'lubricant-selection'],
    branches: ['palu', 'makassar', 'kendari'],
    photoNeeded: 'Plantation haul truck or tractor on an estate road, with permission.',
  },
  {
    slug: 'ports', name: 'Ports and terminals', short: 'Ports',
    h1: 'Tires and lubricants for port equipment and fleets',
    problem: 'Loading equipment and terminal fleets work in salt air and water spray, in stop-start cycles. Tire and lubricant selection follows the unit type and how the terminal runs.',
    send: ['Equipment types: reach stacker, forklift, terminal tractor, crane', 'Tire sizes', 'Gear, hydraulic and grease products in use', 'Exposure to water and salt spray', 'Terminal location'],
    services: ['lubricant-selection', 'tire-management'],
    branches: ['makassar', 'jakarta'],
    photoNeeded: 'Port loading equipment or terminal tractor, with permission.',
  },
  {
    slug: 'rental', name: 'Vehicle and equipment rental', short: 'Rental',
    h1: 'Routine supply for rental fleets',
    problem: 'Rental fleets need the same tires, oils and batteries on repeat, at each location, on the maintenance schedule. Build the requirement once by fleet type and location, then reorder against it.',
    send: ['Fleet types and counts', 'Tire sizes and battery specifications', 'Engine oil grades', 'Service locations', 'Maintenance schedule and reorder rhythm'],
    services: ['tire-management', 'lubricant-selection'],
    branches: ['makassar', 'jakarta', 'kendari'],
    photoNeeded: 'Rental vehicles or equipment in a customer yard, with permission.',
  },
];

// Draft industry held until verified documentation exists (knowledge base).
module.exports.held = [{ slug: 'food-processing', name: 'Food and beverage', reason: 'Publish only when NSF H1 or equivalent product documents are verified.' }];
