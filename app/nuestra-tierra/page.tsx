import { pageMetadata } from '../../lib/seo';
import DiscoveryPage from '../DiscoveryPage';
import { getDiscovery } from '../../lib/discovery';
export const dynamic='force-dynamic';
export const metadata=pageMetadata('Nuestra tierra','Descubre lugares turísticos, paisajes y tradiciones de Sopetrán, Antioquia.','/nuestra-tierra');
export default async function Page(){const content=await getDiscovery();return <DiscoveryPage kind="places" items={content.places}/>;}
