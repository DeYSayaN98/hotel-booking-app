import { PHOTOS } from './photos';
import { GALLERY_ITEMS } from './gallery';

// Starter content for the editable website sections. Everything here is editable from the admin panel.
// Dish list, prices and reviews are SAMPLES: replace them with the lodge's real ones.

export const DEFAULT_SETTINGS = {
  id: 'site',
  brandName: 'Shivam Lodge',
  tagline: 'Khatra • Mukutmanipur',
  heroEyebrow: 'Khatra, Bankura • 10 Minutes from Mukutmanipur Dam',
  heroTitle: 'Where the Hills of Bankura Meet Quiet Luxury',
  heroSubtitle:
    'An intimate 25-room sanctuary featuring hill-view deluxe suites, expansive 30+ vehicle gated private parking, 24/7 security, and effortless access to Mukutmanipur.',
  heroImage: '',
  diningEyebrow: 'Culinary Heritage • 7:00 AM – 10:30 PM',
  diningTitle: 'The Terracotta Kitchen',
  diningDescription:
    'Inspired by Bankura’s celebrated culinary traditions, our kitchen serves freshly prepared Bengali thalis, Kangsabati freshwater fish delicacies, and comforting North Indian classics, available both in our dining room and via prompt in-room service.',
  diningImage: '',
  address: 'Khatra – Mukutmanipur Road, Khatra, District Bankura, West Bengal 722140',
  phoneDisplay: '+91 98320 00000 / +91 94341 89201',
  phoneDigits: '919832000000',
  email: 'reservations@shivamlodge.in',
  footerBlurb:
    'Modern luxury hospitality in the heart of Khatra, Bankura. Twenty-five serene rooms, expansive 30+ vehicle gated parking, and 24/7 security.',
};

const dish = (n, categoryId, name, price, isVeg, description, image = '', tag = '') => ({
  id: `dish-${1000 + n}`,
  categoryId,
  name,
  price,
  isVeg,
  description,
  image,
  tag,
  sortOrder: n,
  isActive: true,
});

