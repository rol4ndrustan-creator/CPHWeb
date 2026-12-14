// Calculator formulas, checked against hand-worked numbers.
const { test, expect } = require('@playwright/test');
const C = require('../src/assets/js/calc-core.js');

test('tire: cost per km, annual fleet cost, saving and break-even', () => {
  const common = { positions: 10, units: 5, annual: 100000 };
  const r = C.tire({ price: 5000000, life: 80000 }, { price: 6000000, life: 110000 }, common);
  expect(r.a.costPerUnitDistance).toBeCloseTo(62.5, 6);            // 5,000,000 / 80,000
  expect(r.b.costPerUnitDistance).toBeCloseTo(54.5454545, 5);      // 6,000,000 / 110,000
  expect(r.a.annualFleet).toBeCloseTo(62.5 * 10 * 100000 * 5, 2);  // 312,500,000
  expect(r.saving).toBeCloseTo(312500000 - 272727272.73, 0);
  expect(r.savingPct).toBeCloseTo(0.12727, 4);
  expect(r.breakevenLife).toBeCloseTo(96000, 3);                   // 6,000,000 / 62.5
  expect(r.a.replacementsPerYear).toBeCloseTo(62.5, 6);            // 10*5*100000/80000
});

test('tire: retread, fitting, residual and downtime enter the cost per tire', () => {
  const r = C.tire({ price: 4000000, life: 60000, install: 100000, retread: 1500000, retreadLife: 40000, residual: 200000, downtime: 300000 }, { price: 4000000, life: 60000 }, { positions: 6, units: 1, annual: 50000 });
  expect(r.a.costPerTire).toBe(5700000);
  expect(r.a.totalLife).toBe(100000);
  expect(r.a.costPerUnitDistance).toBeCloseTo(57, 6);
});

test('tire: negative saving and zero life are handled', () => {
  const r = C.tire({ price: 5000000, life: 100000 }, { price: 9000000, life: 100000 }, { positions: 1, units: 1, annual: 1000 });
  expect(r.saving).toBeLessThan(0);
  const z = C.tire({ price: 5000000, life: 0 }, { price: 1, life: 1 }, { positions: 1, units: 1, annual: 1 });
  expect(Number.isNaN(z.a.costPerUnitDistance)).toBe(true);
  expect(Number.isNaN(z.breakevenLife)).toBe(true);
});

test('lubricant: changes, litres, service cost, total and break-even price', () => {
  const common = { capacity: 40, hours: 3000, units: 10, filter: 250000, labour: 150000, disposal: 2000, downHours: 2, downRate: 500000, analysis: 300000, samples: 4 };
  const r = C.lube({ price: 60000, interval: 250 }, { price: 75000, interval: 500 }, common);
  // A: 12 changes/unit, 480 L/unit, oil 28.8M, service 12*(250k+150k+1M)=16.8M + 480*2k=0.96M + 1.2M = 18.96M
  expect(r.a.changesFleet).toBeCloseTo(120, 6);
  expect(r.a.litresFleet).toBeCloseTo(4800, 6);
  expect(r.a.oilFleet).toBeCloseTo(288000000, 0);
  expect(r.a.serviceFleet).toBeCloseTo(189600000, 0);
  expect(r.a.totalFleet).toBeCloseTo(477600000, 0);
  expect(r.a.perHour).toBeCloseTo(15920, 6);
  // B: 6 changes, 240 L, oil 18M, service 6*1.4M=8.4M + 0.48M + 1.2M = 10.08M per unit
  expect(r.b.totalFleet).toBeCloseTo(280800000, 0);
  expect(r.saving).toBeCloseTo(196800000, 0);
  expect(r.intervalExtended).toBe(true);
  // break-even: (477.6M - 100.8M) / 2400 L
  expect(r.breakevenPrice).toBeCloseTo(157000, 3);
});

test('battery: monthly and annual fleet cost', () => {
  const r = C.battery({ price: 1500000, life: 18, install: 30000 }, { price: 2100000, life: 30 }, { perUnit: 2, units: 20 });
  expect(r.a.perMonth).toBeCloseTo(85000, 6);
  expect(r.a.annualFleet).toBeCloseTo(85000 * 12 * 40, 3);
  expect(r.b.annualFleet).toBeCloseTo(70000 * 12 * 40, 3);
  expect(r.saving).toBeCloseTo(15000 * 12 * 40, 3);
});
