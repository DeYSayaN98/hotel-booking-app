import { PHOTOS } from './photos';
import { CONTENT_SEED } from './seedContent';
import { ACCESS_SEED } from './seedAccess';

export { DEFAULT_SETTINGS } from './seedContent';

const RAW_CATEGORIES = [
  {
    id: 'cat-deluxe',
    name: 'Signature Deluxe Hill-View Suite',
    slug: 'signature-deluxe',
    badge: '5 Exclusive Suites',
    isAc: true,
    basePrice: 3499,
    sizeSqft: 360,
    bedType: 'King Bed',
    maxGuests: 3,
    view: 'Panoramic Small Hills & Lawn',
    image: PHOTOS.deluxeSuite,
    gallery: [PHOTOS.deluxeSuite, PHOTOS.deluxeBalcony, PHOTOS.hillsLake],
    shortDesc:
      'Elevated second-floor sanctuaries featuring private hill-facing sit-outs, handcrafted timber accents, climate control, and rain showers.',
    amenities: [
      'Split Air Conditioning',
      'Private Hill-View Sit-Out',
      'High-Speed Fiber Wi-Fi',
      '43" Smart LED TV',
      'Artisanal Tea & Coffee Bar',
      '24/7 In-Room Dining',
    ],
  },
  {
    id: 'cat-exec-ac',
    name: 'Executive Air-Conditioned Room',
    slug: 'executive-ac',
    badge: '12 Rooms Available',
    isAc: true,
    basePrice: 2299,
    sizeSqft: 270,
    bedType: 'Queen Bed',
    maxGuests: 3,
    view: 'Courtyard & Hillock Vista',
    image: PHOTOS.executiveRoom,
    gallery: [PHOTOS.executiveRoom, PHOTOS.courtyardParking],
    shortDesc:
      'Refined, whisper-quiet air-conditioned rooms tailored for families and weekend travelers exploring Mukutmanipur Dam.',
    amenities: [
      'Split Air Conditioning',
      'Orthopedic Luxury Mattress',
      'High-Speed Fiber Wi-Fi',
      '24/7 Hot & Cold Rain Shower',
      'Complimentary Gated Parking',
      '24/7 Power Backup',
    ],
  },
  {
    id: 'cat-classic-nonac',
    name: 'Classic Courtyard Non-AC Room',
    slug: 'classic-non-ac',
    badge: '8 Rooms Available',
    isAc: false,
    basePrice: 1399,
    sizeSqft: 230,
    bedType: 'Double Bed',
    maxGuests: 2,
    view: 'Landscaped Garden Courtyard',
    image: PHOTOS.classicRoom,
    gallery: [PHOTOS.classicRoom, PHOTOS.courtyardParking],
    shortDesc:
      'Airy, cross-ventilated rooms opening onto our tranquil ground and first-floor gardens, ideal for crisp Bankura mornings.',
    amenities: [
      'Natural Cross-Ventilation & High-Velocity Fan',
      'Crisp Cotton Linens',
      'High-Speed Fiber Wi-Fi',
      'En-Suite Modern Bath',
      'Complimentary Gated Parking',
      '24/7 Guarded Security',
    ],
  },
];

const RAW_ROOMS = [
  // 5 Signature Deluxe
  {
    roomNumber: '201-DLX',
    categoryId: 'cat-deluxe',
    categoryName: 'Signature Deluxe',
    floor: '2nd Floor',
    status: 'Available',
  },
  {
    roomNumber: '202-DLX',
    categoryId: 'cat-deluxe',
    categoryName: 'Signature Deluxe',
    floor: '2nd Floor',
    status: 'Occupied',
  },
  {
    roomNumber: '203-DLX',
    categoryId: 'cat-deluxe',
    categoryName: 'Signature Deluxe',
    floor: '2nd Floor',
    status: 'Available',
  },
  {
    roomNumber: '204-DLX',
    categoryId: 'cat-deluxe',
    categoryName: 'Signature Deluxe',
    floor: '2nd Floor',
    status: 'Available',
  },
  {
    roomNumber: '205-DLX',
    categoryId: 'cat-deluxe',
    categoryName: 'Signature Deluxe',
    floor: '2nd Floor',
    status: 'Maintenance',
  },
  // 12 Executive AC
  ...[
    '101-AC',
    '102-AC',
    '103-AC',
    '104-AC',
    '105-AC',
    '106-AC',
    '206-AC',
    '207-AC',
    '208-AC',
    '209-AC',
    '210-AC',
    '211-AC',
  ].map((num, idx) => ({
    roomNumber: num,
    categoryId: 'cat-exec-ac',
    categoryName: 'Executive AC',
    floor: num.startsWith('1') ? '1st Floor' : '2nd Floor',
    status: idx % 3 === 1 ? 'Occupied' : 'Available',
  })),
  // 8 Classic Non-AC
  ...['G01-NAC', 'G02-NAC', 'G03-NAC', 'G04-NAC', '107-NAC', '108-NAC', '109-NAC', '110-NAC'].map(
    (num, idx) => ({
      roomNumber: num,
      categoryId: 'cat-classic-nonac',
      categoryName: 'Classic Non-AC',
      floor: num.startsWith('G') ? 'Ground Floor' : '1st Floor',
      status: idx === 2 || idx === 5 ? 'Occupied' : 'Available',
    }),
  ),
];

