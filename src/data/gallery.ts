export interface GalleryImage {
  id: string;
  url: string;
  alt: string;
  span?: 'tall' | 'wide' | 'normal';
}

export const galleryImages: GalleryImage[] = [
  {
    id: 'g1',
    url: '/c1.webp',
    alt: 'Caketown Cafe — Chowk Bajaja Outlet',
    span: 'wide',
  },
  {
    id: 'g2',
    url: '/b1.webp',
    alt: 'Caketown Cafe — Bhangwa Chungi Outlet',
    span: 'tall',
  },
  {
    id: 'g3',
    url: '/a1.webp',
    alt: 'Caketown Cafe — Ambedkar Chauraha Outlet',
    span: 'normal',
  },
  {
    id: 'g4',
    url: '/c2.webp',
    alt: 'Freshly baked cakes and display counter at Chowk Bajaja',
    span: 'normal',
  },
  {
    id: 'g5',
    url: '/b2.webp',
    alt: 'Bakery showcase at Bhangwa Chungi',
    span: 'wide',
  },
  {
    id: 'g6',
    url: '/a2.webp',
    alt: 'Caketown Cafe interior at Ambedkar Chauraha',
    span: 'tall',
  },
  {
    id: 'g7',
    url: '/c3.webp',
    alt: 'Caketown Cafe ambiance at Chowk Bajaja',
    span: 'normal',
  },
  {
    id: 'g8',
    url: '/b3.webp',
    alt: 'Caketown Cafe counter at Bhangwa Chungi',
    span: 'normal',
  },
  {
    id: 'g9',
    url: '/c4.webp',
    alt: 'Cakes and patisserie display at Chowk Bajaja',
    span: 'wide',
  },
  {
    id: 'g10',
    url: '/b4.webp',
    alt: 'Cafe seating and desserts at Bhangwa Chungi',
    span: 'normal',
  },
  {
    id: 'g11',
    url: '/a3.webp',
    alt: 'Caketown Cafe counter at Ambedkar Chauraha',
    span: 'normal',
  },
  {
    id: 'g12',
    url: '/c5.webp',
    alt: 'Caketown Cafe Chowk Bajaja display',
    span: 'normal',
  },
  {
    id: 'g13',
    url: '/b5.webp',
    alt: 'Caketown Cafe Bhangwa Chungi display',
    span: 'normal',
  },
  {
    id: 'g14',
    url: '/c6.webp',
    alt: 'Caketown Cafe Chowk Bajaja storefront',
    span: 'normal',
  },
];