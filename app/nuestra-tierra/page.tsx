import DiscoveryPage from '../DiscoveryPage';
import { getDiscovery } from '../../lib/discovery';
export const dynamic='force-dynamic';
export const metadata={title:'Nuestra tierra | Sopetrán Stereo',description:'Descubre los lugares y paisajes de Sopetrán.'};
export default async function Page(){const content=await getDiscovery();return <DiscoveryPage kind="places" items={content.places}/>;}
