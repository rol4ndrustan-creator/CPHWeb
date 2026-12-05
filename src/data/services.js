// Technical support programs. Source: catalog p.1–2 and 56–57 plus the owner decision
// record's technical page draft. All are `proposal` until the owner confirms scope and
// which branches can deliver each one. Never promise savings, uptime, ROI, longer drain
// intervals or definitive diagnosis.

module.exports = {
  status: 'proposal',
  scopeNote: 'Program scope, and which branches can deliver it, is agreed in the quotation.',
  workflow: [
    { step: 'Initial discussion', text: 'You tell us the equipment, site and what you want to look at.' },
    { step: 'Unit and site information', text: 'We collect unit lists, current products and operating conditions.' },
    { step: 'Application review', text: 'We check the application against manufacturer documentation.' },
    { step: 'Recommendation and RFQ', text: 'You receive a written recommendation and quotation.' },
    { step: 'Agreed scope', text: 'Monitoring or inspection scope, frequency and reporting are agreed.' },
    { step: 'Findings and follow-up', text: 'Findings are documented and reviewed with your team.' },
  ],
  items: [
    {
      slug: 'tire-management', name: 'Tire monitoring and inspection', lead: true,
      h1: 'Tire monitoring and inspection',
      summary: 'Track each tire by serial number and position, record its condition at inspection, and compare performance by route, usage and tire type.',
      covers: [
        { title: 'Monitoring', text: 'For each tire we record the unit ID, tire serial, fitment position, installation date, kilometres or hours, tread depth, pressure readings and removal reason. Over time this lets you compare actual performance by route, usage and tire type.' },
        { title: 'Inspection', text: 'We document observed wear, damage, pressure, tread depth and application. Safety concerns are escalated to qualified technical staff.' },
        { title: 'Retreading consultation', text: 'Discussion of whether casings suit retreading. CPH does not operate its own retreading facility.' },
      ],
      records: ['Unit ID', 'Tire serial number', 'Fitment position', 'Installation date', 'Kilometres or hours', 'Tread depth (mm)', 'Pressure reading', 'Removal reason'],
      limits: 'On-site coverage depends on location and is agreed per site. Inspection records observations; it is not a definitive failure diagnosis.',
      sampleReport: { status: 'pending', note: 'A sample report will be shown only with anonymised real data, or clearly labelled as a sample.' },
      calculator: true,
      cta: 'Ask about tire monitoring',
    },
    {
      slug: 'lubricant-analysis', name: 'Lubricant analysis (MLA)', lead: true,
      h1: 'Lubricant analysis with Mobil Lubricant Analysis',
      summary: 'Coordinated oil sampling through the Mobil Lubricant Analysis (MLA) program, with a review of the results and recommended follow-up.',
      covers: [
        { title: 'Sampling coordination', text: 'Agreeing sample points, intervals and labelling, and getting samples to the program laboratory.' },
        { title: 'Condition review', text: 'Reading the report with your maintenance team: wear metals, contamination and oil condition against the equipment and product.' },
        { title: 'Follow-up', text: 'Recommended actions according to what the program provides, recorded so they can be checked at the next sample.' },
      ],
      records: ['Equipment and compartment', 'Product in use', 'Hours or kilometres on oil', 'Hours or kilometres on unit', 'Sample date', 'Top-up volume'],
      limits: 'Interpretation follows the MLA report and OEM guidance. Program availability is confirmed per site.',
      cta: 'Discuss an oil analysis program',
    },
    {
      slug: 'lubricant-selection', name: 'Lubricant consultation', lead: true,
      h1: 'Lubricant consultation and selection',
      summary: 'Matching lubricants to equipment from the OEM specification and operating conditions, using products with verified technical documentation.',
      covers: [
        { title: 'What we collect', text: 'Equipment model, OEM specification, viscosity, operating temperature, duty cycle, lubrication point and maintenance interval.' },
        { title: 'Recommendation', text: 'Only products with verified technical documentation (TDS, SDS, approvals) are recommended.' },
        { title: 'Data review and trial', text: 'Where available, a trial with agreed measurements before a wider change.' },
      ],
      records: ['Equipment model', 'OEM specification', 'Viscosity grade', 'Operating temperature', 'Duty cycle', 'Lubrication point', 'Maintenance interval'],
      limits: 'OEM specifications and safety requirements take precedence over any recommendation.',
      cta: 'Ask for a lubricant recommendation',
    },
    {
      slug: 'lubrication-management', name: 'Total Lubrication Management (TLM)',
      h1: 'Total Lubrication Management',
      summary: 'A structured review of lubricant selection, handling, storage, monitoring and training on your site, with actions listed by priority.',
      covers: [
        { title: 'Selection', text: 'Product list rationalised against equipment requirements.' },
        { title: 'Handling and storage', text: 'Review of storage, transfer, labelling and contamination control.' },
        { title: 'Monitoring and training', text: 'How condition is checked, and what maintenance staff need to know.' },
      ],
      records: ['Lubricant inventory', 'Storage conditions', 'Transfer equipment', 'Labelling', 'Monitoring practice', 'Training needs'],
      limits: 'Actions are prioritised recommendations. Implementation is agreed with your team.',
      cta: 'Discuss lubrication management',
    },
    {
      slug: 'training', name: 'Lubrication clinic and training',
      h1: 'Lubrication clinic and training',
      summary: 'Sessions for maintenance personnel on lubrication practice and the products in use on your site.',
      covers: [
        { title: 'Scope', text: 'Tailored to your maintenance team, their equipment and the products they handle.' },
        { title: 'Format', text: 'On-site clinic or workshop, agreed in advance.' },
      ],
      records: ['Audience and number of participants', 'Equipment covered', 'Products in use', 'Preferred language', 'Site and date'],
      limits: 'Session content and language are agreed per request.',
      cta: 'Request a training session',
    },
    {
      slug: 'engineering-services', name: 'Planned Engineering Services (PES)',
      h1: 'Planned Engineering Services and inspection',
      summary: 'An agreed inspection schedule with documented engineering findings, an action register and periodic review.',
      covers: [
        { title: 'Plan', text: 'Assets, inspection points and frequency agreed with your team.' },
        { title: 'Inspect and record', text: 'Structured inspection and condition records.' },
        { title: 'Review', text: 'Findings and an action register reviewed at agreed intervals.' },
      ],
      records: ['Asset list', 'Inspection points', 'Frequency', 'Findings', 'Actions and owners'],
      limits: 'Results are measured only against a baseline and method agreed at the start.',
      cta: 'Schedule a technical consultation',
    },
    {
      slug: 'plant-study', name: 'Plant study and reliability audit',
      h1: 'Plant study and reliability audit',
      summary: 'A site and asset review that identifies improvement opportunities, with an agreed baseline and measurement method.',
      covers: [
        { title: 'Site and asset review', text: 'Walk-through of selected assets and lubrication practice.' },
        { title: 'Opportunities', text: 'Improvement opportunities listed with how each would be measured.' },
      ],
      records: ['Assets in scope', 'Current practice', 'Baseline data available', 'Measurement method'],
      limits: 'No savings figure is stated without an agreed baseline and measurement period.',
      cta: 'Discuss a plant study',
    },
    {
      slug: 'field-support', name: 'Technical field support',
      h1: 'Technical field support',
      summary: 'Enquiry-based support for commissioning, troubleshooting and product application questions.',
      covers: [
        { title: 'Commissioning', text: 'Product application support when equipment or a new product is put into service.' },
        { title: 'Troubleshooting', text: 'Help working through a lubricant- or tire-related problem with your team.' },
      ],
      records: ['Equipment and location', 'Problem description', 'Product in use', 'Photos or reports'],
      limits: 'Coverage by location is confirmed per enquiry.',
      cta: 'Contact the technical team',
    },
  ],
};
