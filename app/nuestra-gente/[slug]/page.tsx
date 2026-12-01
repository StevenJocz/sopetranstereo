import { notFound } from 'next/navigation';
import DiscoveryDetail from '../../DiscoveryDetail';
import { getDiscovery } from '../../../lib/discovery';
import { pageMetadata } from '../../../lib/seo';
export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const item=(await getDiscovery()).people.find(item=>item.slug===slug);return item?pageMetadata(item.title,item.description,`/nuestra-gente/${encodeURIComponent(slug)}`,item.image || undefined):{title:'Página no encontrada',robots:{index:false,follow:false}};}
export default async function Page({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const item=(await getDiscovery()).people.find(item=>item.slug===slug);if(!item)notFound();return <DiscoveryDetail item={item} places={false}/>;}
