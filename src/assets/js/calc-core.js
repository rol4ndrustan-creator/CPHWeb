// Cost calculator formulas. Pure functions, shared by the page (window.CPHCalc) and the tests (require).
// Every result is a scenario estimate from the user's inputs.
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CPHCalc = factory();
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var n = function (v) { return typeof v === 'number' && isFinite(v) ? v : 0; };

  // Tire: per side {price, life, install, retread, retreadLife, residual, downtime}; common {positions, units, annual}
  function tireSide(s, c) {
    var costPerTire = n(s.price) + n(s.install) + n(s.retread) + n(s.downtime) - n(s.residual);
    var totalLife = n(s.life) + (n(s.retread) > 0 || n(s.retreadLife) > 0 ? n(s.retreadLife) : 0);
    var cpu = totalLife > 0 ? costPerTire / totalLife : NaN;
    return {
      costPerTire: costPerTire,
      totalLife: totalLife,
      costPerUnitDistance: cpu,                             // per km or per hour, per tire
      costPerUnitDistanceVehicle: cpu * n(c.positions),     // per km or hour, per vehicle
      annualFleet: cpu * n(c.positions) * n(c.annual) * n(c.units),
      replacementsPerYear: totalLife > 0 ? n(c.positions) * n(c.units) * n(c.annual) / totalLife : NaN,
    };
  }
  function tire(a, b, c) {
    var A = tireSide(a, c); var B = tireSide(b, c);
    var diff = A.annualFleet - B.annualFleet;
    var extra = (n(b.retread) > 0 || n(b.retreadLife) > 0) ? n(b.retreadLife) : 0;
    return {
      a: A, b: B,
      saving: diff,
      savingPct: A.annualFleet > 0 ? diff / A.annualFleet : NaN,
      breakevenLife: A.costPerUnitDistance > 0 ? B.costPerTire / A.costPerUnitDistance - extra : NaN,
    };
  }

  // Lubricant: per side {price, interval}; common {capacity, hours, units, filter, labour, disposal, downHours, downRate, analysis, samples}
  function lubeSide(s, c) {
    var changes = n(s.interval) > 0 ? n(c.hours) / n(s.interval) : NaN;
    var litres = changes * n(c.capacity);
    var oil = litres * n(s.price);
    var service = changes * (n(c.filter) + n(c.labour) + n(c.downHours) * n(c.downRate)) + litres * n(c.disposal) + n(c.samples) * n(c.analysis);
    var u = n(c.units);
    return {
      changesFleet: changes * u, litresFleet: litres * u, oilFleet: oil * u, serviceFleet: service * u,
      downtimeFleet: changes * n(c.downHours) * u,
      totalFleet: (oil + service) * u,
      perHour: n(c.hours) > 0 ? (oil + service) / n(c.hours) : NaN,
    };
  }
  function lube(a, b, c) {
    var A = lubeSide(a, c); var B = lubeSide(b, c);
    var diff = A.totalFleet - B.totalFleet;
    return {
      a: A, b: B, saving: diff,
      savingPct: A.totalFleet > 0 ? diff / A.totalFleet : NaN,
      breakevenPrice: B.litresFleet > 0 ? (A.totalFleet - B.serviceFleet) / B.litresFleet : NaN,
      intervalExtended: n(b.interval) > n(a.interval),
    };
  }

  // Battery: per side {price, life (months), install}; common {perUnit, units}
  function batterySide(s, c) {
    var perMonth = n(s.life) > 0 ? (n(s.price) + n(s.install)) / n(s.life) : NaN;
    return { perMonth: perMonth, annualFleet: perMonth * 12 * n(c.perUnit) * n(c.units) };
  }
  function battery(a, b, c) {
    var A = batterySide(a, c); var B = batterySide(b, c);
    var diff = A.annualFleet - B.annualFleet;
    return { a: A, b: B, saving: diff, savingPct: A.annualFleet > 0 ? diff / A.annualFleet : NaN };
  }

  return { tire: tire, lube: lube, battery: battery };
}));
