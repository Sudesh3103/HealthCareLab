// Put your photos in /public/images and set the paths here (leave '' to show a blue placeholder).
export const IMAGES = {
  hero: '/images/hero-scientist.jpg',
  lab: '/images/lab.jpg',
  tubes: '/images/tubes.jpg',
  family: '/images/family.jpg',
}
export const CONTACT = { phone: '+91 90675 11500 ', email: 'healthcare1500@gmail.com', address: 'Kolhapur, Maharashtra 416001' }
export const NAV = [['Home', '/'], ['About', '/about'], ['Services', '/services'], ['Packages', '/packages'], ['Contact', '/contact']]
export const PACKAGES = [
  { name: 'Basic Health Checkup', desc: 'Essential tests for your daily wellness.', price: 1050, old: 2499, off: 40, icon: 'HeartPulse', popular: true, tests: ['CBC (Complete Blood Count)', 'Blood Sugar (Fasting)', 'Lipid Profile', 'Urine Routine'] },
  { name: 'Comprehensive Health Checkup', desc: 'Detailed analysis for better care.', price: 2200, old: 4499, off: 45, icon: 'Stethoscope', tests: ['All Basic Package Tests', 'Liver Function Test', 'Kidney Function Test', 'Thyroid Profile', 'Vitamin D & B12'] },
  { name: 'Diabetes Care Package', desc: 'Monitor & manage your sugar levels.', price: 700, old: 3499, off: 43, icon: 'Droplet', tests: ['Blood Sugar (Fasting & PP)', 'HbA1c', 'Kidney Function Test', 'Urine Routine'] },
  { name: 'Women Wellness Package', desc: 'Complete care for women’s health.', price: 4000, old: 5499, off: 45, icon: 'UserRound', tests: ['CBC', 'Vitamin B12', 'Vitamin D3', 'Iron Studies', 'Thyroid Profile', 'Iron Studies', 'Vitamin D & B12', 'Ultrasound (Pelvic)*'] },
  { name: 'Senior Citizen Package', desc: 'Special care for a healthier tomorrow.', price: 1350, old: 4499, off: 44, icon: 'ShieldPlus', tests: ['CBC', 'Lipid Profile', 'Blood Sugar (Fasting)', 'Kidney Function Test', 'Thyroid Profile', 'Vitamin D & B12'] },
]
export const SERVICES = [
  ['Pathology Tests', 'Blood tests, urine tests, stool tests and other routine investigations.', 'Droplet'],
  ['Biochemistry Tests', 'Liver function, kidney function, lipid profile, sugar tests and more.', 'FlaskConical'],
  ['Hormone Tests', 'Thyroid, reproductive, vitamin and other hormone analysis.', 'Atom'],
  ['Microbiology Tests', 'Culture & sensitivity, infection screening and disease detection.', 'Bug'],
  ['Immunology Tests', 'Autoimmune, allergy and specialized immunological tests.', 'Dna'],
  ['Cancer Markers', 'Early detection and monitoring of cancer markers.', 'Ribbon'],
  ['Vitamin & Mineral Tests', 'Vitamin D, B12, iron and essential nutrient levels.', 'Pill'],
  ['Wellness & Preventive Tests', 'Health checkups, fitness panels and preventive screening.', 'HeartPulse'],
]
