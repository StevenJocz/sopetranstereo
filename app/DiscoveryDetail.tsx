import Link from 'next/link';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import type { DiscoveryItem } from '../lib/discovery';

export default function DiscoveryDetail({item,places}:{item:DiscoveryItem;places:boolean}) {
  const back=places?'/nuestra-tierra':'/nuestra-gente';
  return <><SiteHeader/><main className="discovery-detail"><Link className="discovery-back" href={back}>← {places?'Todos los lugares':'Todas las personas'}</Link><div className="discovery-detail-heading"><p className="eyebrow">{item.category}</p><h1>{item.title}<span>.</span></h1><p className="discovery-detail-intro">{item.description}</p></div>{item.image && <><div className="discovery-detail-image" role="img" aria-label={`Imagen de ${item.title}`} style={{backgroundImage:`url(${JSON.stringify(item.image)})`}}/>{item.image_credit && <p className="discovery-image-credit">{item.image_credit}</p>}</>}<article className="discovery-detail-body"><div className="discovery-detail-label">{places?'NUESTRA TIERRA':'NUESTRA GENTE'} <span>✳</span></div><div>{(item.body || item.description).split(/\n\s*\n/).filter(Boolean).map((paragraph,index)=><p key={index}>{paragraph}</p>)}</div></article><div className="discovery-detail-end"><span>UNA HISTORIA DE SOPETRÁN</span><Link href={back}>Seguir descubriendo <b>↗</b></Link></div></main><SiteFooter/></>;
}
