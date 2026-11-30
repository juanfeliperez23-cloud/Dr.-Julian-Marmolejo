// Contact details and opening hours supplied by the owner on 2026-11-29.
// Street address and privacy email are still awaiting confirmation.
export const APPOINTMENT_MINUTES=30;
export const BUSINESS_DEFAULTS:Record<string,string>={
 phone:'+573008338430',city:'Cali, Colombia',staffConsent:'true',whatsappType:'personal'
};
export const OFFICE_HOURS=[
 {label:'Lunes a viernes',hours:'12:00 m. – 6:00 p. m.'},
 {label:'Sábados',hours:'8:00 a. m. – 5:00 p. m.'}
];
export function openingHours(date:string){
 const weekday=new Date(date+'T12:00:00-05:00').getUTCDay();
 if(weekday===0||!Number.isFinite(weekday))return null;
 return weekday===6?{start:'08:00',end:'17:00'}:{start:'12:00',end:'18:00'};
}
export function assertOfficeHours(date:string,start:string,end:string){
 const hours=openingHours(date);
 if(!hours)throw Error('No hay atención los domingos.');
 if(start<hours.start||end>hours.end)throw Error(`El horario de atención de esta fecha es de ${hours.start} a ${hours.end} (Colombia).`);
}
