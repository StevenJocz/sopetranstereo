import Link from 'next/link';
import Icon from '../../../Icon';
import { notFound } from 'next/navigation';
import { requireAdmin } from '../../../../lib/auth';
import { db } from '../../../../lib/db';
import type { Article } from '../../../../lib/content';
import { saveArticle } from '../../actions';

export const dynamic = 'force-dynamic';
export default async function ArticleEditor({params}:{params:Promise<{id:string}>}) {
  await requireAdmin(); const {id} = await params;
  if (id !== 'nueva' && !/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const article = id === 'nueva' ? undefined : (await db().query<Article>('SELECT * FROM news_articles WHERE id=$1', [id])).rows[0];
  if (id !== 'nueva' && !article) notFound();
  return <div className="admin-shell"><header className="admin-header"><Link href="/admin" className="admin-logo">Sopetrán <span>Stereo</span></Link><Link href="/admin"><Icon name="left"/> Volver al panel</Link></header><main className="admin-main admin-editor"><p className="admin-kicker">CONTENIDO EDITORIAL</p><h1>{article ? 'Editar noticia' : 'Nueva noticia'}<span>.</span></h1><p>Escribe la historia, guárdala como borrador o publícala cuando esté lista.</p><form action={saveArticle} className="admin-panel admin-form admin-grid">{article && <input type="hidden" name="id" value={article.id}/>}<label className="admin-wide">Título<input name="title" defaultValue={article?.title} maxLength={180} required/></label><label>Enlace corto (minúsculas y guiones)<input name="slug" defaultValue={article?.slug} pattern="[a-z0-9]+(-[a-z0-9]+)*" placeholder="ejemplo-de-noticia" required/></label><label>Categoría<input name="category" defaultValue={article?.category} placeholder="Cultura, comunidad…" maxLength={60} required/></label><label className="admin-wide">Resumen<textarea name="summary" defaultValue={article?.summary} maxLength={500} rows={3}/></label><label className="admin-wide">Contenido<textarea name="body" defaultValue={article?.body} maxLength={50000} rows={12}/><small>Texto sin formato. Se conservan los párrafos separados por líneas en blanco.</small></label><label className="admin-wide">Imagen (URL HTTPS o ilustración incluida)<input name="image_url" defaultValue={article?.image_url} placeholder="https://…"/><small>Usa una imagen autorizada. Las ilustraciones de ejemplo ya incluidas pueden conservar su ruta local.</small></label><label>Nombre de la fuente<input name="source_name" defaultValue={article?.source_name} placeholder="Nombre del medio o entidad"/></label><label>Enlace HTTPS de la fuente<input name="source_url" type="url" defaultValue={article?.source_url} placeholder="https://…"/></label><label className="admin-wide admin-checkbox"><input type="checkbox" name="is_example" defaultChecked={article?.is_example}/> Marcar como contenido de ejemplo</label><label>Estado<select name="status" defaultValue={article?.status || 'draft'}><option value="draft">Borrador</option><option value="published">Publicada</option></select></label><div className="admin-wide"><button className="admin-primary">Guardar noticia</button></div></form></main></div>;
}
