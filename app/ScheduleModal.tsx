'use client';

import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';

type Mode='hoy'|'semana'|'mes';
const dateAtBogota = () => { const parts = new Intl.DateTimeFormat('en-CA',{timeZone:'America/Bogota',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()); const get=(type:string)=>parts.find(part=>part.type===type)?.value; return new Date(`${get('year')}-${get('month')}-${get('day')}T12:00:00Z`); };
const moveDays=(date:Date,days:number)=>{const value=new Date(date);value.setUTCDate(value.getUTCDate()+days);return value;};
const fmt=(date:Date,options:Intl.DateTimeFormatOptions)=>new Intl.DateTimeFormat('es-CO',{...options,timeZone:'UTC'}).format(date);
export default function ScheduleModal({open,onClose,schedule,illustrative}:{open:boolean;onClose:()=>void;schedule:string;illustrative:boolean}) {
  const dialog=useRef<HTMLDialogElement>(null);
  const [date,setDate]=useState<Date | null>(null),[mode,setMode]=useState<Mode>('hoy');
  useEffect(()=>{if(open){setDate(dateAtBogota()); if(!dialog.current?.open) dialog.current?.showModal();} else if(dialog.current?.open) dialog.current.close();},[open]);
  const lines=schedule.split('\n').map(x=>x.trim()).filter(Boolean);
  const current=date;
  const monday=current ? moveDays(current,-((current.getUTCDay()+6)%7)) : null;
  const shift=(direction:number)=>{if(!current)return;if(mode==='mes'){const first=new Date(Date.UTC(current.getUTCFullYear(),current.getUTCMonth()+direction,1,12));setDate(first);}else setDate(moveDays(current,direction*(mode==='semana'?7:1)));};
  const days=mode==='semana' && monday ? Array.from({length:7},(_,i)=>moveDays(monday,i)) : mode==='mes' && current ? Array.from({length:new Date(Date.UTC(current.getUTCFullYear(),current.getUTCMonth()+1,0)).getUTCDate()},(_,i)=>new Date(Date.UTC(current.getUTCFullYear(),current.getUTCMonth(),i+1,12))) : [];
  return <dialog ref={dialog} className="schedule-dialog" onCancel={e=>{e.preventDefault();onClose();}} onClose={onClose} aria-labelledby="schedule-dialog-title">
    <div className="schedule-dialog-head"><div><span>SOPETRÁN STEREO · 105.4 FM</span><h2 id="schedule-dialog-title">Programación</h2></div><button type="button" className="schedule-close" onClick={onClose}>Cerrar <Icon name="close"/></button></div>
    <div className="schedule-dialog-controls"><div className="schedule-tabs" role="group" aria-label="Vista de programación">{(['hoy','semana','mes'] as Mode[]).map(item=><button key={item} type="button" aria-pressed={mode===item} onClick={()=>{setMode(item);if(item==='hoy')setDate(dateAtBogota());}}>{item}</button>)}</div><div className="schedule-date"><button type="button" aria-label="Periodo anterior" onClick={()=>shift(-1)}><Icon name="left"/></button><strong>{current ? fmt(current,mode==='mes'?{month:'long',year:'numeric'}:{weekday:'long',day:'numeric',month:'long',year:'numeric'}) : 'Cargando fecha…'}</strong><button type="button" aria-label="Periodo siguiente" onClick={()=>shift(1)}><Icon name="right"/></button></div></div>
    {days.length>0 && <div className={`schedule-days ${mode}`} aria-label={mode==='mes'?'Días del mes':'Días de la semana'}>{days.map(day=><button type="button" key={day.toISOString()} aria-pressed={current?.getTime()===day.getTime()} onClick={()=>setDate(day)}><small>{fmt(day,{weekday:'short'})}</small>{day.getUTCDate()}</button>)}</div>}
    <p className="schedule-disclaimer">{illustrative ? 'Programación ficticia de ejemplo: los horarios no están confirmados ni vinculados a fechas.' : 'Programación general publicada por la emisora; los horarios no están vinculados a fechas específicas.'}</p>
    {lines.length ? <ul className="schedule-dialog-list">{lines.map((line,index)=>{const [time,...rest]=line.split('·');return <li key={`${index}-${line}`}><span>{rest.length?time.trim():<Icon name="music"/>}</span><strong>{rest.length?rest.join('·').trim():line}</strong><i aria-hidden="true"><Icon name="equalizer"/></i></li>;})}</ul> : <p className="schedule-dialog-empty">Pronto compartiremos la programación de la emisora.</p>}
  </dialog>;
}
