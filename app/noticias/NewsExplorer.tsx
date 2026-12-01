'use client';
import { useState } from 'react';
import Link from 'next/link';

type NewsItem = { slug:string; title:string; category:string; summary:string; image_url:string; published_at:string | null };
export default function NewsExplorer({articles}:{articles:NewsItem[]}) {
  const [category,setCategory] = useState('Todas');
  const [query,setQuery] = useState('');
  const categories = ['Todas', ...new Set(articles.map(article => article.category))];
  const normalize = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const filtered = articles.filter(article => (category === 'Todas' || article.category === category) && normalize(`${article.title} ${article.summary} ${article.category}`).includes(normalize(query.trim())));
  return <section className="news-explore"><div className="news-tools"><div className="news-filters" aria-label="Filtrar por categoría">{categories.map(item => <button key={item} type="button" onClick={() => setCategory(item)} aria-pressed={category === item}>{item}</button>)}</div><label className="news-search"><span className="sr-only">Buscar noticias</span><input type="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar noticias"/><span aria-hidden="true">⌕</span></label></div><p className="news-count" aria-live="polite">{filtered.length} {filtered.length === 1 ? 'historia' : 'historias'}</p>{filtered.length ? <div className="news-list">{filtered.map(article => <Link href={`/noticias/${article.slug}`} className="news-story" key={article.slug}><div className="news-story-image" style={article.image_url ? {backgroundImage:`url(${JSON.stringify(article.image_url)})`} : undefined}/><div className="news-story-copy"><span>{article.category}</span><h2>{article.title}</h2><p>{article.summary}</p><div className="news-story-bottom"><small>{article.published_at ? new Intl.DateTimeFormat('es-CO',{day:'numeric',month:'long',year:'numeric',timeZone:'America/Bogota'}).format(new Date(article.published_at)) : ''}</small><b aria-hidden="true">↗</b></div></div></Link>)}</div> : <div className="news-empty"><span aria-hidden="true">✳</span><h2>{articles.length ? 'No encontramos historias con esos filtros.' : 'Las historias están por llegar.'}</h2><p>{articles.length ? 'Prueba otra búsqueda o categoría.' : 'Cuando publiquemos noticias, las encontrarás aquí.'}</p>{articles.length > 0 && <button type="button" onClick={() => { setCategory('Todas'); setQuery(''); }}>Ver todas las noticias</button>}</div>}</section>;
}
