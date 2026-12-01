export type IconName='up-right'|'right'|'left'|'up'|'down'|'search'|'spark'|'music'|'wave'|'equalizer'|'logo'|'dot'|'close'|'plus';
export default function Icon({name,className=''}:{name:IconName;className?:string}) {
  return <svg className={`site-icon ${className}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {name==='up-right' && <path d="M5 19 19 5M7 5h12v12"/>}
    {name==='right' && <path d="M4 12h16m-6-6 6 6-6 6"/>}
    {name==='left' && <path d="M20 12H4m6-6-6 6 6 6"/>}
    {name==='up' && <path d="M12 20V4m-6 6 6-6 6 6"/>}
    {name==='down' && <path d="M12 4v16m-6-6 6 6 6-6"/>}
    {name==='search' && <><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 4.5 4.5"/></>}
    {name==='spark' && <path d="M12 2v20M2 12h20M5 5l14 14M19 5 5 19"/>}
    {name==='music' && <><path d="M10 18V5l8-2v13"/><circle cx="7" cy="18" r="3"/><circle cx="15" cy="16" r="3"/></>}
    {name==='wave' && <path d="M2 12c2.5 0 2.5-5 5-5s2.5 10 5 10 2.5-10 5-10 2.5 5 5 5"/>}
    {name==='equalizer' && <path d="M4 10v4M8 7v10m4-14v18m4-14v10m4-7v4"/>}
    {name==='logo' && <g strokeWidth="3.5"><path d="M4 10v4M9 7v10m5-14v18m5-14v10m4-7v4"/></g>}
    {name==='dot' && <circle cx="12" cy="12" r="5" fill="currentColor" stroke="none"/>}
    {name==='close' && <path d="M5 5l14 14M19 5 5 19"/>}
    {name==='plus' && <path d="M12 5v14M5 12h14"/>}
  </svg>;
}
