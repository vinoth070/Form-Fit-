export interface BrandInfo {
  name: string;
  descriptor: string;
  tagline: string;
  logoUrl: string;
  rating: string;
  reviewCount: number;
  address: string;
  secondaryLocation: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappUrl: string;
  instagramUrl: string;
  mapsUrl: string;
  hoursLabel: string;
  hoursNote: string;
  services: string;
  inStorePayments: string;
}

export const BRAND: BrandInfo = {
  name: 'FORM & FIT',
  descriptor: "MEN'S WEAR",
  tagline: 'PERFECT STYLE FOR EVERY MAN',
  logoUrl: '/assets/aistudio/logo_53114909.jpeg',
  rating: '4.7',
  reviewCount: 18,
  address:
    '39CC+CV2, Dharapuram Main Rd, L S G Nagar, K Chettipalayam, Tiruppur, Tamil Nadu 641604, India',
  secondaryLocation: 'Located in AVM Studio & Video',
  phoneDisplay: '073588 02188',
  phoneHref: 'tel:+917358802188',
  whatsappUrl: 'https://wa.me/917358802188',
  instagramUrl: 'https://www.instagram.com/form_and__fit?bqrl=c2ZocnNiOWx6dmgw',
  mapsUrl: 'https://maps.app.goo.gl/q7mmR3zy6KTf6aA28?g_st=ac',
  hoursLabel: '10:00 AM – 10:30 PM',
  hoursNote: 'Hours may differ on holidays.',
  services: "On-site services · Men's clothing",
  inStorePayments: 'In-store payments accepted: credit cards, debit cards, and NFC mobile payments.',
};

export interface RunwayPiece {
  pinNumber: 1 | 2 | 3;
  name: string;
  category: string;
  description: string;
  image: string;
  thumbWidth: number;
  thumbHeight: number;
  isNew?: boolean;
  pinLeft: string;
  pinTop: string;
  lookName: string;
  lookNumber: string;
}

export interface RunwayLook {
  index: number;
  number: string;
  name: string;
  editorialNote: string;
  model640: string;
  model1080: string;
  alt: string;
  piecesLabel: string;
  pieces: RunwayPiece[];
}

