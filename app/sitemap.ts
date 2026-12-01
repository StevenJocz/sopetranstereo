import type { MetadataRoute } from 'next';
import { getIndexableArticles } from '../lib/content';
import { getDiscovery } from '../lib/discovery';
import { absoluteUrl } from '../lib/seo';
export const dynamic='force-dynamic';
export default async function sitemap():Promise<MetadataRoute.Sitemap> {
  const [articles,discovery]=await Promise.all([getIndexableArticles(),getDiscovery()]);
  const pages=['/','/noticias','/nuestra-tierra','/nuestra-gente'].map(path=>({url:absoluteUrl(path)}));
  const stories=articles.map(article=>({url:absoluteUrl(`/noticias/${encodeURIComponent(article.slug)}`),...(article.updated_at?{lastModified:article.updated_at}:{})}));
  const places=discovery.places.filter(item=>item.slug).map(item=>({url:absoluteUrl(`/nuestra-tierra/${encodeURIComponent(item.slug!)}`)}));
  const people=discovery.people.filter(item=>item.slug).map(item=>({url:absoluteUrl(`/nuestra-gente/${encodeURIComponent(item.slug!)}`)}));
  return [...pages,...stories,...places,...people];
}
