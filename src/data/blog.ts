import type { ImageMetadata } from 'astro';
import thumbnail01 from '../assets/thumbnail01.jpg';
import thumbnail02 from '../assets/thumbnail02.jpg';
import thumbnail03 from '../assets/thumbnail03.jpg';
import thumbnail04 from '../assets/thumbnail04.jpg';
import thumbnail05 from '../assets/thumbnail05.jpg';
import thumbnail06 from '../assets/thumbnail06.jpg';

export interface BlogPost {
  image: ImageMetadata;
  title: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    image: thumbnail01,
    title: 'コーヒーカー始めました。',
    date: '2030.08.08',
  },
  {
    image: thumbnail02,
    title: '濃厚クリーミーなミルクをどうぞ',
    date: '2030.08.05',
  },
  {
    image: thumbnail03,
    title: 'Sky Coffeeのオリジナル曲が完成! 無料ダウンロード可能です。',
    date: '2030.08.02',
  },
  {
    image: thumbnail04,
    title: 'ハイキング用のコーヒーを販売中です。',
    date: '2030.07.28',
  },
  {
    image: thumbnail05,
    title: 'ショップの壁を塗ってみました。',
    date: '2030.07.27',
  },
  {
    image: thumbnail06,
    title: 'ブログをはじめました。',
    date: '2030.07.26',
  },
];
