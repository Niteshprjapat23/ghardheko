export const TYPES = ['All types', 'Flat', 'House', 'Room', 'PG', 'Villa', 'Commercial'];
export const FURNISHING = ['Unfurnished', 'Semi-furnished', 'Fully furnished'];

export const BUDGETS = [
  { label: 'Any budget', min: 0, max: Infinity },
  { label: 'Under ₹10,000', min: 0, max: 10000 },
  { label: '₹10,000 – ₹25,000', min: 10000, max: 25000 },
  { label: '₹25,000 – ₹50,000', min: 25000, max: 50000 },
  { label: 'Above ₹50,000', min: 50000, max: Infinity }
];

export const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

// Sample listings shown for design preview (clearly labelled "Verified (demo)")
export const SAMPLE_PROPERTIES = [
  { _id: 's1', sample: true, seed: 1, colors: ['#ffd9b0', '#bfe3f5'], title: '3 BHK Apartment with Balcony', rent: 28000, locality: 'Vaishali Nagar', bedrooms: 3, bathrooms: 3, area: 1650, type: 'Flat', furnishing: 'Semi-furnished' },
  { _id: 's2', sample: true, seed: 2, colors: ['#cfe8ff', '#ffe3c2'], title: '2 BHK Modern Flat near Metro', rent: 16500, locality: 'Mansarovar', bedrooms: 2, bathrooms: 2, area: 1050, type: 'Flat', furnishing: 'Fully furnished' },
  { _id: 's3', sample: true, seed: 3, colors: ['#ffe0c8', '#c8e6d4'], title: 'Independent House with Garden', rent: 35000, locality: 'Malviya Nagar', bedrooms: 4, bathrooms: 3, area: 2400, type: 'House', furnishing: 'Unfurnished' },
  { _id: 's4', sample: true, seed: 4, colors: ['#fbd3b0', '#b7d9f0'], title: 'Premium Villa with Private Parking', rent: 55000, locality: 'Jagatpura', bedrooms: 4, bathrooms: 4, area: 3200, type: 'Villa', furnishing: 'Fully furnished' },
  { _id: 's5', sample: true, seed: 5, colors: ['#e3dcff', '#ffe6cf'], title: 'Spacious Single Room for Students', rent: 7500, locality: 'Pratap Nagar', bedrooms: 1, bathrooms: 1, area: 260, type: 'Room', furnishing: 'Semi-furnished' },
  { _id: 's6', sample: true, seed: 6, colors: ['#ffe9b8', '#bcd8ee'], title: 'Ground Floor Commercial Shop', rent: 42000, locality: 'Tonk Road', bedrooms: 0, bathrooms: 1, area: 900, type: 'Commercial', furnishing: 'Unfurnished' },
  { _id: 's7', sample: true, seed: 7, colors: ['#d6f0e2', '#ffe1c6'], title: 'Boys PG with Meals & WiFi', rent: 6500, locality: 'Jagatpura', bedrooms: 1, bathrooms: 1, area: 180, type: 'PG', furnishing: 'Fully furnished' }
];

export const CATEGORIES = [
  { title: 'Flats for Rent', type: 'Flat', colors: ['#ffd9b0', '#bfe3f5'], seed: 0 },
  { title: 'Independent Houses', type: 'House', colors: ['#ffe0c8', '#c8e6d4'], seed: 1 },
  { title: 'Rooms for Rent', type: 'Room', colors: ['#e3dcff', '#ffe6cf'], seed: 2 },
  { title: 'PG Accommodation', type: 'PG', colors: ['#d6f0e2', '#ffe1c6'], seed: 0 },
  { title: 'Villas', type: 'Villa', colors: ['#fbd3b0', '#b7d9f0'], seed: 1 },
  { title: 'Commercial Spaces', type: 'Commercial', colors: ['#ffe9b8', '#bcd8ee'], seed: 2 }
];

const LOCATION_COLORS = [
  ['#ffd9b0', '#bfe3f5'], ['#cfe8ff', '#ffe3c2'], ['#e3dcff', '#ffe6cf'],
  ['#d6f0e2', '#ffe1c6'], ['#fbd3b0', '#b7d9f0'], ['#ffe9b8', '#bcd8ee']
];
const withColors = (names) => names.map((name, i) => ({ name, colors: LOCATION_COLORS[i], seed: i }));

export const HOME_LOCATIONS = withColors(['Mansarovar', 'Vaishali Nagar', 'Jagatpura', 'Malviya Nagar', 'C-Scheme', 'Raja Park']);
export const ABOUT_LOCATIONS = withColors(['Mansarovar', 'Vaishali Nagar', 'Jagatpura', 'Malviya Nagar', 'C-Scheme', 'Pratap Nagar']);
