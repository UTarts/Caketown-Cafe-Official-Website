export interface Location {
  id: string;
  name: string;
  area: string;
  address: string;
  phone: string;
  hours: string;
  image: string;
  images?: string[];
  directionsUrl: string;
}

export const locations: Location[] = [
  {
    id: 'chowk-bajaja',
    name: 'Chowk Bajaja',
    area: 'Flagship Outlet',
    address: 'Chowk Bajaja, Pratapgarh, Uttar Pradesh',
    phone: '+91 9918100055 / 57 / 66',
    hours: 'Open Daily • 9:00 AM – 10:00 PM',
    image: '/c1.webp',
    images: ['/c1.webp', '/c2.webp', '/c3.webp', '/c4.webp', '/c5.webp', '/c6.webp'],
    directionsUrl: 'https://maps.google.com/?q=Caketown+Cafe+Chowk+Bajaja+Pratapgarh',
  },
  {
    id: 'bhangwa-chungi',
    name: 'Bhangwa Chungi',
    area: 'Bakery & Cafe',
    address: 'Bhangwa Chungi, Pratapgarh, Uttar Pradesh',
    phone: '+91 9918100055 / 57 / 66',
    hours: 'Open Daily • 9:00 AM – 10:00 PM',
    image: '/b1.webp',
    images: ['/b1.webp', '/b2.webp', '/b3.webp', '/b4.webp', '/b5.webp'],
    directionsUrl: 'https://maps.google.com/?q=Caketown+Cafe+Bhangwa+Chungi+Pratapgarh',
  },
  {
    id: 'ambedkar-chauraha',
    name: 'Ambedkar Chauraha',
    area: 'Bakery & Cafe',
    address: 'Ambedkar Chauraha, Pratapgarh, Uttar Pradesh',
    phone: '+91 9918100055 / 57 / 66',
    hours: 'Open Daily • 9:00 AM – 10:00 PM',
    image: '/a1.webp',
    images: ['/a1.webp', '/a2.webp', '/a3.webp'],
    directionsUrl: 'https://maps.google.com/?q=Caketown+Cafe+Ambedkar+Chauraha+Pratapgarh',
  },
];