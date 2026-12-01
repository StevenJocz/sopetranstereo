const configuredUrl=process.env.SITE_URL || 'https://sopetranstereo.stereoface.online';
function parseSiteUrl(value:string):URL {
  try { const url=new URL(value); if(!['http:','https:'].includes(url.protocol) || url.username || url.password) throw new Error('invalid'); return new URL(url.origin); }
  catch { return new URL('https://sopetranstereo.stereoface.online'); }
}
export const siteUrl=parseSiteUrl(configuredUrl);
export const siteName='Sopetrán Stereo';
export const siteDescription='Escucha Sopetrán Stereo 105.4 FM en vivo. Noticias, cultura, programación y las historias de Sopetrán, Antioquia.';
export const socialImage='/social-preview.jpg';
export const absoluteUrl=(path:string)=>new URL(path,siteUrl).toString();
export function pageMetadata(title:string,description:string,path:string,image?:string) {
  const url=absoluteUrl(path);
  const images=image ? [{url:absoluteUrl(image),alt:title}] : [{url:absoluteUrl(socialImage),width:1200,height:630,alt:'Sopetrán Stereo 105.4 FM, nuestra tierra y nuestra radio'}];
  return {title,description,alternates:{canonical:url},openGraph:{type:'website' as const,siteName,locale:'es_CO',title:`${title} | ${siteName}`,description,url,images},twitter:{card:'summary_large_image' as const,title:`${title} | ${siteName}`,description,images}};
}
export function jsonLd(data:unknown) { return JSON.stringify(data).replace(/</g,'\\u003c'); }
