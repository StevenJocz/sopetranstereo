import Link from 'next/link';
import type { Metadata } from 'next';
import SiteHeader from '../SiteHeader';
import { getPublishedArticles } from '../../lib/content';
import NewsExplorer from './NewsExplorer';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title:'Noticias | Sopetrán Stereo', description:'Noticias, historias y actualidad de Sopetrán.' };
export default async function NewsPage() {
  const articles = await getPublishedArticles();
  return <><SiteHeader/><main className="news-page"><div className="news-page-intro"><div><p className="eyebrow">● &nbsp; LO QUE PASA EN NUESTRA TIERRA</p><h1>Sopetrán<br/><em>al día.</em></h1></div><div className="news-intro-copy"><span>LA VOZ DE NUESTRA COMUNIDAD</span><p>Las noticias, las historias y la gente que mueven nuestro municipio.</p><Link href="/">Volver al inicio ↗</Link></div><div className="news-doodle" aria-hidden="true">✳</div></div><div className="news-banner"><span>UNA TIERRA · MUCHAS HISTORIAS</span><b>105.4 FM</b></div><NewsExplorer articles={articles.map(a=>({slug:a.slug,title:a.title,category:a.category,summary:a.summary,image_url:a.image_url,published_at:a.published_at?.toISOString() ?? null}))}/></main><footer><div className="footer-brand">Sopetrán <span>Stereo</span><small>105.4 FM · Nuestra tierra. Nuestra gente. Nuestra radio.</small></div><p>Hecho para encontrarnos.</p><Link href="/">Volver al inicio ↑</Link></footer></>;
}
