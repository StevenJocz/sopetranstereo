'use server';

import { randomUUID } from 'node:crypto';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { db } from '../../lib/db';
import { createSession, clearSession, requireAdmin } from '../../lib/auth';

const read = (form: FormData, key: string, max: number) => String(form.get(key) ?? '').trim().slice(0, max);

export async function login(form: FormData) {
  const hash = process.env.ADMIN_PASSWORD_HASH;
  const user = process.env.ADMIN_USERNAME;
  if (!hash || !user || !process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_SESSION_SECRET.length < 32) redirect('/admin/ingresar?error=configuracion');
  const limit = await db().query<{attempts: number}>(`UPDATE admin_login_limit SET attempts = CASE WHEN window_start < now() - interval '15 minutes' THEN 1 ELSE attempts + 1 END, window_start = CASE WHEN window_start < now() - interval '15 minutes' THEN now() ELSE window_start END WHERE id = 1 RETURNING attempts`);
  if (!limit.rows[0] || limit.rows[0].attempts > 5) redirect('/admin/ingresar?error=limite');
  const password = String(form.get('password') ?? '');
  const validPassword = Buffer.byteLength(password, 'utf8') <= 72 && await bcrypt.compare(password, hash);
  if (read(form, 'username', 100) !== user || !validPassword) redirect('/admin/ingresar?error=credenciales');
  await db().query('UPDATE admin_login_limit SET attempts = 0, window_start = now() WHERE id = 1');
  await createSession();
  redirect('/admin');
}
export async function logout() { await clearSession(); redirect('/admin/ingresar'); }

export async function saveArticle(form: FormData) {
  await requireAdmin();
  const id = read(form, 'id', 36) || randomUUID();
  const title = read(form, 'title', 180), slug = read(form, 'slug', 180), category = read(form, 'category', 60);
  const summary = read(form, 'summary', 500), body = read(form, 'body', 50000), imageUrl = read(form, 'image_url', 2048);
  const status = form.get('status') === 'published' ? 'published' : 'draft';
  if (!/^[0-9a-f-]{36}$/i.test(id) || !title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug) || !category) throw new Error('Revisa el título, la categoría y el enlace de la noticia.');
  if (status === 'published' && (!summary || !body)) throw new Error('Una noticia publicada necesita resumen y contenido.');
  if (imageUrl) { try { const u = new URL(imageUrl); if (u.protocol !== 'https:') throw new Error(); } catch { throw new Error('La imagen debe tener una dirección HTTPS válida.'); } }
  await db().query(`INSERT INTO news_articles (id, slug, title, category, summary, body, image_url, status, published_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,CASE WHEN $8 = 'published' THEN now() ELSE NULL END)
    ON CONFLICT (id) DO UPDATE SET slug=EXCLUDED.slug,title=EXCLUDED.title,category=EXCLUDED.category,summary=EXCLUDED.summary,body=EXCLUDED.body,image_url=EXCLUDED.image_url,status=EXCLUDED.status,published_at=CASE WHEN EXCLUDED.status = 'published' THEN COALESCE(news_articles.published_at,now()) ELSE NULL END,updated_at=now()`, [id,slug,title,category,summary,body,imageUrl,status]);
  revalidatePath('/'); revalidatePath('/noticias'); revalidatePath('/noticias/[slug]', 'page'); revalidatePath('/admin');
  redirect('/admin');
}
export async function deleteArticle(form: FormData) {
  await requireAdmin(); const id = read(form, 'id', 36);
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error('Identificador inválido');
  await db().query('DELETE FROM news_articles WHERE id=$1', [id]);
  revalidatePath('/'); revalidatePath('/noticias'); revalidatePath('/noticias/[slug]', 'page'); revalidatePath('/admin');
}
export async function saveHome(form: FormData) {
  await requireAdmin();
  const value = { hero_title_line1: read(form,'hero_title_line1',80), hero_title_line2: read(form,'hero_title_line2',80), hero_description: read(form,'hero_description',300), land_title: read(form,'land_title',80), land_highlight: read(form,'land_highlight',80), land_description: read(form,'land_description',500), hero_image_url:read(form,'hero_image_url',2048), fruit_image_url:read(form,'fruit_image_url',2048), fruit_title:read(form,'fruit_title',80), fruit_description:read(form,'fruit_description',300), stream_url:read(form,'stream_url',2048), whatsapp_number:read(form,'whatsapp_number',15), schedule_text:read(form,'schedule_text',5000), people:Array.from({length:5},(_,i)=>({name:read(form,`person_name_${i}`,60),description:read(form,`person_description_${i}`,100),portrait:['luz','esteban','jorge','mariana','rosa'][i],image_url:read(form,`person_image_${i}`,2048)})).filter(x=>x.name || x.description || x.image_url) };
  if ([value.hero_title_line1,value.hero_title_line2,value.hero_description,value.land_title,value.land_highlight,value.land_description,value.fruit_title,value.fruit_description].some(x => !x)) throw new Error('Completa los textos principales.');
  if (value.people.some(x=>!x.name || !x.description)) throw new Error('Cada persona necesita nombre y descripción.');
  if (value.whatsapp_number && !/^[1-9][0-9]{6,14}$/.test(value.whatsapp_number)) throw new Error('El número de WhatsApp debe incluir solo dígitos y el indicativo del país.');
  for (const url of [value.hero_image_url,value.fruit_image_url,value.stream_url,...value.people.map(x=>x.image_url)]) { if (url) { try { if(new URL(url).protocol !== 'https:') throw new Error(); } catch { throw new Error('Las direcciones deben ser HTTPS válidas.'); } } }
  await db().query("INSERT INTO site_settings (key,value) VALUES ('home',$1::jsonb) ON CONFLICT (key) DO UPDATE SET value=EXCLUDED.value,updated_at=now()", [JSON.stringify(value)]);
  revalidatePath('/'); redirect('/admin?guardado=1');
}
