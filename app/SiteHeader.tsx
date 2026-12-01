import Link from 'next/link';

export default function SiteHeader() {
  return <header className="header"><Link className="brand" href="/"><span className="sound">▮▮▮</span><span><strong>Sopetrán <em>Stereo</em></strong><small>105.4 FM · Líder en sintonía</small></span></Link><nav aria-label="Navegación principal"><Link href="/">Inicio</Link><Link href="/#radio">En vivo</Link><Link href="/noticias">Noticias</Link><Link href="/#programacion">Programación</Link><Link href="/#tierra">Nuestra tierra</Link><Link href="/#gente">Nuestra gente</Link><Link href="/#contacto">Servicios</Link><Link href="/#contacto">Nosotros</Link></nav><Link className="pill red header-cta" href="/#radio">▶ &nbsp; Escuchar en vivo</Link></header>;
}