export const CONTENT_SEED = {
  settings: [DEFAULT_SETTINGS],

  menuCategories: [
    {
      id: 'mc-1001',
      name: 'Bengali Thalis & Mains',
      description: 'Slow-cooked home-style Bengali favourites.',
      sortOrder: 1,
      isActive: true,
    },
    {
      id: 'mc-1002',
      name: 'North Indian Classics',
      description: 'Comfort food for every taste.',
      sortOrder: 2,
      isActive: true,
    },
    {
      id: 'mc-1003',
      name: 'Breakfast & Tea',
      description: 'Served on the terrace from 7:00 AM.',
      sortOrder: 3,
      isActive: true,
    },
    {
      id: 'mc-1004',
      name: 'Mishti & Desserts',
      description: 'Traditional Bengali sweets.',
      sortOrder: 4,
      isActive: true,
    },
  ],

  dishes: [
    dish(
      1,
      'mc-1001',
      'Royal Bankura Bhuri Bhoj Thali',
      380,
      false,
      'Gobindobhog rice, Shukto, Aloo Posto, Biulir Dal, Kangsabati Fish & Mishti Doi',
      PHOTOS.bengaliCuisine,
      'Signature',
    ),
    dish(
      2,
      'mc-1001',
      'Jangalmahal Kosha Mangsho & Luchi',
      420,
      false,
      'Slow-braised Bengali mutton delicacy served with golden puffed luchis',
      PHOTOS.diningTable,
    ),
    dish(
      3,
      'mc-1001',
      'Kangsabati Fish Jhol with Rice',
      340,
      false,
      'Fresh river fish in a light mustard-and-nigella gravy with steamed rice',
      PHOTOS.bengaliCuisine,
    ),
    dish(
      4,
      'mc-1001',
      'Shukto & Gobindobhog Rice',
      220,
      true,
      'Classic bitter-sweet vegetable stew with fragrant rice',
      PHOTOS.bengaliCuisine,
    ),
    dish(
      5,
      'mc-1002',
      'Paneer Butter Masala & Naan',
      310,
      true,
      'Creamy tomato gravy with soft paneer and butter naan',
      PHOTOS.diningTable,
    ),
    dish(
      6,
      'mc-1002',
      'Chicken Biryani with Raita',
      290,
      false,
      'Aromatic basmati layered with tender chicken',
      PHOTOS.diningTable,
      'Guest Favourite',
    ),
    dish(
      7,
      'mc-1002',
      'Dal Tadka & Jeera Rice',
      180,
      true,
      'Yellow dal tempered with garlic and cumin',
      PHOTOS.diningTable,
    ),
    dish(
      8,
      'mc-1003',
      'Artisanal Morning Tea & Terrace Breakfast',
      180,
      true,
      'Darjeeling first-flush tea served overlooking the misty hills of Khatra',
      PHOTOS.diningTable,
    ),
    dish(
      9,
      'mc-1003',
      'Masala Omelette & Toast',
      120,
      false,
      'Two-egg omelette with onion, chilli and buttered toast',
      PHOTOS.diningTable,
    ),
    dish(
      10,
      'mc-1004',
      'Mishti Doi',
      70,
      true,
      'Set sweet yoghurt in a traditional earthen pot',
      PHOTOS.bengaliCuisine,
    ),
    dish(
      11,
      'mc-1004',
      'Rosogolla (2 pcs)',
      50,
      true,
      'Soft spongy cottage-cheese balls in light sugar syrup',
      PHOTOS.bengaliCuisine,
    ),
  ],

  attractions: [
    {
      id: 'att-1001',
      title: 'Mukutmanipur Dam & Promenade',
      distance: '10 Mins • 7 km',
      description:
        'Stroll across India’s second-largest earthen dam at the tranquil confluence of the Kangsabati and Kumari rivers.',
      image: PHOTOS.sunsetBoat,
      mapUrl: '',
      sortOrder: 1,
      isActive: true,
    },
    {
      id: 'att-1002',
      title: 'Musafirana View Point & Deer Park',
      distance: '15 Mins • 9 km',
      description:
        'Take a serene morning boat ride across the reservoir to Bonpukuria Deer Park and panoramic hilltop lookouts.',
      image: PHOTOS.hillsLake,
      mapUrl: '',
      sortOrder: 2,
      isActive: true,
    },
    {
      id: 'att-1003',
      title: 'Bishnupur Terracotta Temples',
      distance: '45 Mins • 38 km',
      description:
        'Explore 17th-century Malla dynasty architecture, Baluchari silk weavers, and Panchmura terracotta artisans.',
      image: PHOTOS.bengaliCuisine,
      mapUrl: '',
      sortOrder: 3,
      isActive: true,
    },
  ],

  gallery: GALLERY_ITEMS.map((g, i) => ({
    id: `gal-${1001 + i}`,
    title: g.title,
    category: g.category,
    location: g.location,
    url: g.url,
    sortOrder: i + 1,
    isActive: true,
  })),

  feedback: [
    {
      id: 'fb-1001',
      guestName: 'Rituparna Sen',
      location: 'Kolkata',
      rating: 5,
      comment:
        'Spotless rooms and a lovely view from the balcony. The staff arranged our Mukutmanipur boat trip without any fuss.',
      createdAt: '12 Nov 2026',
      isActive: true,
    },
    {
      id: 'fb-1002',
      guestName: 'Debasish Mondal',
      location: 'Durgapur',
      rating: 5,
      comment:
        'Plenty of parking for our two cars and the Bengali thali was excellent. Will come again with the family.',
      createdAt: '4 Nov 2026',
      isActive: true,
    },
    {
      id: 'fb-1003',
      guestName: 'Anwesha Paul',
      location: 'Bankura',
      rating: 4,
      comment:
        'Quiet, clean and good value. Hot water took a minute to warm up but everything else was great.',
      createdAt: '29 Oct 2026',
      isActive: true,
    },
    {
      id: 'fb-1004',
      guestName: 'Kaushik Dey',
      location: 'Asansol',
      rating: 5,
      comment: 'Booked directly and got a better rate than the apps. Friendly front desk.',
      createdAt: '20 Oct 2026',
      isActive: true,
    },
    {
      id: 'fb-1005',
      guestName: 'Pending Example',
      location: 'Howrah',
      rating: 4,
      comment:
        'This review arrived from the website and is waiting for approval. Switch it to Published in the admin panel.',
      createdAt: '24 Nov 2026',
      isActive: false,
    },
  ],

  policies: [
    {
      id: 'pol-1001',
      title: 'Privacy Policy',
      body: 'Guest contact and booking details are strictly protected and used exclusively for reservation assistance at Shivam Lodge.',
      sortOrder: 1,
      isActive: true,
    },
    {
      id: 'pol-1002',
      title: 'Terms & Conditions',
      body: 'Standard Check-In: 12:00 PM | Check-Out: 11:00 AM. Valid government-issued photo ID is mandatory for all adult guests upon arrival.',
      sortOrder: 2,
      isActive: true,
    },
    {
      id: 'pol-1003',
      title: 'Cancellation Policy',
      body: 'Free modification or cancellation up to 48 hours prior to check-in date. Group bookings of 4+ rooms require 7 days notice.',
      sortOrder: 3,
      isActive: true,
    },
  ],
};
