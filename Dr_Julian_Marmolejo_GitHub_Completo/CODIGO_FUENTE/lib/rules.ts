export const TZ='America/Bogota';
export const CONSENT='2026-11-29-v1';
export function validPhone(v:unknown):v is string{return typeof v==='string'&&/^\+[1-9]\d{7,14}$/.test(v);}
export function validName(v:unknown):v is string{return typeof v==='string'&&v.trim().length>=3&&v.trim().length<=100&&!/[\r\n<>\x00-\x1f]/.test(v);}
export function validId(v:unknown):v is string{return typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(v);}
export function futureSlot(v:string,now=Date.now()){const n=Date.parse(v);return Number.isFinite(n)&&n>=now+7200000&&n<=now+90*86400000;}
export function formatDate(v:string){return new Intl.DateTimeFormat('es-CO',{timeZone:TZ,day:'numeric',month:'long',year:'numeric'}).format(new Date(v));}
export function formatTime(v:string){return new Intl.DateTimeFormat('es-CO',{timeZone:TZ,hour:'numeric',minute:'2-digit'}).format(new Date(v));}
export function dateKey(v:string){return new Intl.DateTimeFormat('en-CA',{timeZone:TZ,year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date(v));}
export function makeSlots(date:string,start:string,end:string,interval:number,now=Date.now()){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||![start,end].every(t=>/^([01]\d|2[0-3]):[0-5]\d$/.test(t))||![30,45,60].includes(interval))throw Error('Revisa la fecha y el horario.');
 const a=Date.parse(`${date}T${start}:00-05:00`),b=Date.parse(`${date}T${end}:00-05:00`);
 if(!Number.isFinite(a)||dateKey(new Date(a).toISOString())!==date||b<=a||b-a>12*3600000)throw Error('El horario no es válido.');
 const result:string[]=[];for(let n=a;n+interval*60000<=b;n+=interval*60000){const iso=new Date(n).toISOString();if(futureSlot(iso,now))result.push(iso);}
 if(!result.length)throw Error('Elige una fecha entre 2 horas y 90 días a partir de ahora.');return result;
}