const RAW_ENQUIRIES = [
  {
    id: 'ENQ-1042',
    name: 'Dr. Anirban Sengupta',
    phone: '+91 98302 44190',
    email: 'anirban.sengupta@gmail.com',
    checkIn: '2026-12-12',
    checkOut: '2026-12-14',
    guests: 3,
    roomCategory: 'Signature Deluxe Hill-View Suite',
    status: 'New',
    source: 'Website Hero Bar',
    notes: 'Arriving from Kolkata by SUV; requested ground-level gated parking slot.',
    createdAt: '24 Nov, 08:15 PM',
  },
  {
    id: 'ENQ-1041',
    name: 'Rituparna Mukherjee',
    phone: '+91 94331 78210',
    email: 'ritu.mukherjee@outlook.com',
    checkIn: '2026-12-19',
    checkOut: '2026-12-21',
    guests: 4,
    roomCategory: 'Executive Air-Conditioned Room',
    status: 'Quoted',
    source: 'Rooms Page',
    notes: 'Sent tariff for 2 Executive AC rooms + Mukutmanipur Dam local cab.',
    createdAt: '24 Nov, 04:40 PM',
  },
  {
    id: 'ENQ-1040',
    name: 'Soumyadeep Chatterjee',
    phone: '+91 70039 11284',
    email: 'soumya.chat@yahoo.in',
    checkIn: '2026-12-24',
    checkOut: '2026-12-27',
    guests: 2,
    roomCategory: 'Signature Deluxe Hill-View Suite',
    status: 'Confirmed',
    source: 'Direct Enquiry',
    notes: 'Advance token received via UPI. Assigned Room 202-DLX.',
    createdAt: '23 Nov, 11:20 AM',
  },
  {
    id: 'ENQ-1039',
    name: 'Kaushik Dasgupta',
    phone: '+91 98745 60912',
    email: 'k.dasgupta@gmail.com',
    checkIn: '2026-12-05',
    checkOut: '2026-12-06',
    guests: 2,
    roomCategory: 'Classic Courtyard Non-AC Room',
    status: 'Contacted',
    source: 'Contact Page',
    notes: 'Corporate overnight stay in Khatra; confirmed late check-in at 10 PM.',
    createdAt: '22 Nov, 06:05 PM',
  },
];

// ----------------------------------------------------------------------------
// Normalised seed data. Shapes mirror database/schema.sql, so moving to a real
// database later is a copy-paste job.
// ----------------------------------------------------------------------------
const CORE_SEED = {
  categories: RAW_CATEGORIES.map((c) => ({ ...c, isActive: true })),

  // Room status is only 'Available' or 'Maintenance'.
  // "Occupied" is NOT stored: it is calculated from bookings for the chosen date.
  rooms: RAW_ROOMS.map((r) => ({
    id: r.roomNumber,
    roomNumber: r.roomNumber,
    categoryId: r.categoryId,
    floor: r.floor,
    status: r.status === 'Maintenance' ? 'Maintenance' : 'Available',
    isActive: true,
  })),

  enquiries: RAW_ENQUIRIES,

  bookings: [
    {
      id: 'BK-1001',
      guestName: 'Subhankar Roy',
      phone: '+91 98300 11122',
      categoryId: 'cat-deluxe',
      roomCount: 2,
      checkIn: '2026-11-27',
      checkOut: '2026-11-29',
      status: 'Confirmed',
    },
    {
      id: 'BK-1002',
      guestName: 'Meghna Das',
      phone: '+91 94330 22211',
      categoryId: 'cat-exec-ac',
      roomCount: 5,
      checkIn: '2026-11-27',
      checkOut: '2026-11-28',
      status: 'Confirmed',
    },
    {
      id: 'BK-1003',
      guestName: 'Arindam Pal',
      phone: '+91 70030 33344',
      categoryId: 'cat-classic-nonac',
      roomCount: 3,
      checkIn: '2026-11-28',
      checkOut: '2026-11-30',
      status: 'Confirmed',
    },
    {
      id: 'BK-1004',
      guestName: 'Soumyadeep Chatterjee',
      phone: '+91 70039 11284',
      categoryId: 'cat-deluxe',
      roomCount: 1,
      checkIn: '2026-12-24',
      checkOut: '2026-12-27',
      status: 'Confirmed',
    },
  ],

  offers: [
    {
      id: 'off-early',
      title: 'Stay 2+ nights, save 10%',
      code: '',
      type: 'percent',
      value: 10,
      validFrom: '2026-11-01',
      validTo: '2027-03-31',
      categoryIds: [],
      minNights: 2,
      isActive: true,
    },
    {
      id: 'off-winter',
      title: 'Winter flat ₹300 off (code WINTER300)',
      code: 'WINTER300',
      type: 'flat',
      value: 300,
      validFrom: '2026-12-01',
      validTo: '2027-02-28',
      categoryIds: ['cat-exec-ac'],
      minNights: 1,
      isActive: true,
    },
  ],

  services: [
    {
      id: 'svc-cab',
      name: 'Mukutmanipur Sightseeing Cab',
      description: 'Dam, Deer Park and viewpoints with a local driver.',
      price: 1800,
      unit: 'per trip',
      isActive: true,
    },
    {
      id: 'svc-bed',
      name: 'Extra Bed',
      description: 'Rollaway bed with fresh linen.',
      price: 500,
      unit: 'per night',
      isActive: true,
    },
    {
      id: 'svc-bonfire',
      name: 'Evening Bonfire & Tea',
      description: 'In the courtyard, seasonal only.',
      price: 600,
      unit: 'per group',
      isActive: false,
    },
  ],
};

// Everything the app starts with. Editing any list in the admin panel changes only the stored copy.
export const SEED = { ...CORE_SEED, ...CONTENT_SEED, ...ACCESS_SEED };
