import type { ImageMetadata } from 'astro';

const images = import.meta.glob<ImageMetadata>('../assets/thumbnail*.jpg', {
  eager: true,
  import: 'default',
});

export interface BlogPost {
  image: ImageMetadata;
  title: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    image: images['../assets/thumbnail01.jpg'],
    title: 'コーヒーカー始めました。',
    date: '2030.08.08',
  },
  {
    image: images['../assets/thumbnail02.jpg'],
    title: '濃厚クリーミーなミルクをどうぞ',
    date: '2030.08.05',
  },
  {
    image: images['../assets/thumbnail03.jpg'],
    title: 'Sky Coffeeのオリジナル曲が完成! 無料ダウンロード可能です。',
    date: '2030.08.02',
  },
  {
    image: images['../assets/thumbnail04.jpg'],
    title: 'ハイキング用のコーヒーを販売中です。',
    date: '2030.07.28',
  },
  {
    image: images['../assets/thumbnail05.jpg'],
    title: 'ショップの壁を塗ってみました。',
    date: '2030.07.27',
  },
  {
    image: images['../assets/thumbnail06.jpg'],
    title: 'ブログをはじめました。',
    date: '2030.07.26',
  },
];
