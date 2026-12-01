import { pageMetadata } from '../../lib/seo';
import DiscoveryPage from '../DiscoveryPage';
import { getDiscovery } from '../../lib/discovery';
export const dynamic='force-dynamic';
export const metadata=pageMetadata('Nuestra gente','Conoce las historias y los personajes que han dejado huella en Sopetrán, Antioquia.','/nuestra-gente');
export default async function Page(){const content=await getDiscovery();return <DiscoveryPage kind="people" items={content.people}/>;}
