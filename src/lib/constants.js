export const CATEGORIES = {
  panel: 'Solar Plates / Panels',
  inverter: 'Solar Inverters',
  battery: 'Solar Batteries',
  complete_system: 'Complete Systems',
  services: 'Solar Services',
  ess: 'Energy Storage (ESS)',
  structure_accessories: 'Structures & Accessories',
  cables_wiring: 'Solar Cables & Wiring',
  solar_accessories: 'Protection & Accessories',
  electric_equipment: 'Electric Equipment',
  earthing: 'Earthing',
  others: 'Others',
};

/** Categories a seller can pick when posting an ad (order = dropdown order). */
export const POSTABLE_CATEGORIES = [
  'panel',
  'inverter',
  'battery',
  'complete_system',
  'services',
  'electric_equipment',
  'earthing',
  'others',
];

export const CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Gujranwala',
  'Peshawar',
];

export const BRANDS = [
  'Longi',
  'Canadian Solar',
  'Jinko',
  'JA Solar',
  'Astronergy',
  'TCL',
  'Trina',
  'Inverex',
  'GoodWe',
  'Itel',
  'Knox',
  'Zapher',
  'Xenon',
  'Xynex',
  'Fronus',
  'Growatt',
  'Huawei',
  'Solis',
  'Sofar',
  'PAWA',
  'Sungrow',
  'OSDA',
  'LEFN',
  'JESKO',
  'Korean',
  'Fast Cables',
  'Pakistan Cables',
  'MCI Cables',
  'JUKAI',
  'NewAge',
  'Chint',
  'CNC',
  'Tomzen',
  'Phoenix',
  'Osaka',
  'AGS',
  'Narada',
  'Pylontech',
  'Dyness',
  'Other',
];

export function formatPrice(value) {
  if (value === null || value === undefined) return 'Rs. N/A';
  const amount = Number(value);
  if (isNaN(amount)) return 'Rs. N/A';
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
