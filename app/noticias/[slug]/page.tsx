import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SiteHeader from '../../SiteHeader';
import { getPublishedArticle } from '../../../lib/content';

export const dynamic = 'force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> { const {slug}=await params; const article=await getPublishedArticle(slug); return {title:article ? `${article.title} | Sopetrán Stereo` : 'Noticia no encontrada'}; }
export default async function NewsArticle({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const article=await getPublishedArticle(slug); if(!article) notFound();
  return <><SiteHeader/><main className="article-page"><Link href="/noticias" className="article-back">← Todas las noticias</Link><p className="article-category">{article.category}</p><h1>{article.title}</h1><p className="article-summary">{article.summary}</p><p className="article-meta">SOPETRÁN STEREO {article.published_at && <> · {new Intl.DateTimeFormat('es-CO',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Bogota'}).format(article.published_at)}</>}</p>{article.image_url && <div className="article-image" role="img" aria-label={`Imagen de ${article.title}`} style={{backgroundImage:`url(${JSON.stringify(article.image_url)})`}}/>}<article className="article-body">{article.body.split(/\n\s*\n/).filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</article><Link className="pill outline" href="/noticias">Volver a noticias</Link></main></>;
}
