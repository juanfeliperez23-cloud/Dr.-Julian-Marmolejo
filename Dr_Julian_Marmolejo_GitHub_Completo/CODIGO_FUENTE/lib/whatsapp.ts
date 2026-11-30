import {BUSINESS_DEFAULTS,openingHours,APPOINTMENT_MINUTES} from './business';
import {dateKey,futureSlot,validPhone} from './rules';
export function contactNumber(value?:string){const normalized=(value||'').replace(/[\s()-]/g,'');return validPhone(normalized)?normalized:BUSINESS_DEFAULTS.phone;}
export function whatsappLink(phone:string,message:string){return `https://wa.me/${contactNumber(phone).replace(/\D/g,'')}?text=${encodeURIComponent(message)}`;}
export function requestTimes(date:string,now=Date.now()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date))return [];
 const d=new Date(date+'T12:00:00-05:00');if(!Number.isFinite(d.getTime())||dateKey(d.toISOString())!==date)return [];
 const h=openingHours(date);if(!h)return [];
 const slots:string[]=[];const end=Date.parse(`${date}T${h.end}:00-05:00`);
 for(let n=Date.parse(`${date}T${h.start}:00-05:00`);n+APPOINTMENT_MINUTES*60000<=end;n+=APPOINTMENT_MINUTES*60000){if(futureSlot(new Date(n).toISOString(),now))slots.push(new Intl.DateTimeFormat('en-GB',{timeZone:'America/Bogota',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date(n)));}return slots;
}
