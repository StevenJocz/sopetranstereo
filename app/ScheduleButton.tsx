'use client';
import { useRadio } from './RadioProvider';
export default function ScheduleButton({className,children}:{className?:string;children:React.ReactNode}) { const {openSchedule}=useRadio();return <button type="button" className={className} onClick={openSchedule}>{children}</button>; }
