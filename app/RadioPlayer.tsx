'use client';

import { useRadio } from './RadioProvider';
import ScheduleButton from './ScheduleButton';
import RadioIcon from './RadioIcon';

const bars=[14,21,26,18,23,15,20,12,17,23,14,19,11,17,22,13,18,12,20,15,22,13,18,12,16,10,15,12,17,11,14,9];
export default function RadioPlayer({whatsappNumber}:{whatsappNumber:string}) {
  const {playing,message,volume,toggle,changeVolume}=useRadio();
  return <section className="player" id="radio" aria-label="Radio en vivo">
    <div className="player-logo" aria-hidden="true"/><div className="station"><strong>Sopetrán Stereo</strong><small>105.4 FM · {playing ? <>En vivo <span className="live-dot" aria-hidden="true"/></> : 'Nuestra radio'}</small></div>
    <button className="play-button" type="button" onClick={toggle} aria-label={playing ? 'Pausar radio' : 'Reproducir radio'}><RadioIcon playing={playing}/></button>
    <div className="player-divider"/><div className="player-info"><strong>Sopetrán Stereo</strong><small aria-live="polite">{message}</small></div>
    <div className="radio-bars" data-playing={playing} aria-hidden="true">{bars.map((height,index)=><i key={index} style={{height:`${height}px`,animationDelay:`${-(index%9)*.11}s`}}/>)}</div>
    <label className="volume"><svg className="volume-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12"/></svg><span className="sr-only">Volumen</span><input type="range" min="0" max="1" step="0.05" value={volume} onChange={e=>changeVolume(Number(e.target.value))}/></label>
    <a className="whatsapp-placeholder" href={`https://wa.me/${whatsappNumber || '573113159280'}`} target="_blank" rel="noopener noreferrer" aria-label="Abrir WhatsApp de la emisora"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.3-4.3a8.5 8.5 0 1 1 15.7-4.4Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round"/><path d="M8.4 7.7c-.3.1-.7.6-.7 1.3 0 .8.6 1.9 1.5 2.9s2.5 2.1 3.8 2.4c.8.2 1.8.1 2.3-.5.3-.4.4-.9.3-1.1l-1.8-.9c-.2-.1-.4 0-.6.3l-.5.6c-.2.2-.4.2-.7 0-.6-.3-1.1-.7-1.6-1.2-.4-.4-.8-.9-1-1.4-.1-.2-.1-.4.1-.6l.5-.6c.1-.2.1-.4 0-.6l-.8-1.7c-.1-.2-.5-.2-.8-.1Z" fill="currentColor"/></svg></a>
    <ScheduleButton className="schedule"><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="4" y="6" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.7"/><path d="M8 3v5M16 3v5M4 10h16M8 14h3M13 14h3M8 17h3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round"/></svg>Programación</ScheduleButton>
  </section>;
}
