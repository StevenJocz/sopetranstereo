import { readFile } from 'node:fs/promises';
import pg from 'pg';
if (!process.env.DATABASE_URL) throw new Error('Falta DATABASE_URL');
const pool = new pg.Pool({connectionString:process.env.DATABASE_URL,options:'-c search_path=sopetran_stereo'});
const client = await pool.connect();
try {
  const articles = JSON.parse(await readFile(new URL('../data/demo-news.json',import.meta.url),'utf8'));
  await client.query('BEGIN');
  for (const a of articles) await client.query(`INSERT INTO news_articles (id,slug,title,category,summary,body,image_url,source_name,source_url,is_example,status,published_at) VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,true,'published',$10) ON CONFLICT DO NOTHING`,[a.id,a.slug,a.title,a.category,a.summary,a.body,a.image_url,a.source_name,a.source_url,a.published_at]);
  await client.query('COMMIT');
  console.log('Ejemplos añadidos sin modificar noticias existentes.');
} catch (error) { await client.query('ROLLBACK'); throw error; }
finally { client.release(); await pool.end(); }
