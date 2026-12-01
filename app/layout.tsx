import type { Metadata } from 'next';
import './style.css';
import RadioProvider from './RadioProvider';
import { getHomeSettings } from '../lib/content';
import { siteUrl,siteName,siteDescription,socialImage } from '../lib/seo';
export const metadata: Metadata = {
  metadataBase:siteUrl,
  title:{default:'Sopetrán Stereo 105.4 FM | Nuestra radio en vivo',template:'%s | Sopetrán Stereo'},
  description:siteDescription,
  applicationName:siteName,
  formatDetection:{telephone:false,address:false,email:false},
  openGraph:{type:'website',siteName,locale:'es_CO',title:'Sopetrán Stereo 105.4 FM | Nuestra radio en vivo',description:siteDescription,url:siteUrl.toString(),images:[{url:socialImage,width:1200,height:630,alt:'Sopetrán Stereo 105.4 FM, nuestra tierra y nuestra radio'}]},
  twitter:{card:'summary_large_image',title:'Sopetrán Stereo 105.4 FM | Nuestra radio en vivo',description:siteDescription,images:[socialImage]},
  ...(process.env.GOOGLE_SITE_VERIFICATION ? {verification:{google:process.env.GOOGLE_SITE_VERIFICATION}} : {}),
};
export default async function Layout({children}:{children:React.ReactNode}) { const settings=await getHomeSettings(); return <html lang="es-CO"><body><RadioProvider streamUrl={settings.stream_url} schedule={settings.schedule_text} scheduleIsDemo={settings.schedule_is_demo}>{children}</RadioProvider></body></html> }
