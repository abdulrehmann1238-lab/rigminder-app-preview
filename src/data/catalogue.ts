export interface CatalogueItem {
  id: string;
  name: string;
  category: string;
  defaultTasks: { task: string; intervalValue: number; intervalUnit: 'months' | 'years' | 'weeks' }[];
}

export const CATALOGUE_CATEGORIES: string[] = [
  'Vehicles',
  'Trucks and commercial vehicles',
  'Agricultural machinery',
  'Generators and power equipment',
  'Air conditioning',
  'Heating and ventilation',
  'Kitchen appliances',
  'Laundry appliances',
  'Refrigeration',
  'Swimming pools',
  'Garden equipment',
  'Water systems',
  'Electronics',
  'Boats and marine',
  'Construction machinery',
  'Industrial machinery',
  'Other equipment',
];

export const DEMO_CATALOGUE: CatalogueItem[] = [
  {
    id: 'cat-gen-petrol',
    name: 'Petrol generator',
    category: 'Generators and power equipment',
    defaultTasks: [
      { task: 'Change engine oil', intervalValue: 3, intervalUnit: 'months' },
      { task: 'Replace air filter', intervalValue: 6, intervalUnit: 'months' },
      { task: 'Replace spark plug', intervalValue: 1, intervalUnit: 'years' },
    ],
  },
  {
    id: 'cat-gen-diesel',
    name: 'Diesel standby generator',
    category: 'Generators and power equipment',
    defaultTasks: [
      { task: 'Oil & filter service', intervalValue: 6, intervalUnit: 'months' },
      { task: 'Coolant level & battery check', intervalValue: 3, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-ac-split',
    name: 'Split system air conditioner',
    category: 'Air conditioning',
    defaultTasks: [
      { task: 'Filter cleaning', intervalValue: 3, intervalUnit: 'months' },
      { task: 'Coils & drain line service', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-veh-suv',
    name: 'Passenger SUV',
    category: 'Vehicles',
    defaultTasks: [
      { task: 'Engine oil & filter change', intervalValue: 6, intervalUnit: 'months' },
      { task: 'Tyre rotation & brake check', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-truck-van',
    name: 'Commercial delivery van',
    category: 'Trucks and commercial vehicles',
    defaultTasks: [
      { task: 'Full safety & oil inspection', intervalValue: 3, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-agri-tractor',
    name: 'Compact utility tractor',
    category: 'Agricultural machinery',
    defaultTasks: [
      { task: 'Hydraulic fluid & filter check', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-hvac-hood',
    name: 'Kitchen range hood',
    category: 'Heating and ventilation',
    defaultTasks: [
      { task: 'Clean grease filter', intervalValue: 1, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-kit-coffee',
    name: 'Espresso coffee machine',
    category: 'Kitchen appliances',
    defaultTasks: [
      { task: 'Descale & group head clean', intervalValue: 2, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-laundry-wash',
    name: 'Front-load washing machine',
    category: 'Laundry appliances',
    defaultTasks: [
      { task: 'Clean drain filter', intervalValue: 2, intervalUnit: 'months' },
      { task: 'Drum sanitize cycle', intervalValue: 1, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-ref-fridge',
    name: 'Double-door refrigerator',
    category: 'Refrigeration',
    defaultTasks: [
      { task: 'Condenser coil cleaning', intervalValue: 6, intervalUnit: 'months' },
      { task: 'Replace water filter', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-pool-pump',
    name: 'Variable speed pool pump',
    category: 'Swimming pools',
    defaultTasks: [
      { task: 'Clean strainer basket & seals', intervalValue: 1, intervalUnit: 'months' },
      { task: 'Backwash & pressure check', intervalValue: 2, intervalUnit: 'weeks' },
    ],
  },
  {
    id: 'cat-garden-mower',
    name: 'Petrol lawn mower',
    category: 'Garden equipment',
    defaultTasks: [
      { task: 'Sharpen blades', intervalValue: 3, intervalUnit: 'months' },
      { task: 'Change oil & spark plug', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-water-filter',
    name: 'Under-sink water filtration system',
    category: 'Water systems',
    defaultTasks: [
      { task: 'Replace sediment & carbon cartridge', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-elec-solar',
    name: 'Solar PV array & inverter',
    category: 'Electronics',
    defaultTasks: [
      { task: 'Panel surface cleaning', intervalValue: 6, intervalUnit: 'months' },
      { task: 'Inverter diagnostics check', intervalValue: 1, intervalUnit: 'years' },
    ],
  },
  {
    id: 'cat-marine-outboard',
    name: 'Outboard boat engine',
    category: 'Boats and marine',
    defaultTasks: [
      { task: 'Impeller & gear oil service', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-const-compactor',
    name: 'Plate compactor',
    category: 'Construction machinery',
    defaultTasks: [
      { task: 'Exciter oil & belt inspection', intervalValue: 3, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-ind-compressor',
    name: 'Rotary screw air compressor',
    category: 'Industrial machinery',
    defaultTasks: [
      { task: 'Separator & air filter replacement', intervalValue: 6, intervalUnit: 'months' },
    ],
  },
  {
    id: 'cat-other-custom',
    name: 'Custom equipment',
    category: 'Other equipment',
    defaultTasks: [
      { task: 'General inspection & cleaning', intervalValue: 3, intervalUnit: 'months' },
    ],
  },
];
