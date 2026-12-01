import DiscoveryPage from '../DiscoveryPage';
import { getDiscovery } from '../../lib/discovery';
export const dynamic='force-dynamic';
export const metadata={title:'Nuestra gente | Sopetrán Stereo',description:'Conoce historias de personas vinculadas a Sopetrán.'};
export default async function Page(){const content=await getDiscovery();return <DiscoveryPage kind="people" items={content.people}/>;}
