'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import Icon from './Icon';

const links=[['Inicio','/'],['Noticias','/noticias'],['Programación','/#programacion'],['Nuestra tierra','/nuestra-tierra'],['Nuestra gente','/nuestra-gente'],['Servicios','/#servicios'],['Nosotros','/#corporacion']] as const;
export default function MobileMenu(){
  const [open,setOpen]=useState(false);
  const button=useRef<HTMLButtonElement>(null);
  return <div className="mobile-menu" onKeyDown={event=>{if(event.key==='Escape' && open){setOpen(false);button.current?.focus();}}} onBlur={event=>{if(!event.currentTarget.contains(event.relatedTarget as Node | null))setOpen(false);}}>
    <button ref={button} className="mobile-menu-toggle" type="button" aria-label={open?'Cerrar menú':'Abrir menú'} aria-controls="mobile-menu-nav" aria-expanded={open} onClick={()=>setOpen(!open)}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">{open?<path d="M5 5l14 14M19 5L5 19"/>:<path d="M4 7h16M4 12h16M4 17h16"/>}</svg>
    </button>
    <nav id="mobile-menu-nav" className="mobile-menu-nav" aria-label="Menú móvil" hidden={!open}><span className="mobile-menu-label">SOPETRÁN STEREO · 105.4 FM</span>{links.map(([label,href])=><Link key={href} href={href} onClick={()=>setOpen(false)}>{label}<Icon name="up-right"/></Link>)}</nav>
  </div>;
}
