import type { Metadata } from 'next';
import './style.css';
export const metadata: Metadata = { title: 'Sopetrán Stereo | Aquí suena nuestra tierra', description: 'La música, las historias y la gente de Sopetrán.' };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="es"><body>{children}</body></html> }
