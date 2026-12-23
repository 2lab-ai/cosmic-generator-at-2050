import type { Metadata } from 'next';
import { abstract } from '@/content/en';
import { author, ko, publisher } from '@/content/ko';
import { sources } from '@/data/sources';

// Preview and optional subpath exports are copies of the same Korean essay.
export const canonical = 'https://cosmic-generator-at-2050.vercel.app/';
const title = `${ko.meta.title} — 화성에서 답장이 오는 동안`;
const description = '화성의 승인이 돌아오는 20분 동안 지구의 AI가 세 번 바뀐다면? 계층적 추상화로 읽는 2026–2056년 미래 시나리오다. 전력과 반도체 공급을 바꿔 HAL9에 필요한 자원을 언제 확보할지 계산해 본다. 2056년 에필로그는 허구다.';
const image = {
  url: `${canonical}cosmic-generator-2050.png`,
  width: 1200,
  height: 630,
  alt: 'Cosmic Generator at 2050 — 지구와 화성 사이에 요청과 회신이 각각 10분 걸린다고 가정한 미래 시나리오',
};

export const metadata: Metadata = {
  title,
  description,
  authors: [{ name: author }],
  publisher: publisher.name,
  alternates: { canonical },
  // Site ownership for Google, Bing and Naver. All three re-check the live page, so keep them.
  verification: {
    google: 'Zrs0cRF5nTGnzd-AVZz7n6b7LJTe6omL89xILBsyaH8',
    other: {
      'msvalidate.01': 'E31F0F98AFF0BAAB227F708123FB8700',
      'naver-site-verification': 'da8d8d7c97248e38425c309a52c1cc288a20a727',
    },
  },
  openGraph: {
    type: 'article',
    url: canonical,
    title,
    description,
    locale: 'ko_KR',
    siteName: publisher.name,
    publishedTime: ko.meta.publish_date,
    modifiedTime: ko.meta.last_updated,
    images: [image],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export const article = {
  '@context': 'https://schema.org',
  '@type': 'Article',
  '@id': `${canonical}#essay`,
  url: canonical,
  mainEntityOfPage: canonical,
  headline: ko.meta.title,
  description,
  inLanguage: 'ko',
  abstract: { '@value': abstract.body, '@language': 'en' },
  genre: ko.disclaimer.title,
  author: { '@type': 'Person', name: author },
  creditText: ko.meta.author_line,
  publisher: { '@type': 'Organization', ...publisher },
  datePublished: ko.meta.publish_date,
  dateModified: ko.meta.last_updated,
  image: image.url,
  citation: sources.map(({ title, permalink }) => ({
    '@type': 'CreativeWork', name: title, url: permalink,
  })),
};
