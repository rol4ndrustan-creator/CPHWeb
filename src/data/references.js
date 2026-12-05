// Selected customer references. Proposed shortlist from the owner decision record
// (5 Dec 2026), pending owner approval of each name, the exact relationship and logo
// permission. Grouped by sector, never by nationality. No volumes, products or outcomes
// are inferred. Logos are not shown until permission is confirmed.

module.exports = {
  status: 'pending',
  note: 'Shortlist proposed in the owner decision record. Confirm each reference, the purchasing entity and permission to show the name or logo.',
  sectors: [
    { key: 'nickel', name: 'Nickel mining and processing', industry: 'smelters', items: [
      { name: 'IMIP', full: 'Indonesia Morowali Industrial Park', note: 'Park vs tenants' },
      { name: 'IWIP', full: 'Indonesia Weda Bay Industrial Park', note: 'Park vs tenants' },
      { name: 'Tsingshan', full: 'Tsingshan Holding Group', zh: '青山控股', note: 'Group vs subsidiary' },
      { name: 'VDNI', full: 'PT Virtue Dragon Nickel Industry', note: 'Confirm legal name' },
      { name: 'OSS', full: 'PT Obsidian Stainless Steel', note: 'Confirm entity' },
      { name: 'Wanxiang Nickel', full: 'PT Wanxiang Nickel Indonesia', zh: '印尼万向镍业有限公司', note: 'Confirm entity' },
      { name: 'CNGR', full: 'CNGR', zh: '中伟', note: 'Confirm subsidiary' },
      { name: 'Harita Group', full: 'Harita Group', note: 'Confirm subsidiary' },
    ] },
    { key: 'mining', name: 'Mining', industry: 'mining', items: [
      { name: 'Vale Indonesia', full: 'PT Vale Indonesia Tbk' },
      { name: 'ANTAM', full: 'PT Aneka Tambang Tbk', note: 'Confirm legal entity' },
    ] },
    { key: 'cement', name: 'Cement and manufacturing', industry: 'manufacturing', items: [
      { name: 'Semen Tonasa', full: 'PT Semen Tonasa' },
    ] },
    { key: 'power', name: 'Power and utilities', industry: 'power', items: [
      { name: 'PLN', full: 'PT PLN (Persero)', note: 'Confirm unit/entity' },
    ] },
    { key: 'logistics', name: 'Logistics', industry: 'logistics', items: [
      { name: 'Kamadjaja Logistics', full: 'Kamadjaja Logistics', note: 'Confirm entity' },
    ] },
    { key: 'rental', name: 'Rental and fleet', industry: 'rental', items: [
      { name: 'TRAC', full: 'TRAC (Astra)', note: 'Confirm contracting entity' },
    ] },
  ],
  // Full register (51 rows) stays internal in the knowledge base. Case studies are shown
  // only when every field below is documented and the customer has approved.
  caseStudyModel: ['customer_display_name', 'approved_logo', 'legal_entity_internal', 'site', 'sector', 'asset_type', 'operating_problem', 'baseline', 'supplied_products', 'support_scope', 'measured_result', 'measurement_period', 'methodology', 'customer_approval', 'publish_status'],
  caseStudies: [],
};
