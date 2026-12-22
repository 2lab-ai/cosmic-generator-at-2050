import type { MetadataRoute } from 'next';
import { ko } from '@/content/ko';
import { canonical } from './metadata';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: canonical, lastModified: ko.meta.last_updated }];
}
