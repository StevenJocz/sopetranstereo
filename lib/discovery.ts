import 'server-only';
import { db, databaseConfigured } from './db';
import { discoverySlug } from './discovery-slug';

export type DiscoveryItem = {title:string; category:string; description:string; source:string; image:string; slug?:string; body?:string; image_credit?:string};
export type DiscoveryContent = {places:DiscoveryItem[]; people:DiscoveryItem[]};
export const defaultDiscovery:DiscoveryContent = {
  places: [
    {title:'Basílica Nuestra Señora de la Asunción',category:'PATRIMONIO · PARQUE PRINCIPAL',description:'La basílica preside el parque principal y es uno de los referentes arquitectónicos y religiosos de Sopetrán.',source:'https://sopetranantioquia.micolombiadigital.gov.co/sites/sopetranantioquia/content/files/000718/35862_pd_sopetran_vf-2.pdf',image:'/iglesia-sopetran.webp'},
    {title:'Parque La Ceiba',category:'ENCUENTRO · CENTRO',description:'El parque principal, llamado así por su ceiba, reúne memoria, arquitectura y vida cotidiana en el corazón del municipio.',source:'https://sopetranantioquia.micolombiadigital.gov.co/sites/sopetranantioquia/content/files/000718/35862_pd_sopetran_vf-2.pdf',image:''},
    {title:'Salto del Gallinazo',category:'NATURALEZA · CHAGUALAL',description:'Un conjunto de cascadas en la vereda Chagualal, incluido entre los atractivos naturales del municipio.',source:'https://sopetranantioquia.micolombiadigital.gov.co/sites/sopetranantioquia/content/files/000718/35862_pd_sopetran_vf-2.pdf',image:''},
    {title:'Horizontes',category:'PAISAJE · CORREGIMIENTO',description:'Un corregimiento de montaña con paisajes y miradores que hacen parte de la diversidad del territorio sopetranero.',source:'https://www.antioquia.gov.co/images/pdf/anuario2014/es-CO/capitulos/turismo/rutas/cp-16-3-3/occidente/sopetran.html',image:''}
  ],
  people: [
    {title:'José María Villa',category:'INGENIERÍA · MEMORIA',description:'Ingeniero y matemático nacido en Sopetrán, recordado por su papel en el diseño y construcción del Puente de Occidente.',source:'https://www.medellin.unal.edu.co/~sede/noticias/4912-jose-maria-villa-el-genio-antioqueno-que-buscan-sacar-del-anonimato.html',image:'https://periodico.unal.edu.co/uploads/2023/marzo/PeriodicoUNAL-070323-01am.jpg',image_credit:'Foto: Unimedios / Periódico UNAL'},
    {title:'Darío Sevillano',category:'HISTORIA · CULTURA',description:'Cronista, músico y guía que ha compartido historias, fotografías y recuerdos de Sopetrán.',source:'https://www.elcolombiano.com/entretenimiento/turismo/dario-sevillano-memoria-de-sopetran-GF5700080',image:'https://estaticos.elcolombiano.com/documents/10157/0/835x565/28c0/780d565/center/11101/MLJM/image_content_27762373_20170103215630.jpg',image_credit:'Foto: Archivo Donaldo Zuluaga / El Colombiano'}
  ]
};
const defaultBodies:Record<string,string> = {
  'basilica-nuestra-senora-de-la-asuncion': 'En el centro de Sopetrán, la Basílica Menor Nuestra Señora de la Asunción acompaña la vida del parque principal. Su fachada blanca y sus dos torres forman parte de la imagen reconocible del municipio.\n\nEl plan de desarrollo municipal destaca su arquitectura y la imagen de la Virgen Morena de Sopetrán, patrona de los sopetraneros. La basílica es un punto de referencia para quienes recorren el centro y se acercan a la tradición religiosa local.',
  'parque-la-ceiba': 'El parque La Ceiba es el corazón del casco urbano de Sopetrán. Su nombre recuerda el árbol que da identidad a este espacio de encuentro, rodeado por la basílica y otros edificios del centro municipal.\n\nSegún el plan de desarrollo, en el parque se encuentran esculturas de Simón Bolívar y monseñor Medina. Es un lugar desde el que se puede comenzar un recorrido a pie por el centro.',
  'salto-del-gallinazo': 'El Salto del Gallinazo es uno de los atractivos naturales que el municipio identifica en su oferta turística. Se encuentra en la vereda Chagualal y está formado por tres cascadas.\n\nAntes de planear una visita, consulta con las autoridades o prestadores locales las condiciones de acceso, el clima y la disponibilidad de acompañamiento. La información del recorrido puede cambiar.',
  'horizontes': 'Horizontes es uno de los corregimientos de Sopetrán y hace parte de sus paisajes de montaña. La Gobernación de Antioquia lo incluye entre los sitios de interés del municipio.\n\nEl plan de desarrollo municipal menciona su ambiente de pueblo y sus miradores. Para conocer opciones de visita y acceso, consulta la información turística local antes de salir.',
  'jose-maria-villa': 'José María Villa nació en Sopetrán y se destacó como ingeniero y matemático. La Universidad Nacional de Colombia recoge su trayectoria y su contribución a la ingeniería del país.\n\nSu nombre está ligado al Puente de Occidente, una de las obras más reconocidas de la región. Su historia también conecta a Sopetrán con el estudio de las matemáticas, la enseñanza y la construcción de puentes.',
  'dario-sevillano': 'Darío Sevillano ha compartido la memoria de Sopetrán a través de sus relatos, fotografías y escritos. Un perfil publicado por El Colombiano lo presenta como músico, bloguero y guía con un amplio conocimiento de la historia local.\n\nSus recorridos y su trabajo alrededor de las historias del municipio muestran la importancia de conservar los recuerdos y compartirlos con nuevas generaciones.'
};
function complete(items:DiscoveryItem[]):DiscoveryItem[] {
  return items.map(item=>{const slug=item.slug || discoverySlug(item.title);const match=defaultDiscovery.people.find(person=>discoverySlug(person.title)===slug);const image=item.image || match?.image || '';const image_credit=item.image_credit || (image===match?.image ? match?.image_credit : '') || '';return {...item,slug,image,image_credit,body:item.body || defaultBodies[slug] || item.description};});
}
export async function getDiscovery():Promise<DiscoveryContent> {
  if (!databaseConfigured()) return {places:complete(defaultDiscovery.places),people:complete(defaultDiscovery.people)};
  try {
    const result=await db().query<{value:DiscoveryContent}>("SELECT value FROM site_settings WHERE key='discovery'");
    const value=result.rows[0]?.value;
    return {places:complete(Array.isArray(value?.places)?value.places:defaultDiscovery.places),people:complete(Array.isArray(value?.people)?value.people:defaultDiscovery.people)};
  } catch(error) {console.error('No se pudo cargar el contenido de descubrimiento:',error);return {places:complete(defaultDiscovery.places),people:complete(defaultDiscovery.people)};}
}
