'use client';

import { createContext, useContext, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import ScheduleModal from './ScheduleModal';
import RadioIcon from './RadioIcon';

type RadioState = { playing:boolean; message:string; volume:number; play:()=>Promise<void>; toggle:()=>Promise<void>; changeVolume:(value:number)=>void; openSchedule:()=>void };
const RadioContext = createContext<RadioState | null>(null);
export function useRadio() { const value=useContext(RadioContext); if (!value) throw new Error('RadioProvider no disponible'); return value; }

export default function RadioProvider({children,streamUrl,schedule,scheduleIsDemo}:{children:React.ReactNode;streamUrl:string;schedule:string;scheduleIsDemo:boolean}) {
  const audio=useRef<HTMLAudioElement>(null);
  const [playing,setPlaying]=useState(false), [message,setMessage]=useState('Lista para escuchar'), [volume,setVolume]=useState(1), [scheduleOpen,setScheduleOpen]=useState(false);
  const pathname=usePathname();
  const stream=streamUrl || process.env.NEXT_PUBLIC_RADIO_STREAM_URL || 'https://radio25.virtualtronics.com:20029/;';
  async function play() {
    if (!audio.current || !audio.current.paused) return;
    setMessage('Conectando…');
    try { await audio.current.play(); } catch { setPlaying(false); setMessage('No fue posible conectar'); }
  }
  async function toggle() {
    if (!audio.current) return;
    if (!audio.current.paused) { audio.current.pause(); return; }
    await play();
  }
  function changeVolume(value:number) { setVolume(value); if(audio.current) audio.current.volume=value; }
  return <RadioContext.Provider value={{playing,message,volume,play,toggle,changeVolume,openSchedule:()=>setScheduleOpen(true)}}>
    {children}
    <audio ref={audio} src={stream} preload="none" onPlaying={()=>{setPlaying(true);setMessage('Escuchando en vivo');}} onWaiting={()=>setMessage('Conectando…')} onPause={()=>{setPlaying(false);setMessage('Radio pausada');}} onError={()=>{setPlaying(false);setMessage('No fue posible conectar');}}/>
    <ScheduleModal open={scheduleOpen} onClose={()=>setScheduleOpen(false)} schedule={schedule} illustrative={scheduleIsDemo}/>
    {pathname !== '/' && <aside className="radio-mini" aria-label="Reproductor de Sopetrán Stereo"><button type="button" onClick={toggle} aria-label={playing ? 'Pausar radio' : 'Reproducir radio'}><RadioIcon playing={playing}/></button><div><strong>Sopetrán Stereo <span>105.4 FM</span></strong><small aria-live="polite">{message}</small></div></aside>}
  </RadioContext.Provider>;
}
