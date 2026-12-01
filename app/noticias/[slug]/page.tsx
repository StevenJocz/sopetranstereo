import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import SiteHeader from '../../SiteHeader';
import SiteFooter from '../../SiteFooter';
import { getPublishedArticle } from '../../../lib/content';
import { absoluteUrl, jsonLd, pageMetadata } from '../../../lib/seo';
import Icon from '../../Icon';

export const dynamic = 'force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata> {
  const {slug}=await params; const article=await getPublishedArticle(slug);
  if(!article)return {title:'Noticia no encontrada',robots:{index:false,follow:false}};
  const data=pageMetadata(article.title,article.summary,`/noticias/${encodeURIComponent(article.slug)}`,article.image_url || undefined);
  return {...data,openGraph:{...data.openGraph,type:'article',...(article.published_at?{publishedTime:article.published_at.toISOString()}:{}),...(article.updated_at?{modifiedTime:article.updated_at.toISOString()}:{})},...(article.is_example?{robots:{index:false,follow:true}}:{})};
}
export default async function NewsArticle({params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params; const article=await getPublishedArticle(slug); if(!article) notFound();
  const structuredData=article.is_example ? null : {'@context':'https://schema.org','@type':'NewsArticle',headline:article.title,description:article.summary,mainEntityOfPage:absoluteUrl(`/noticias/${encodeURIComponent(article.slug)}`),publisher:{'@type':'Organization',name:'Sopetrán Stereo',url:absoluteUrl('/')},...(article.image_url?{image:[absoluteUrl(article.image_url)]}:{}),...(article.published_at?{datePublished:article.published_at.toISOString()}:{}),...(article.updated_at?{dateModified:article.updated_at.toISOString()}:{}),inLanguage:'es-CO'};
  return <>{structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(structuredData)}}/>}<SiteHeader/><main className="article-page"><Link href="/noticias" className="article-back"><Icon name="left"/> Todas las noticias</Link><p className="article-category">{article.category}{article.is_example && ' · EJEMPLO EDITORIAL'}</p><h1>{article.title}</h1><p className="article-summary">{article.summary}</p><p className="article-meta">{article.is_example ? 'REFERENCIA HISTÓRICA' : 'SOPETRÁN STEREO'} {article.published_at && <> · {new Intl.DateTimeFormat('es-CO',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Bogota'}).format(article.published_at)}</>}</p>{article.image_url && <><div className="article-image" role="img" aria-label={article.is_example ? 'Ilustración conceptual' : `Imagen de ${article.title}`} style={{backgroundImage:`url(${JSON.stringify(article.image_url)})`}}/>{article.is_example && <p className="article-illustration">Ilustración conceptual; no es una fotografía del evento.</p>}</>}<article className="article-body">{article.body.split(/\n\s*\n/).filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}{article.source_url && <p className="article-source">Fuente: <a href={article.source_url} target="_blank" rel="noopener noreferrer">{article.source_name} <Icon name="up-right"/></a></p>}</article><Link className="pill outline" href="/noticias">Volver a noticias</Link></main><SiteFooter/></>;
}
