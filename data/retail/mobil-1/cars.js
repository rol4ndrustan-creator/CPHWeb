// Mobil's recommendation table per car model (4W presentation 2026, slides 33, 35, 36).
// One row: make, class, fuel, models, first choice, second choice (product slugs from products.js).
// Mobil names "Mobil Delvac Modern 15W-40" without saying Full Protection or Super Defence, so both are listed.
// Spelling fixed where the slide has an obvious typo (Land Criuser, Grand Linina).
// Left out: Honda Brio's second choice, printed as "Friction Fighter 10W-40", a grade the range does not have.
const DM = ['delvac-fp-15w40', 'delvac-sd-15w40'];
const D1 = ['delvac1-5w40'];

const rows = [
  // make, class (std | prem), fuel (petrol | hybrid | diesel), models, first, second, slide
  ['Toyota', 'std', 'petrol', ['New Agya', 'New Avanza', 'New Calya'], ['aiop-0w20'], ['aiop-5w30', 'ff-10w30'], 33],
  ['Toyota', 'prem', 'petrol', ['Alphard', 'All New Rush', 'All New Yaris', 'All New Vios', 'Camry', 'C-HR', 'Corolla Altis', 'Fortuner (Bensin)', 'Hilux', 'New Sienta', 'Vellfire', 'Voxy'], ['m1-0w20'], ['aiop-0w20', 'aiop-5w30'], 33],
  ['Toyota', 'prem', 'petrol', ['Innova (Bensin)'], ['m1-5w30'], ['aiop-5w30'], 33],
  ['Toyota', 'prem', 'hybrid', ['Innova Zenix (Hybrid)', 'Yaris Cross (Hybrid)'], ['m1-0w20'], [], 33],
  ['Toyota', 'prem', 'diesel', ['Fortuner (Solar)', 'Innova (Solar)', 'Land Cruiser'], D1, DM, 33],
  ['Suzuki', 'std', 'petrol', ['Baleno', 'Ciaz', 'Ignis', 'SX4'], ['aiop-0w20'], ['ff-10w30'], 33],
  ['Suzuki', 'std', 'petrol', ['APV', 'Jimny', 'Swift'], ['aiop-5w30'], ['ff-10w30'], 33],
  ['Suzuki', 'prem', 'petrol', ['Ertiga', 'Grand Vitara'], ['m1-5w30'], ['aiop-5w30'], 33],
  ['Suzuki', 'prem', 'hybrid', ['Ertiga (Hybrid)', 'XL7 (Hybrid)'], ['m1-0w20'], [], 33],
  ['Daihatsu', 'std', 'petrol', ['Ayla', 'Sigra', 'Xenia'], ['aiop-0w20'], ['aiop-5w30', 'ff-10w30'], 33],
  ['Daihatsu', 'std', 'petrol', ['Grand Max', 'Luxio', 'Sirion'], ['aiop-5w30'], ['ff-10w30'], 33],
  ['Daihatsu', 'prem', 'petrol', ['Terios'], ['m1-0w20'], ['aiop-0w20', 'aiop-5w30'], 33],
  ['Daihatsu', 'prem', 'petrol', ['Copen'], ['m1-5w30'], ['aiop-5w30'], 33],
  ['Honda', 'std', 'petrol', ['Brio'], ['aiop-5w30'], [], 35],
  ['Honda', 'prem', 'petrol', ['BR-V', 'Civic', 'CR-V', 'CR-Z', 'HR-V', 'S660'], ['m1-0w20'], ['aiop-0w20'], 35],
  ['Honda', 'prem', 'petrol', ['Accord', 'City', 'Fit', 'Mobilio', 'Odyssey'], ['m1-5w30'], ['aiop-5w30'], 35],
  ['Honda', 'prem', 'hybrid', ['CR-V (Hybrid)'], ['m1-0w20'], [], 35],
  ['Mitsubishi', 'prem', 'petrol', ['Mirage', 'Outlander', 'Xpander'], ['m1-5w30'], ['aiop-5w30'], 35],
  ['Mitsubishi', 'prem', 'diesel', ['Pajero', 'Strada', 'Triton'], D1, DM, 35],
  ['Nissan', 'std', 'petrol', ['Grand Livina', 'March'], ['aiop-5w30'], [], 35],
  ['Nissan', 'prem', 'petrol', ['Serena', 'Teana'], ['m1-0w20'], ['aiop-0w20'], 35],
  ['Nissan', 'prem', 'petrol', ['X-Trail'], ['m1-5w30'], ['aiop-5w30'], 35],
  ['Nissan', 'prem', 'diesel', ['Terra'], D1, DM, 35],
  ['Mazda', 'prem', 'petrol', ['CX-3', 'CX-5', 'Mazda 3', 'Mazda 6'], ['m1-0w20'], ['aiop-0w20'], 35],
  ['Mazda', 'prem', 'petrol', ['CX-9', 'Mazda 2', 'MX-5'], ['m1-5w30'], ['aiop-5w30'], 35],
  ['Isuzu', 'prem', 'diesel', ['Mu-X'], D1, DM, 35],
  ['Isuzu', 'prem', 'diesel', ['Panther'], DM, [], 35],
  ['Mercedes-Benz', 'prem', 'petrol', ['A-Class', 'C-Class', 'E-Class', 'S-Class', 'V-Class', 'GL-Class', 'SL-Class', 'AMG GT', 'CLA', 'CLS', 'GLA', 'GLC', 'GLE', 'GLS', 'SLC'], ['m1-0w40'], [], 36],
  ['Hyundai', 'prem', 'petrol', ['i10', 'i20'], ['m1-5w30'], ['aiop-5w30'], 36],
  ['Hyundai', 'prem', 'petrol', ['Creta', 'Kona', 'Stargazer', 'Tucson (Bensin)'], ['m1-0w20'], ['aiop-0w20'], 36],
  ['Hyundai', 'prem', 'diesel', ['Tucson (Solar)'], D1, DM, 36],
  ['Wuling', 'prem', 'petrol', ['Confero'], ['m1-5w30'], ['aiop-0w20'], 36],
  ['Wuling', 'prem', 'petrol', ['Cortez'], ['m1-5w30'], ['aiop-5w30'], 36],
  ['Lexus', 'prem', 'petrol', ['ES', 'GS', 'IS', 'LS', 'LX'], ['m1-0w20'], ['aiop-0w20'], 36],
  ['Lexus', 'prem', 'petrol', ['NX', 'RX', 'UX'], ['m1-5w30'], ['aiop-5w30'], 36],
  ['Kia', 'prem', 'petrol', ['Grand Sedona', 'Rio', 'Sonet', 'Seltos'], ['m1-0w20'], ['aiop-0w20'], 36],
  ['Kia', 'prem', 'petrol', ['Carens', 'Grand Carnival', 'Sportage'], ['m1-5w30'], ['aiop-5w30'], 36],
  ['MG', 'prem', 'petrol', ['MG 5 GT', 'MG HS'], ['m1-0w20'], ['aiop-0w20'], 36],
  ['MG', 'prem', 'petrol', ['MG ZS'], ['m1-5w30'], ['aiop-5w30'], 36],
];

