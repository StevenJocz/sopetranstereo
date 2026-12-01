import { notFound } from 'next/navigation';
import DiscoveryDetail from '../../DiscoveryDetail';
import { getDiscovery } from '../../../lib/discovery';
export const dynamic='force-dynamic';
export async function generateMetadata({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const item=(await getDiscovery()).places.find(item=>item.slug===slug);return {title:item?`${item.title} | Sopetrán Stereo`:'Lugar no encontrado'};}
export default async function Page({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;const item=(await getDiscovery()).places.find(item=>item.slug===slug);if(!item)notFound();return <DiscoveryDetail item={item} places/>;}
