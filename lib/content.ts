import 'server-only';
import { db, databaseConfigured } from './db';

export type Article = { id: string; slug: string; title: string; category: string; summary: string; body: string; image_url: string; status: 'draft' | 'published'; published_at: Date | null; updated_at: Date };
export type Person = { name:string; description:string; portrait:string; image_url:string };
export type HomeSettings = { hero_title_line1: string; hero_title_line2: string; hero_description: string; land_title: string; land_highlight: string; land_description: string; hero_image_url:string; fruit_image_url:string; fruit_title:string; fruit_description:string; stream_url:string; whatsapp_number:string; schedule_text:string; people:Person[] };
export const defaultHome: HomeSettings = { hero_title_line1: 'Aquí suena', hero_title_line2: 'Sopetrán.', hero_description: 'La música, las historias y la gente que hacen vibrar nuestra tierra.', land_title: 'Una tierra', land_highlight: 'que vibra.', land_description: 'Entre montañas, música y tradición, Sopetrán tiene historias que merecen ser escuchadas.', hero_image_url:'', fruit_image_url:'', fruit_title:'Tierra de frutas', fruit_description:'Historias, cultivos y la tradición frutera que nos identifica.', stream_url:'', whatsapp_number:'', schedule_text:'', people:[{name:'Doña Luz',description:'Sabor y tradición',portrait:'luz',image_url:''},{name:'Esteban',description:'Talento local',portrait:'esteban',image_url:''},{name:'Don Jorge',description:'Manos del campo',portrait:'jorge',image_url:''},{name:'Mariana',description:'Juventud creativa',portrait:'mariana',image_url:''},{name:'Rosa',description:'Arte y tradición',portrait:'rosa',image_url:''}] };
export async function getHomeSettings(): Promise<HomeSettings> {
  if (!databaseConfigured()) return defaultHome;
  try { const result = await db().query<{value: Partial<HomeSettings>}>('SELECT value FROM site_settings WHERE key = $1', ['home']); return { ...defaultHome, ...result.rows[0]?.value }; }
  catch (error) { console.error('No se pudieron cargar los ajustes:', error); return defaultHome; }
}
export async function getPublishedArticles(): Promise<Article[]> {
  if (!databaseConfigured()) return [];
  try { return (await db().query<Article>("SELECT * FROM news_articles WHERE status = 'published' ORDER BY published_at DESC NULLS LAST, created_at DESC LIMIT 100")).rows; }
  catch (error) { console.error('No se pudieron cargar noticias:', error); return []; }
}
export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  if (!databaseConfigured()) return undefined;
  return (await db().query<Article>("SELECT * FROM news_articles WHERE status = 'published' AND slug = $1", [slug])).rows[0];
}