// Names a tyre search uses where Dunlop spells the model differently from Mobil.
const TYRE_ALIAS = {
  'Daihatsu|Grand Max': 'gran max', 'Mercedes-Benz|C-Class': 'c200', 'Mercedes-Benz|GLA': 'gla 200',
  'MG|MG HS': 'hs', 'MG|MG ZS': 'zs', 'Kia|Carens': 'carens', 'Honda|Fit': 'jazz', 'Toyota|Land Cruiser': 'land cruiser', 'Toyota|Vellfire': 'velfire',
};

// Car makes by origin and what Mobil says they usually call for (slide 32).
const REGIONS = [
  { key: 'jp', name: { en: 'Japanese', id: 'Jepang', zh: '日系' }, makes: ['Toyota', 'Honda', 'Suzuki', 'Nissan', 'Mitsubishi', 'Mazda', 'Subaru'],
    oil: { en: 'Low viscosity, 0W-20 or 5W-30, for fuel economy and performance.', id: 'Viskositas rendah 0W-20 atau 5W-30 untuk efisiensi bahan bakar dan performa.', zh: '低黏度 0W-20 或 5W-30，兼顾省油与性能。' } },
  { key: 'eu', name: { en: 'European', id: 'Eropa', zh: '欧系' }, makes: ['Volkswagen', 'BMW', 'Mercedes-Benz', 'Audi', 'Peugeot', 'Volvo'],
    oil: { en: '0W-40 or 5W-50 for performance and engine protection.', id: 'Viskositas 0W-40 atau 5W-50 untuk performa dan perlindungan mesin.', zh: '0W-40 或 5W-50，兼顾性能与发动机保护。' } },
  { key: 'us', name: { en: 'American', id: 'Amerika', zh: '美系' }, makes: ['Ford', 'Chevrolet', 'Tesla', 'Dodge', 'Jeep', 'Chrysler', 'Cadillac'],
    oil: { en: 'API and ILSAC standards for fuel economy and lower emissions.', id: 'Standar API dan ILSAC untuk efisiensi bahan bakar dan mengurangi emisi.', zh: '符合 API 与 ILSAC 标准，省油并降低排放。' } },
];

const cars = rows.flatMap(([make, cls, fuel, models, first, second, slide]) => models.map((model) => ({ make, model, cls, fuel, first, second, slide })));

module.exports = { cars, TYRE_ALIAS, REGIONS };
