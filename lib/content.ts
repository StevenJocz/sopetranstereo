import 'server-only';
import { db, databaseConfigured } from './db';
import demoNews from '../data/demo-news.json';

export type Article = { id: string; slug: string; title: string; category: string; summary: string; body: string; image_url: string; source_name:string; source_url:string; is_example:boolean; status: 'draft' | 'published'; published_at: Date | null; updated_at: Date };
export type Person = { name:string; description:string; portrait:string; image_url:string };
export type LandStory = { title:string; text:string };
export type HomeSettings = { hero_title_line1: string; hero_title_line2: string; hero_description: string; land_title: string; land_highlight: string; land_description: string; land_stories:LandStory[]; land_stories_are_demo:boolean; hero_image_url:string; fruit_image_url:string; fruit_title:string; fruit_description:string; stream_url:string; whatsapp_number:string; schedule_text:string; schedule_is_demo:boolean; people:Person[] };
export const defaultHome: HomeSettings = { hero_title_line1: 'Aquí suena', hero_title_line2: 'Sopetrán.', hero_description: 'La música, las historias y la gente\nque hacen vibrar nuestra tierra.', land_title: 'Una tierra', land_highlight: 'que vibra.', land_description: 'Entre montañas, música y tradición, Sopetrán tiene historias que merecen ser escuchadas.', land_stories:[{title:'Frutas al sol',text:'Sabores, cultivos y manos que nos inspiran a contar la vida del campo.'},{title:'Caminos y memoria',text:'Un recorrido imaginado por los lugares y recuerdos que nos reúnen.'},{title:'Voces que nos unen',text:'Un espacio de ejemplo para las canciones, ideas y relatos de nuestra gente.'}],land_stories_are_demo:true, hero_image_url:'', fruit_image_url:'', fruit_title:'Tierra de frutas', fruit_description:'Historias, cultivos y la tradición frutera que nos identifica.', stream_url:'', whatsapp_number:'573113159280', schedule_text:'06:00 · Buenos días, Sopetrán\n09:00 · Voces de la tierra\n12:00 · El sabor del mediodía\n15:00 · Música para encontrarnos\n18:00 · Atardecer en la radio', schedule_is_demo:true, people:[{name:'Doña Luz',description:'Sabor y tradición',portrait:'luz',image_url:''},{name:'Esteban',description:'Talento local',portrait:'esteban',image_url:''},{name:'Don Jorge',description:'Manos del campo',portrait:'jorge',image_url:''},{name:'Mariana',description:'Juventud creativa',portrait:'mariana',image_url:''},{name:'Rosa',description:'Arte y tradición',portrait:'rosa',image_url:''}] };
const examples: Article[] = demoNews.map(item => ({...item,is_example:true,status:'published' as const,published_at:new Date(item.published_at),updated_at:new Date(item.published_at)}));
export async function getHomeSettings(): Promise<HomeSettings> {
  if (!databaseConfigured()) return defaultHome;
  try { const result = await db().query<{value: Partial<HomeSettings>}>('SELECT value FROM site_settings WHERE key = $1', ['home']); const value=result.rows[0]?.value; return { ...defaultHome, ...value, schedule_is_demo:value?.schedule_is_demo ?? (value?.schedule_text ? false : true) }; }
  catch (error) { console.error('No se pudieron cargar los ajustes:', error); return defaultHome; }
}
export async function getPublishedArticles(): Promise<Article[]> {
  if (!databaseConfigured()) return examples;
  try { return (await db().query<Article>("SELECT * FROM news_articles WHERE status = 'published' ORDER BY published_at DESC NULLS LAST, created_at DESC LIMIT 100")).rows; }
  catch (error) { console.error('No se pudieron cargar noticias:', error); return []; }
}
export async function getPublishedArticle(slug: string): Promise<Article | undefined> {
  if (!databaseConfigured()) return examples.find(article=>article.slug===slug);
  return (await db().query<Article>("SELECT * FROM news_articles WHERE status = 'published' AND slug = $1", [slug])).rows[0];
}

export async function getIndexableArticles():Promise<Pick<Article,'slug'|'updated_at'>[]> {
  if (!databaseConfigured()) return [];
  return (await db().query<Pick<Article,'slug'|'updated_at'>>("SELECT slug, updated_at FROM news_articles WHERE status = 'published' AND is_example = false ORDER BY published_at DESC NULLS LAST, created_at DESC")).rows;
}
