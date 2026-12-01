import type { Metadata } from 'next';
import './style.css';
import RadioProvider from './RadioProvider';
import { getHomeSettings } from '../lib/content';
export const metadata: Metadata = { title: 'Sopetrán Stereo | Aquí suena nuestra tierra', description: 'La música, las historias y la gente de Sopetrán.' };
export default async function Layout({children}:{children:React.ReactNode}) { const settings=await getHomeSettings(); return <html lang="es"><body><RadioProvider streamUrl={settings.stream_url} schedule={settings.schedule_text} scheduleIsDemo={settings.schedule_is_demo}>{children}</RadioProvider></body></html> }