export const RUNWAY_LOOKS: RunwayLook[] = [
  {
    index: 0,
    number: '01',
    name: 'The City Edit',
    editorialNote: 'A charcoal knit and easy denim.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-1-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-1.webp',
    alt: 'The City Edit',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Low-Top Neutral Trainer',
        category: 'Footwear',
        description:
          'Clean tonal low-profile silhouette that anchors relaxed denim with balanced structure.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        pinLeft: '47%',
        pinTop: '27%',
        lookName: 'The City Edit',
        lookNumber: '01',
      },
      {
        pinNumber: 2,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Soft mid-weight base layer designed to sit smoothly beneath structured knitwear.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'The City Edit',
        lookNumber: '01',
      },
      {
        pinNumber: 3,
        name: 'Relaxed Crew Sweatshirt',
        category: 'Layering',
        description:
          'Easy-drape crew neck finished with ribbed cuffs for effortless day-to-evening wear.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp',
        thumbWidth: 400,
        thumbHeight: 581,
        pinLeft: '45%',
        pinTop: '96%',
        lookName: 'The City Edit',
        lookNumber: '01',
      },
    ],
  },
  {
    index: 1,
    number: '02',
    name: 'Gallery Opening',
    editorialNote: 'A clean white tee and relaxed denim.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-5-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-5.webp',
    alt: 'Gallery Opening',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Court Contrast Sneaker',
        category: 'Footwear',
        description:
          'Crisp monochrome styling paired with subtle tonal detailing for gallery-ready contrast.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        pinLeft: '50%',
        pinTop: '28%',
        lookName: 'Gallery Opening',
        lookNumber: '02',
      },
      {
        pinNumber: 2,
        name: 'Heavyweight Charcoal Hoodie',
        category: 'Layering',
        description:
          'Structured drop-shoulder outerwear layer crafted for relaxed volume over straight cuts.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp',
        thumbWidth: 400,
        thumbHeight: 536,
        isNew: true,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'Gallery Opening',
        lookNumber: '02',
      },
      {
        pinNumber: 3,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Clean everyday neckline proportioned for crisp solo styling or layered compositions.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '45%',
        pinTop: '88%',
        lookName: 'Gallery Opening',
        lookNumber: '02',
      },
    ],
  },
  {
    index: 2,
    number: '03',
    name: 'Gallery Opening',
    editorialNote: 'Olive knitwear. A grounded palette.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-4-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-4.webp',
    alt: 'Gallery Opening',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Deep Forest Sweatshirt',
        category: 'Layering',
        description:
          'Rich earth-toned knit piece that brings depth and warmth to wide-leg tailored trousers.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt-plus.webp',
        thumbWidth: 400,
        thumbHeight: 610,
        pinLeft: '50%',
        pinTop: '28%',
        lookName: 'Gallery Opening',
        lookNumber: '03',
      },
      {
        pinNumber: 2,
        name: 'Court Contrast Sneaker',
        category: 'Footwear',
        description:
          'Grounded architectural sole profile suited for pairing with relaxed earth-tone outfits.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        isNew: true,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'Gallery Opening',
        lookNumber: '03',
      },
      {
        pinNumber: 3,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Versatile inner layer cut with comfortable drape through the chest and hem.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '45%',
        pinTop: '88%',
        lookName: 'Gallery Opening',
        lookNumber: '03',
      },
    ],
  },
  {
    index: 3,
    number: '04',
    name: 'Studio Day',
    editorialNote: 'Black, white and laid-back denim.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-6-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-6.webp',
    alt: 'Studio Day',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Heavyweight Charcoal Hoodie',
        category: 'Layering',
        description:
          'Soft brushed interior and sculpted hood geometry for sharp monochrome layering.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-hoodie-black.webp',
        thumbWidth: 400,
        thumbHeight: 536,
        pinLeft: '50%',
        pinTop: '28%',
        lookName: 'Studio Day',
        lookNumber: '04',
      },
      {
        pinNumber: 2,
        name: 'Low-Top Neutral Trainer',
        category: 'Footwear',
        description:
          'Understated cream and charcoal tones that transition smoothly from studio to street.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit-copy.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'Studio Day',
        lookNumber: '04',
      },
      {
        pinNumber: 3,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Minimal core jersey foundation that anchors black-and-denim silhouettes cleanly.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '45%',
        pinTop: '88%',
        lookName: 'Studio Day',
        lookNumber: '04',
      },
    ],
  },
  {
    index: 4,
    number: '05',
    name: 'Studio Day',
    editorialNote: 'Burgundy layers. A tailored perspective.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-3-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-3.webp',
    alt: 'Studio Day',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Relaxed Crew Sweatshirt',
        category: 'Layering',
        description:
          'Warm neutral crew profile built for effortless texture contrast over crisp tees.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-sweatshirt.webp',
        thumbWidth: 400,
        thumbHeight: 581,
        pinLeft: '50%',
        pinTop: '28%',
        lookName: 'Studio Day',
        lookNumber: '05',
      },
      {
        pinNumber: 2,
        name: 'Court Contrast Sneaker',
        category: 'Footwear',
        description:
          'Balanced classic profile that keeps rich burgundy and slate outfits feeling light.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tatum-5-orbit.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'Studio Day',
        lookNumber: '05',
      },
      {
        pinNumber: 3,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Breathable base layer tailored for clean collar framing beneath knit crews.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '45%',
        pinTop: '88%',
        lookName: 'Studio Day',
        lookNumber: '05',
      },
    ],
  },
  {
    index: 5,
    number: '06',
    name: 'Studio Day',
    editorialNote: 'A grey crew and your favourite denim.',
    model640: 'https://reel-ref-try-the-look.vercel.app/assets/model-2-640.webp',
    model1080: 'https://reel-ref-try-the-look.vercel.app/assets/original-look-2.webp',
    alt: 'Studio Day',
    piecesLabel: '3 pieces',
    pieces: [
      {
        pinNumber: 1,
        name: 'Heather Fleece Hoodie',
        category: 'Layering',
        description:
          'Refined athletic heather weight paired naturally with washed pale denim.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-hoodie.webp',
        thumbWidth: 400,
        thumbHeight: 555,
        pinLeft: '50%',
        pinTop: '28%',
        lookName: 'Studio Day',
        lookNumber: '06',
      },
      {
        pinNumber: 2,
        name: 'Obsidian Leather Low',
        category: 'Footwear',
        description:
          'Sleek dark upper with crisp white sole edge to frame wide-leg casual tailoring.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-air-jordan-12-retro-copy.webp',
        thumbWidth: 400,
        thumbHeight: 400,
        pinLeft: '48%',
        pinTop: '58%',
        lookName: 'Studio Day',
        lookNumber: '06',
      },
      {
        pinNumber: 3,
        name: 'Essential Jersey Tee',
        category: 'Topwear',
        description:
          'Timeless silhouette built as the quiet anchor of any smart-casual rotation.',
        image: 'https://reel-ref-try-the-look.vercel.app/assets/source-tshirt.webp',
        thumbWidth: 400,
        thumbHeight: 563,
        pinLeft: '45%',
        pinTop: '88%',
        lookName: 'Studio Day',
        lookNumber: '06',
      },
    ],
  },
];

export interface CollectionImage {
  id: number;
  src: string;
  alt: string;
  label: string;
  aspect: 'portrait' | 'square' | 'tall';
}

