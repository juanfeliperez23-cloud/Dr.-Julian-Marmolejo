# Dr. Julián Marmolejo — Página web completa

Versión del 30 de noviembre de 2026. Diseño marfil, espresso y champagne; español e inglés; fotografías originales; paquetes y servicios actualizados.

## Qué contiene este paquete

- **PUBLICAR_EN_GITHUB**: página compilada y lista para publicar. No necesita instalar programas ni ejecutar comandos.
- **CODIGO_FUENTE**: código editable React + TypeScript + Vite, fotografías, estilos y pruebas.
- **GUIA_PUBLICACION.html**: guía visual que puedes abrir en tu navegador.

## Publicar sin programar

Se recomienda hacerlo desde un computador, porque permite arrastrar las carpetas completas.

1. Descomprime el ZIP.
2. Entra en https://github.com e inicia sesión.
3. Pulsa **+ → New repository**.
4. Escribe **dr-julian-marmolejo**, selecciona **Public**, activa **Add a README file** y pulsa **Create repository**.
5. Dentro del repositorio entra en **Add file → Upload files**.
6. Abre en tu computador **PUBLICAR_EN_GITHUB**. Arrastra **su contenido**, incluyendo las carpetas **assets** e **images**, al área de carga. No subas el ZIP ni la carpeta contenedora entera.
7. Pulsa **Commit changes**. En la raíz del repositorio deben verse `index.html`, `privacidad.html`, `favicon.svg`, `assets/` e `images/`. También se incluye `.nojekyll`; si tu explorador lo oculta puedes crearlo desde Add file → Create new file, con ese nombre y una línea de comentario.
8. Entra en **Settings → Pages**.
9. En **Build and deployment → Source**, selecciona **Deploy from a branch**.
10. En **Branch**, selecciona **main** y **/(root)**; pulsa **Save**.
11. Espera a que finalice la publicación. En **Settings → Pages** aparecerá **Visit site**. Esa es la URL para Instagram y para compartir con pacientes.

El patrón de la dirección es `https://TU-USUARIO.github.io/dr-julian-marmolejo/`. Sustituye TU-USUARIO por tu nombre real de GitHub. No es una dirección ya publicada.

Guía oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Verificación después de publicar

Abre la URL de Pages, no la URL del repositorio. Comprueba fotografías, Español/English y el acceso Paquetes EE. UU., que activa inglés. Completa el formulario y pulsa Continuar a WhatsApp. Debe abrir el chat del +57 300 833 8430 con la solicitud preparada. Solo se envía cuando el paciente pulsa Enviar dentro de WhatsApp.

Para una campaña en inglés, añade `?lang=en#packages` al final de la dirección de tu sitio.

## Cómo funciona el agendamiento

Esta versión pública es estática. Elige horarios de 30 minutos, de lunes a viernes entre 12:00 y 17:30 y sábados entre 08:00 y 16:30 (hora de Colombia). No ofrece domingos; exige 2 horas de anticipación y permite solicitar hasta 90 días adelante.

**Una solicitud no bloquea el horario ni confirma una reserva.** El paciente envía el mensaje por WhatsApp y el consultorio responde para confirmar. No hay pagos, base de datos de citas ni avisos automáticos al paciente. Las notificaciones en tu celular dependen de la configuración de WhatsApp. Para reservas confirmadas, prevención de cruces y mensajes automáticos en ambos sentidos hay que conectar un servicio de agenda y un proveedor oficial de WhatsApp con sus credenciales. No coloques credenciales en el repositorio público.

## Precios incluidos (USD)

| Servicio o paquete | USD |
|---|---:|
| Resina: 20 carillas | 2.350 |
| Resina: 20 carillas + hospedaje | 2.850 |
| Resina: 20 carillas + hospedaje + vuelos | 3.850 |
| Cerámica | 15.000 |
| Cerámica + hospedaje | 15.800 |
| Cerámica + hospedaje + vuelos | 16.500 |
| Consulta de diagnóstico, 30 minutos | 25 |
| Limpieza dental | 55 |
| Aclaramiento dental | 175 |
| Corona en porcelana, por diente | 430 |

No se presupone cantidad de carillas cerámicas, noches de hospedaje ni rutas de vuelo. Los alcances se confirman con el consultorio.

## Editar el código

Instala Node.js 22.13 o superior. Abre una terminal dentro de **CODIGO_FUENTE** y ejecuta:

```bash
npm install
npm run dev
```

Para comprobar y construir una nueva versión:

```bash
npm test
npm run build
```

La carpeta `dist` contiene la nueva versión publicable. Reemplaza en GitHub el contenido publicado por el contenido de esa carpeta y elimina archivos antiguos que ya no formen parte de la versión actual. Editar el código fuente no modifica por sí solo los archivos compilados que ya subiste.

| Cambio | Archivo |
|---|---|
| Tarifas y paquetes | lib/catalog.ts |
| Horarios y contacto principal | lib/business.ts |
| Portada, casos y preguntas frecuentes | app/page.tsx |
| Secciones de servicios, doctor y contacto | app/practice-sections.tsx |
| Nueva presentación de tratamientos | app/editorial.tsx |
| Estética y adaptación móvil | app/globals.css |
| Formulario y mensaje de solicitud | app/whatsapp-request.tsx |
| Traducciones generales | lib/language.ts |
| Aviso de datos del formulario | privacy.tsx |
| Fotografías | public/images/ |

La versión compilada funciona en una subcarpeta de GitHub Pages y también en un dominio propio. Se genera HTML inicial con contenido visible para buscadores. No garantiza posicionamiento ni tráfico. Conserva las fotografías originales sin modificar los resultados clínicos.

## Solución de errores comunes

- **404**: comprueba que `index.html` esté en la raíz de la rama main y Pages use /(root).
- **Fotos ausentes**: sube la carpeta images con sus nombres originales y respetando mayúsculas/minúsculas.
- **Diseño sin estilos**: falta la carpeta assets o sus archivos no corresponden al mismo build.
- **Ves código en GitHub**: abre Visit site desde Settings → Pages.
- **WhatsApp no abre desde otra aplicación**: abre la web en Safari o Chrome y usa el enlace directo o copia el mensaje preparado.
- **No ves cambios**: revisa que la publicación terminó en Actions y recarga la página.

Esta entrega es un paquete descargable. No modifica ni publica automáticamente un repositorio de tu cuenta.
