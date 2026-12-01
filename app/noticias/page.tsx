import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '../SiteHeader';
import { getPublishedArticles } from '../../lib/content';
import NewsExplorer from './NewsExplorer';
import SiteFooter from '../SiteFooter';
import { pageMetadata } from '../../lib/seo';
import Icon from '../Icon';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = pageMetadata('Noticias de Sopetrán','Noticias, cultura y actualidad de Sopetrán, Antioquia. Conoce las historias de nuestra comunidad.','/noticias');
export default async function NewsPage() {
  const articles = await getPublishedArticles();
  return <><SiteHeader/><main className="news-page"><div className="news-page-intro"><div><p className="eyebrow"><Icon name="dot"/> &nbsp; LO QUE PASA EN NUESTRA TIERRA</p><h1>Sopetrán<br/><em>al día.</em></h1></div><div className="news-intro-copy"><span>LA VOZ DE NUESTRA COMUNIDAD</span><p>Las noticias, las historias y la gente que mueven nuestro municipio.</p><Link href="/">Volver al inicio <Icon name="up-right"/></Link></div><div className="news-doodle" aria-hidden="true"><Icon name="spark"/></div></div><div className="news-banner"><span>UNA TIERRA · MUCHAS HISTORIAS</span><b>105.4 FM</b></div><NewsExplorer articles={articles.map(a=>({slug:a.slug,title:a.title,category:a.category,summary:a.summary,image_url:a.image_url,is_example:a.is_example,published_at:a.published_at?.toISOString() ?? null}))}/></main><SiteFooter/></>;
}