export const COLLECTION_IMAGES: CollectionImage[] = [
  {
    id: 1,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.33_PM_cafaee01.jpeg',
    alt: 'FORM & FIT clothing collection image 01',
    label: 'Look Archive 01',
    aspect: 'portrait',
  },
  {
    id: 2,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.34_PM_0c099377.jpeg',
    alt: 'FORM & FIT clothing collection image 02',
    label: 'Look Archive 02',
    aspect: 'square',
  },
  {
    id: 3,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.35_PM_436343d1.jpeg',
    alt: 'FORM & FIT clothing collection image 03',
    label: 'Look Archive 03',
    aspect: 'portrait',
  },
  {
    id: 4,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.35_PM__1__2e707c63.jpeg',
    alt: 'FORM & FIT clothing collection image 04',
    label: 'Look Archive 04',
    aspect: 'tall',
  },
  {
    id: 5,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.36_PM_2225b1f3.jpeg',
    alt: 'FORM & FIT clothing collection image 05',
    label: 'Look Archive 05',
    aspect: 'square',
  },
  {
    id: 6,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.37_PM_0fbcb83e.jpeg',
    alt: 'FORM & FIT clothing collection image 06',
    label: 'Look Archive 06',
    aspect: 'portrait',
  },
  {
    id: 7,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.38_PM_35d82df6.jpeg',
    alt: 'FORM & FIT clothing collection image 07',
    label: 'Look Archive 07',
    aspect: 'portrait',
  },
  {
    id: 8,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.38_PM__1__3d37e99f.jpeg',
    alt: 'FORM & FIT clothing collection image 08',
    label: 'Look Archive 08',
    aspect: 'tall',
  },
  {
    id: 9,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.39_PM_6450f960.jpeg',
    alt: 'FORM & FIT clothing collection image 09',
    label: 'Look Archive 09',
    aspect: 'square',
  },
  {
    id: 10,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.40_PM_d3f931b9.jpeg',
    alt: 'FORM & FIT clothing collection image 10',
    label: 'Look Archive 10',
    aspect: 'portrait',
  },
  {
    id: 11,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.41_PM_6321af82.jpeg',
    alt: 'FORM & FIT clothing collection image 11',
    label: 'Look Archive 11',
    aspect: 'square',
  },
  {
    id: 12,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.41_PM__1__36323060.jpeg',
    alt: 'FORM & FIT clothing collection image 12',
    label: 'Look Archive 12',
    aspect: 'portrait',
  },
  {
    id: 13,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.42_PM_cf73ee87.jpeg',
    alt: 'FORM & FIT clothing collection image 13',
    label: 'Look Archive 13',
    aspect: 'tall',
  },
  {
    id: 14,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.43_PM_add45656.jpeg',
    alt: 'FORM & FIT clothing collection image 14',
    label: 'Look Archive 14',
    aspect: 'portrait',
  },
  {
    id: 15,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.44_PM_82ee75e7.jpeg',
    alt: 'FORM & FIT clothing collection image 15',
    label: 'Look Archive 15',
    aspect: 'square',
  },
  {
    id: 16,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.44_PM__1__5cae2024.jpeg',
    alt: 'FORM & FIT clothing collection image 16',
    label: 'Look Archive 16',
    aspect: 'portrait',
  },
  {
    id: 17,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.45_PM_bd8c47c7.jpeg',
    alt: 'FORM & FIT clothing collection image 17',
    label: 'Look Archive 17',
    aspect: 'square',
  },
  {
    id: 18,
    src: '/assets/aistudio/WhatsApp_Image_2026-12-22_at_12.45.46_PM_b27b18dc.jpeg',
    alt: 'FORM & FIT clothing collection image 18',
    label: 'Look Archive 18',
    aspect: 'portrait',
  },
];

export interface AccessoryItem {
  id: string;
  category: string;
  title: string;
  note: string;
  image: string;
}

export const ACCESSORIES_INSPIRATION: AccessoryItem[] = [
  {
    id: 'belts',
    category: 'Leather Finishing',
    title: 'Belts',
    note: 'Full-grain textures paired with brushed champagne hardware.',
    image: '/src/assets/images/accessory_leather_belt_1797924026688.jpg',
  },
  {
    id: 'wallets',
    category: 'Everyday Carry',
    title: 'Wallets',
    note: 'Refined slim silhouettes crafted for clean pocket lines.',
    image: '/src/assets/images/accessory_leather_wallet_1797924026923.jpg',
  },
  {
    id: 'caps',
    category: 'Headwear',
    title: 'Caps',
    note: 'Structured tonal cotton profiles for relaxed weekend looks.',
    image: '/src/assets/images/accessory_minimal_cap_1797924027237.jpg',
  },
  {
    id: 'sunglasses',
    category: 'Eyewear',
    title: 'Sunglasses',
    note: 'Dark acetate frames with understated metallic hinges.',
    image: '/src/assets/images/accessory_sunglasses_1797924026893.jpg',
  },
  {
    id: 'fragrance',
    category: 'Signature Scent',
    title: 'Perfumes',
    note: 'Deep woody and warm amber notes for evening presence.',
    image: '/src/assets/images/accessory_perfume_bottle_1797924027450.jpg',
  },
];

export const DAYS_OF_WEEK = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];
