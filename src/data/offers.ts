export interface Offer {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge: string;
}

export const offers: Offer[] = [
  {
    id: 'grand-opening',
    title: '3 Outlets in Pratapgarh',
    subtitle: 'Visit Us Today',
    description: 'Drop by Chowk Bajaja, Bhangwa Chungi, or Ambedkar Chauraha for freshly baked cakes and coffee.',
    image: '/c1.webp',
    badge: 'Outlets',
  },
  {
    id: 'festive-special',
    title: 'Festive Special',
    subtitle: 'Seasonal Collection',
    description: 'Limited-edition cakes, gift boxes, and handcrafted cookies prepared fresh for every celebration.',
    image: '/5.webp',
    badge: 'Seasonal',
  },
  {
    id: 'seasonal-menu',
    title: 'Freshly Baked Daily',
    subtitle: 'Bakery & Savouries',
    description: 'From warm breads and croissants to namkeens and tea-time cookies — ask our counter what just came out.',
    image: '/13.webp',
    badge: 'Fresh',
  },
  {
    id: 'celebration-offer',
    title: 'Custom Celebration Cakes',
    subtitle: 'Made To Order',
    description: 'Planning a birthday, anniversary, or party? Talk to our bakers for a bespoke celebration cake.',
    image: '/16.webp',
    badge: 'Custom',
  },
];