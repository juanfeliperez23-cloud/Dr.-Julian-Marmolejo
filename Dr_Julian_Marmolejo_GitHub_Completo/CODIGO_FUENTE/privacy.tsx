import {createRoot} from 'react-dom/client';
import {useLanguage} from './lib/language';
import './app/globals.css';
function Privacy(){const {lang,setLanguage,t}=useLanguage();return <main className="privacy">
<a href={`./?lang=${lang}`}>← {t('Volver a la página','Back to the website')}</a>
<p><select aria-label="Idioma / Language" value={lang} onChange={e=>setLanguage(e.target.value as 'es'|'en')}><option value="es">Español</option><option value="en">English</option></select></p>
<p className="eyebrow">DR. JULIÁN MARMOLEJO · CALI, COLOMBIA</p>
<h1>{t('Tu solicitud y tus datos','Your request and your data')}</h1>
<h2>{t('Cómo funciona el formulario','How the form works')}</h2>
<p>{t('El formulario prepara en tu navegador un mensaje con tu nombre, fecha y hora preferidas. Al continuar, abre WhatsApp. Debes pulsar Enviar allí para compartir la solicitud con el consultorio. La cita queda pendiente de confirmación personal.','The form prepares a message in your browser with your name and preferred date and time. Continuing opens WhatsApp. You must press Send there to share your request with the office. The appointment remains subject to personal confirmation.')}</p>
<h2>{t('Uso de la información','Use of information')}</h2>
<p>{t('El consultorio utiliza la información que compartes para responderte, coordinar tu valoración y confirmar o modificar tu cita. Este sitio no almacena las solicitudes en una base de datos ni solicita historias clínicas, documentos de identidad o datos de pago.','The office uses the information you share to respond, arrange your consultation and confirm or change your appointment. This website does not store requests in a database or request medical records, identity documents or payment details.')}</p>
<h2>{t('Preferencia de idioma y servicios externos','Language preference and external services')}</h2>
<p>{t('El navegador puede guardar tu idioma preferido en este dispositivo. Los enlaces a WhatsApp e Instagram y la carga de tipografías de Google utilizan servicios externos sujetos a sus propias políticas. El proveedor de alojamiento también puede procesar datos técnicos de conexión.','Your browser may save your preferred language on this device. WhatsApp and Instagram links and Google font loading use external services governed by their own policies. The hosting provider may also process technical connection data.')}</p>
<h2>{t('Contacto','Contact')}</h2>
<p>{t('Para consultar, corregir o solicitar la eliminación de los datos que compartiste con el consultorio, escribe al WhatsApp del Dr. Julián Marmolejo.','To ask about, correct or request deletion of information you shared with the office, contact Dr. Julián Marmolejo through WhatsApp.')}</p>
<a className="btn" href="https://wa.me/573008338430">WhatsApp +57 300 833 8430 ↗</a>
</main>}
createRoot(document.getElementById('root')!).render(<Privacy/>);
