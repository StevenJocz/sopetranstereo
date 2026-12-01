import Link from 'next/link';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import type { DiscoveryItem } from '../lib/discovery';
import { absoluteUrl, jsonLd } from '../lib/seo';
import { discoverySlug } from '../lib/discovery-slug';
import Icon from './Icon';

export default function DiscoveryDetail({item,places}:{item:DiscoveryItem;places:boolean}) {
  const back=places?'/nuestra-tierra':'/nuestra-gente';
  const breadcrumbs={'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Inicio',item:absoluteUrl('/')},{'@type':'ListItem',position:2,name:places?'Nuestra tierra':'Nuestra gente',item:absoluteUrl(back)},{'@type':'ListItem',position:3,name:item.title,item:absoluteUrl(`${back}/${encodeURIComponent(item.slug || discoverySlug(item.title))}`)}]};
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:jsonLd(breadcrumbs)}}/><SiteHeader/><main className="discovery-detail"><Link className="discovery-back" href={back}><Icon name="left"/> {places?'Todos los lugares':'Todas las personas'}</Link><div className="discovery-detail-heading"><p className="eyebrow">{item.category}</p><h1>{item.title}<span>.</span></h1><p className="discovery-detail-intro">{item.description}</p></div>{item.image && <><div className="discovery-detail-image" role="img" aria-label={`Imagen de ${item.title}`} style={{backgroundImage:`url(${JSON.stringify(item.image)})`}}/>{item.image_credit && <p className="discovery-image-credit">{item.image_credit}</p>}</>}<article className="discovery-detail-body"><div className="discovery-detail-label">{places?'NUESTRA TIERRA':'NUESTRA GENTE'} <span><Icon name="spark"/></span></div><div>{(item.body || item.description).split(/\n\s*\n/).filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></article><div className="discovery-detail-end"><span>UNA HISTORIA DE SOPETRÁN</span><Link href={back}>Seguir descubriendo <b><Icon name="up-right"/></b></Link></div></main><SiteFooter/></>;
}
