import ListenButton from './ListenButton';
import Icon from './Icon';
import RadioPlayer from './RadioPlayer';
import PeopleStrip from './PeopleStrip';
import HeroLines from './HeroLines';
import LandDecor from './LandDecor';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import ScheduleSection from './ScheduleSection';
import ServicesSection from './ServicesSection';
import { getServices } from '../lib/services';
import Link from 'next/link';
import { getHomeSettings, getPublishedArticles } from '../lib/content';
import { absoluteUrl, jsonLd } from '../lib/seo';
import type { Metadata } from 'next';

export const metadata:Metadata={alternates:{canonical:absoluteUrl('/')}};

export const dynamic = 'force-dynamic';
export default async function Home() {
  const [home, articles, services] = await Promise.all([getHomeSettings(), getPublishedArticles(), getServices()]);
  const structuredData={'@context':'https://schema.org','@graph':[
    {'@type':'WebSite','@id':`${absoluteUrl('/')}#website`,url:absoluteUrl('/'),name:'Sopetrán Stereo',inLanguage:'es-CO',publisher:{'@id':`${absoluteUrl('/')}#organization`}},
    {'@type':'RadioStation','@id':`${absoluteUrl('/')}#organization`,name:'Sopetrán Stereo',alternateName:'Sopetrán Stereo 105.4 FM',url:absoluteUrl('/'),description:'Emisora comunitaria de Sopetrán, Antioquia, Colombia.',address:{'@type':'PostalAddress',addressLocality:'Sopetrán',addressRegion:'Antioquia',addressCountry:'CO'}}
  ]};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(structuredData)}}/><SiteHeader/>
  <main id="inicio"><section className="hero" style={home.hero_image_url ? {backgroundImage:`url(${JSON.stringify(home.hero_image_url)})`} : undefined}><div className="cloud-field" aria-hidden="true"><i className="cloud cloud-one"/><i className="cloud cloud-two"/><i className="cloud cloud-three"/></div><HeroLines/><div className="hero-copy"><p className="eyebrow"><Icon name="dot"/> &nbsp; SOPETRÁN, ANTIOQUIA — COLOMBIA</p><h1>{home.hero_title_line1}<br/><span>{home.hero_title_line2}</span></h1><div className="stroke"/><p className="lead">{home.hero_description}</p><div className="actions"><ListenButton className="pill red">Escuchar en vivo</ListenButton><Link href="/nuestra-tierra" className="pill outline">Explorar nuestra tierra <b><Icon name="up-right"/></b></Link></div></div><div className="hero-art" role="img" aria-label="Collage de referencia de Sopetrán, su gente y su música"/><div className="hero-tag"><svg className="hero-tag-crown" viewBox="0 0 42 34" fill="none" aria-hidden="true"><path d="M4 8l9 9 5-14 7 13 10-9-3 19-21 1L4 8zM12 31l20-1" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg><span>Nuestra tierra</span><span>Nuestra gente</span><span>Nuestra radio</span></div><span className="frequency">105.4 <small>FM</small></span></section>
  <RadioPlayer whatsappNumber={home.whatsapp_number}/>
  <section className="news section" id="actualidad"><div className="section-title"><h2><i/>Sopetrán al día</h2><p>Noticias, comunidad y actualidad de nuestro municipio.</p><Link className="news-more" href="/noticias">Ver más noticias &nbsp; <Icon name="right"/></Link></div><div className="news-grid">{articles[0] ? <Link className="feature" href={`/noticias/${articles[0].slug}`} style={{backgroundImage:articles[0].image_url ? `linear-gradient(0deg,rgba(0,0,0,.82),transparent 78%),url(${JSON.stringify(articles[0].image_url)})` : 'linear-gradient(135deg,#4b171b,#151515)'}}><div><span>{articles[0].category}{articles[0].is_example && " · EJEMPLO"}</span><h3>{articles[0].title}</h3></div><b><Icon name="up-right"/></b></Link> : <div className="home-news-empty"><span>LAS HISTORIAS DE AQUÍ</span><h3>Pronto, noticias de nuestra tierra.</h3><Link href="/noticias">Ir a noticias <Icon name="right"/></Link></div>}<div className="news-stack">{articles.slice(1,3).map(article=><Link className="news-item" href={`/noticias/${article.slug}`} key={article.id}><div className="news-thumb home-news-thumb" style={article.image_url ? {backgroundImage:`url(${JSON.stringify(article.image_url)})`} : undefined}/><div><span>{article.category}{article.is_example && " · EJEMPLO"}</span><h3>{article.title}</h3></div></Link>)}{articles.length < 2 && <p className="home-news-note">Aquí encontrarás las noticias publicadas por Sopetrán Stereo.</p>}</div><Link className="fruit" href="/nuestra-tierra" style={home.fruit_image_url ? {backgroundImage:`url(${JSON.stringify(home.fruit_image_url)})`} : undefined}><h3>{home.fruit_title}</h3><p>{home.fruit_description}</p><b><Icon name="up-right"/></b></Link></div></section>
  <PeopleStrip people={home.people} illustrative={home.people.some(person=>!person.image_url)}/>
  <ScheduleSection schedule={home.schedule_text} illustrative={home.schedule_is_demo}/>
  <section className="land section" id="tierra"><div><p className="eyebrow">AQUÍ ESTÁ NUESTRA ESENCIA</p><h2>{home.land_title}<br/><em>{home.land_highlight}</em></h2></div><div><p>{home.land_description}</p><a className="pill outline" href="#contacto">Hablemos de nuestra tierra</a></div><LandDecor/></section>
  <section className="land-stories section" aria-label="Historias de nuestra tierra"><div className="land-stories-heading"><span>HECHO DE NUESTRA TIERRA</span>{home.land_stories_are_demo && <small>Historias de ejemplo</small>}</div><div className="land-stories-grid">{home.land_stories.map((story,index)=><article key={index}><span>0{index+1} / SOPETRÁN</span><h3>{story.title}</h3><p>{story.text}</p><b aria-hidden="true"><Icon name="up-right"/></b></article>)}</div></section>
  <ServicesSection content={services}/>
  </main><SiteFooter/></>;
}
