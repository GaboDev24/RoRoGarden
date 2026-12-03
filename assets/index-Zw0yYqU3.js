var Na=Object.defineProperty;var ka=(t,e,a)=>e in t?Na(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var bt=(t,e,a)=>ka(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const p of i.addedNodes)p.tagName==="LINK"&&p.rel==="modulepreload"&&r(p)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const X={tinta:"#2B3A42",aguaProfunda:"#3E5C7A",azulNiebla:"#A9C8E8",celesteAgua:"#BFE6EE",turquesa:"#8ED1CF",menta:"#D9F2E6",salvia:"#A8D5BA",sapo:"#8CC9A1",musgo:"#6FA98A",bosque:"#3F6F5E",crema:"#F6EFC9",acento:"#E8A987",transparent:"transparent"},Ha={".":"transparent",T:"tinta","#":"tinta",P:"aguaProfunda",N:"azulNiebla",A:"celesteAgua",U:"turquesa",M:"menta",V:"salvia",S:"sapo",G:"musgo",B:"bosque",C:"crema",H:"acento"},o={app:{name:"RoRoGarden",tagline:"Tu rincón para aflojar un ratito",back:"← Volver",skip:"Saltar",save:"Guardar",next:"Siguiente",cancel:"Cancelar",delete:"Borrar",edit:"Editar",close:"Cerrar"},home:{title:"RoRoGarden",subtitle:"Tu rincón para aflojar un ratito",enterBtn:"Entrar al jardín",loading:"Ya viene...",peaceNote:"Solo vos, sin presiones",desktopHint:"Presioná Enter o Espacio para interactuar"},jardin:{title:"Tu Jardín",subtitle:"Tomate este ratito para vos.",pausaBtn:"Una pausa",checkinBtn:"¿Cómo llegás hoy?",diarioBtn:"Cerrar el día",historialBtn:"Mis días",semanaBtn:"Semana",ajustesBtn:"Ajustes",decorarBtn:"Acomodar",vestirBtn:"Vestir",coleccionBtn:"Colección",wardrobeHint:"Elegí qué le querés poner a tu sapo:",wardrobeEmptySlot:"Sin prenda",wardrobeDoneBtn:"Listo",frogNamePrompt:"¿Le querés poner un nombre a tu sapo?",frogNamePlaceholder:"Hasta 20 letras...",frogNameSkip:"Dejarlo sin nombre",frogNameSave:"Guardarlo",frogTap:["¡Hola!","Un salto chiquito.","¿Buen día?","¡Croac!"],whatsNewDismiss:"¡Qué bueno!",giftTitle:"Alguien pasó a visitarte.",giftMessage:"Un nuevo compañero para tu jardín.",giftDismiss:"¡Qué lindo!",welcomeBack:"El jardín te estaba esperando.",gridDoneBtn:"Listo",gridHint:"Tocá un casillero para colocar o mover."},coleccion:{title:"Mi colección",emptyHint:"Acá van a aparecer los visitantes y objetos que conseguís.",back:"← Volver",categoryVisitantes:"Visitantes",categoryHongos:"Hongos",categoryPlantas:"Plantas",categoryAgua:"Agua",categoryCielo:"Cielo",categoryCositas:"Cositas",placeBtn:"Acomodar en el jardín",placedBadge:"En el jardín",removeBtn:"Guardar en la colección",doneBtn:"Listo"},moods:{contenta:{id:"contenta",label:"Contenta",description:"Con energía linda y el corazón liviano"},tranquila:{id:"tranquila",label:"Tranquila",description:"En paz, con calma en el cuerpo"},cansada:{id:"cansada",label:"Cansada",description:"El cuerpo pide aflojar y descansar"},tensa:{id:"tensa",label:"Tensa",description:"Con la cabeza a mil o el cuello cargado"},triste:{id:"triste",label:"Triste",description:"Con ganas de un abrazo y silencio"}},checkin:{title:"¿Cómo llegás hoy?",subtitle:"Elegí el sapito que mejor te acompañe ahora.",promptText:"¿Querés dejar algo escrito? (opcional)",placeholder:"Escribí lo que sientas, o dejalo vacío...",savedWarmth:"Gracias por registrar cómo estás. Tu jardín te acompaña.",skippedWarmth:"No pasa nada, está perfecto pasar de largo."},diario:{title:"Cerrar el día",stepMoodTitle:"¿Cómo terminás este día?",stepMoodSubtitle:"No hace falta que hoy tengas ganas de mucho.",step1Title:"Algo lindo de hoy",step1Subtitle:"Un detalle chiquito, una risa, un rayito de sol.",step1Placeholder:"Lo que se te venga a la mente...",step2Title:"Algo que me pesó",step2Subtitle:"Eso que te dejó cansada o te dio vueltas.",step2Placeholder:"Dejalo acá un momento...",step3Title:"Algo que suelto",step3Subtitle:"Lo que ya pasó y hoy no te tenés que llevar a la cama.",step3Placeholder:"Lo suelto para descansar...",finishBtn:"Cerrar la noche",ritualTitle:"El día ya terminó",ritualMessage:"Dejalo acá, el jardín lo guarda.",ritualGoodnight:"Que descanses lindo."},historial:{title:"Mis días",subtitle:"Tus registros guardados, a tu ritmo.",empty:"Todavía no hay nada acá. Cuando quieras, este espacio te espera.",checkinBadge:"Check-in",diarioBadge:"Diario",confirmDelete:"¿Querés borrar este registro? Esta acción no se puede deshacer.",editNoteTitle:"Editar anotación",editedSuccess:"Registro actualizado.",deletedSuccess:"Registro borrado."},pausa:{title:"Una pausa",subtitle:"Elegí algo chiquito para este momento.",otherIdeasBtn:"Otras ideas",respirarCardTitle:"Respirar un rato",respirarCardDesc:"Guía visual con ritmo calmo para vos o con la sala.",respirarBtn:"Ir a respirar",nowNotBtn:"Ahora no",startBtn:"Empezar",filterAll:"Todas"},desafio:{stepLabel:"Paso",stepOf:"de",nextBtn:"Siguiente paso",finishBtn:"Terminar",pauseBtn:"Pausar",resumeBtn:"Reanudar",quitBtn:"Terminar antes",quitWarmth:"Está perfecto. Hasta acá estuvo bien.",doneTitle:"Pausa completada",doneMessage:"Hiciste un ratito para vos. Tu cuerpo y tu voz lo agradecen.",backToGarden:"Volver al jardín"},respirar:{title:"Respirar",subtitle:"Seguí el ritmo del sapito para aflojar.",patternLabel:"Elegí el ritmo:",durationLabel:"Duración:",minute1:"1 minuto",minute2:"2 minutos",minute3:"3 minutos",salaModeTitle:"Con mi sala",salaModeDesc:"Visualización más simple para mostrar con el celu a los chicos.",warning:"Si sentís mareo o incomodidad, volvé a respirar normal.",startBtn:"Empezar a respirar",pauseBtn:"Pausar",resumeBtn:"Reanudar",quitBtn:"Terminar antes",quitWarmth:"Muy bien. Respirar a tu ritmo siempre es lo mejor.",doneTitle:"Hermoso momento",doneMessage:"Volvé a tu ritmo cuando quieras. El jardín te acompaña.",doneMessageSala:"¡Qué lindo respiramos juntos! Ya estamos listos.",backToGarden:"Volver al jardín"},semana:{title:"Mi semana",subtitle:"Un vistazo calmo a lo que fuiste anotando.",prevWeekBtn:"← Semana anterior",nextWeekBtn:"Semana siguiente →",emptyWeekHint:"Esta semana no tuvo registros anotados. Tu jardín te espera siempre.",niceTitle:"Lo lindo de la semana",caredTitle:"Lo que cuidaste",caredSubtitle:"Pausas que te regalaste esta semana:",patternsTitle:"Cosas que noté",dismissPatternBtn:"No mostrar más esta observación",helpLink:"Ayuda y contactos de escucha",closingQuotes:["Cada día tiene su propio ritmo. Gracias por acompañarte.","Un ratito a la vez es más que suficiente.","El jardín te espera siempre con la misma calma.","Hacer una pausa también es parte de avanzar.","A tu tiempo, a tu manera.","Lo que pudiste hoy estuvo bien.","Respirar y soltar un ratito cambia el día.","Tu bienestar vale la pena."]},recordatorios:{title:"Recordatorios suaves",subtitle:"Elegí momentos del día para aflojar. Vos tenés el control total.",backToSettings:"← Volver",vacationLabel:"Descansar de los avisos",vacationDesc:"Silencia los avisos en vacaciones o recesos sin borrar tu configuración.",exportIcsBtn:"Descargar para mi calendario (.ics)",exportIcsDesc:"Agrega estos momentos al calendario de tu celular para que te avise con la app cerrada.",instructionsTitle:"Cómo agregarlo al calendario",instructionsAndroid:'En Android: abrí el archivo .ics descargado con Google Calendar u otra app de calendario y tocá "Agregar todo".',instructionsIos:'En iPhone: tocá el archivo .ics descargado y elegí "Agregar todos los eventos" a tu Calendario de Apple.',timeLabel:"Hora:",daysLabel:"Días:",textLabel:"Mensaje en tu calendario (máx. 40 letras):",saveSuccess:"Configuración guardada."},ayuda:{title:"Ayuda y contactos",subtitle:"RoRoGarden es solo un rincón de bienestar y no reemplaza a un profesional de la salud.",talkWarmth:"Si estás pasando un momento difícil, hablar con alguien de confianza o con un profesional puede ayudar mucho.",emergencyNote:"Si estás en peligro o necesitás ayuda urgente, podés comunicarte ahora con estas líneas gratuitas y oficiales:",callBtn:"Llamar",localResourcesTitle:"Recursos de mi zona",localResourcesEmpty:"Por ahora no hay recursos locales agregados. Podés consultar en tu centro de salud más cercano."},apoyo:{cardTitle:"Un momento para vos",cardMessage:"Estuvieron pesados estos días. No tenés que poder sola. Si querés, hay gente que puede acompañarte.",cardHelpBtn:"Ver opciones",cardDismissBtn:"Ahora no",cardNeverBtn:"No mostrar más este aviso"},ajustes:{title:"Ajustes y Respaldo",privacyNote:"Tus datos viven solo en este celular. Nadie más los ve.",audioTitle:"Sonido y vibración",soundLabel:"Campana suave al cambiar de fase",vibrationLabel:"Vibración suave (si el celular la soporta)",gardenTitle:"Jardín",gardenAnimationsLabel:"Animaciones del jardín",hemisphereLabel:"Hemisferio",hemisphereSur:"Sur (Argentina)",hemisphereNorte:"Norte",weekTitle:"Mi semana y recordatorios",showWeekLabel:'Mostrar "Mi semana" en el jardín',weekDaysLabel:"Días a mostrar en Mi semana:",weekDaysWork:"Lunes a viernes",weekDaysAll:"Toda la semana",showPatternsLabel:'Mostrar "Cosas que noté" (observaciones suaves)',remindersBtn:"Configurar recordatorios y calendario",vacationLabel:"Descansar de los avisos (receso/vacaciones)",supportSuggestionsLabel:"Sugerencias de apoyo cuando los días vengan pesados",helpBtn:"Ayuda y contactos de escucha",exportTitle:"Exportar mis datos",exportDesc:"Descarga un archivo con todos tus registros para guardarlos de respaldo.",exportBtn:"Descargar respaldo (JSON)",importTitle:"Importar respaldo",importDesc:"Si cambiaste de celular o querés recuperar un archivo anterior.",importBtn:"Seleccionar archivo JSON",importConfirm:"Se importarán los registros encontrados. ¿Deseás continuar?",importSuccess:"Se importaron los registros correctamente.",importError:"El archivo seleccionado no tiene un formato válido de RoRoGarden.",resetGardenTitle:"Reiniciar solo el jardín",resetGardenDesc:"Elimina las decoraciones, la colección y el nombre del sapo. No borra los registros de bienestar.",resetGardenBtn:"Reiniciar jardín",resetGardenConfirm1:"¿Seguro que querés reiniciar el jardín? Se pierden los objetos y las decoraciones.",resetGardenConfirm2:"Última confirmación. ¿Continuar?",resetGardenSuccess:"El jardín se reinició.",clearTitle:"Borrar todo",clearDesc:"Elimina permanentemente todos los registros guardados en este dispositivo.",clearBtn:"Borrar todos mis datos",clearFirstConfirm:"¿Seguro que querés borrar todos tus registros? No se podrán recuperar.",clearSecondConfirm:"Última confirmación: se borrará todo definitivamente. ¿Continuar?",clearSuccess:"Se han eliminado todos los datos locales.",storageWarning:"Atención: el almacenamiento local no está disponible o está bloqueado en este navegador. Tus datos no podrán guardarse entre sesiones.",welcomeBtn:"Ver la bienvenida",installBtn:"Instalar la app",aboutBtn:"Acerca de y privacidad"},bienvenida:{step1Title:"Hola, bienvenida 🐸",step1Text:"RoRoGarden es tu rincón personal para aflojar un ratito entre clase y clase. Un jardín tranquilo solo para vos, sin presiones ni obligaciones.",step2Title:"Tus datos son tuyos",step2Text:"Tus datos viven solo en este celular. La app no los envía a ningún lado ni los comparte con nadie.",step2Note:"El servicio que aloja la página puede registrar que alguien la visitó, como cualquier sitio web, pero sin ver lo que escribís adentro.",step3Title:"Todo es opcional",step3Text:"Podés usar lo que quieras y saltear lo que no. Esta app no es terapia ni reemplaza a un profesional de la salud: si necesitás ayuda, siempre podés buscar a alguien de confianza.",step3NameLabel:"¿Le querés poner un nombre a tu sapo? (opcional)",step3NamePlaceholder:"Hasta 20 letras...",step3Disclaimer:"RoRoGarden no es terapia ni consejo médico. Ante cualquier dificultad, hablar con un profesional es la mejor opción.",skipBtn:"Saltar",nextBtn:"Siguiente →",enterBtn:"Entrar al jardín",finishBtn:"Ir al jardín"},instalar:{title:"Instalá la app",subtitle:"¿Por qué conviene instalarla?",whyText:"Cuando instalás RoRoGarden, funciona como una app del celular: se abre a pantalla completa, carga más rápido y tus datos quedan mejor guardados incluso sin conexión.",androidTitle:"En Android (Chrome)",androidSteps:["Abrí esta página en Chrome.","Tocá los tres puntos arriba a la derecha.",'Elegí "Agregar a pantalla de inicio".','Confirmá con "Agregar".'],iosTitle:"En iPhone (Safari)",iosSteps:["Abrí esta página en Safari.","Tocá el ícono de Compartir (el cuadrado con la flecha).",'Elegí "Agregar a pantalla de inicio".','Confirmá con "Agregar".'],installBtnLabel:"Instalar",alreadyInstalled:"✓ Ya está instalada. Podés cerrar esta pantalla.",back:"← Volver"},acerca:{title:"Acerca de y privacidad",versionLabel:"Versión",privacyTitle:"Qué se guarda y dónde",privacyText:"RoRoGarden guarda tus check-ins, diario, decoraciones y preferencias solo en este dispositivo, en el almacenamiento del navegador (localStorage). La app no tiene servidor propio ni envía tus registros a ningún lado.",hostingNote:"El servicio que aloja la página (como GitHub Pages o Cloudflare) puede registrar las visitas al sitio como cualquier sitio web, pero sin recibir el contenido de tus registros.",notTherapy:"Esta app no es terapia ni consejo médico. Ante cualquier dificultad, hablar con un profesional de la salud es siempre la mejor opción.",creditsTitle:"Créditos",creditsText:"Arte y sprites: pixel art original creado para RoRoGarden.",fontCredit:"Tipografía: Press Start 2P, diseñada por CodeMan38, bajo licencia SIL Open Font License 1.1.",licenseNote:"El código fuente no tiene licencia asignada todavía. Ver NOTAS.md.",feedbackTitle:"Comentarios",feedbackEmpty:"",back:"← Volver"},error:{title:"Algo no salió bien",text:"Tus datos están a salvo. Podés volver al jardín o recargar la página.",gardenBtn:"Volver al jardín",reloadBtn:"Recargar"},updateReady:{title:"Hay una versión nueva",text:"Actualizá cuando quieras.",updateBtn:"Actualizar",dismissBtn:"Ahora no"},checkUpdate:{btn:"Comprobar actualizaciones",checking:"Revisando...",upToDate:"Ya tenés la última versión. 🌿",available:"¡Hay una versión nueva!",restartBtn:"Reiniciar y actualizar",errorMsg:"No se pudo verificar. Intentá más tarde."},storageFullWarning:"El almacenamiento de este dispositivo está lleno o no disponible. Te recomendamos exportar una copia de tus datos desde Ajustes."},ra={frog:{viewBox:"0 0 576 512",path:"M368 32c41.7 0 75.9 31.8 79.7 72.5l85.6 26.3c25.4 7.8 42.8 31.3 42.8 57.9 0 21.8-11.7 41.9-30.7 52.7l-144.5 82.1 92.5 92.5 50.7 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-8.5 0-16.6-3.4-22.6-9.4L346.9 360.2c11.7-36 3.2-77.1-25.4-105.7-40.6-40.6-106.3-40.6-146.9-.1L101 324.4c-6.4 6.1-6.7 16.2-.6 22.6s16.2 6.6 22.6 .6l73.8-70.2 .1-.1 .1-.1c3.5-3.5 7.3-6.6 11.3-9.2 27.9-18.5 65.9-15.4 90.5 9.2 24.7 24.7 27.7 62.9 9 90.9-2.6 3.8-5.6 7.5-9 10.9L261.8 416 352 416c17.7 0 32 14.3 32 32s-14.3 32-32 32L64 480C28.7 480 0 451.3 0 416 0 249.6 127 112.9 289.3 97.5 296.2 60.2 328.8 32 368 32zm0 104a24 24 0 1 0 0-48 24 24 0 1 0 0 48z"},heart:{viewBox:"0 0 512 512",path:"M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z"},moon:{viewBox:"0 0 512 512",path:"M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z"},bookOpen:{viewBox:"0 0 512 512",path:"M256 141.3l0 309.3 .5-.2C311.1 427.7 369.7 416 428.8 416l19.2 0 0-320-19.2 0c-42.2 0-84.1 8.4-123.1 24.6-16.8 7-33.4 13.9-49.7 20.7zM230.9 61.5L256 72 281.1 61.5C327.9 42 378.1 32 428.8 32L464 32c26.5 0 48 21.5 48 48l0 352c0 26.5-21.5 48-48 48l-35.2 0c-50.7 0-100.9 10-147.7 29.5l-12.8 5.3c-7.9 3.3-16.7 3.3-24.6 0l-12.8-5.3C184.1 490 133.9 480 83.2 480L48 480c-26.5 0-48-21.5-48-48L0 80C0 53.5 21.5 32 48 32l35.2 0c50.7 0 100.9 10 147.7 29.5z"},gear:{viewBox:"0 0 512 512",path:"M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z"},pen:{viewBox:"0 0 512 512",path:"M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L368 46.1 465.9 144 490.3 119.6c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L432 177.9 334.1 80 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"},trash:{viewBox:"0 0 448 512",path:"M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"},lock:{viewBox:"0 0 384 512",path:"M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z"},flask:{viewBox:"0 0 448 512",path:"M288 0L128 0C110.3 0 96 14.3 96 32s14.3 32 32 32L128 215.5 7.5 426.3C2.6 435 0 444.7 0 454.7 0 486.4 25.6 512 57.3 512l333.4 0c31.6 0 57.3-25.6 57.3-57.3 0-10-2.6-19.8-7.5-28.4L320 215.5 320 64c17.7 0 32-14.3 32-32S337.7 0 320 0L288 0zM192 215.5l0-151.5 64 0 0 151.5c0 11.1 2.9 22.1 8.4 31.8l41.6 72.7-164 0 41.6-72.7c5.5-9.7 8.4-20.6 8.4-31.8z"},wind:{viewBox:"0 0 512 512",path:"M288 32c0 17.7 14.3 32 32 32l40 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L32 112c-17.7 0-32 14.3-32 32s14.3 32 32 32l328 0c48.6 0 88-39.4 88-88S408.6 0 360 0L320 0c-17.7 0-32 14.3-32 32zm64 352c0 17.7 14.3 32 32 32l32 0c53 0 96-43 96-96s-43-96-96-96L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32zM128 512l40 0c48.6 0 88-39.4 88-88s-39.4-88-88-88L32 336c-17.7 0-32 14.3-32 32s14.3 32 32 32l136 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-40 0c-17.7 0-32 14.3-32 32s14.3 32 32 32z"},rotate:{viewBox:"0 0 512 512",path:"M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z"},play:{viewBox:"0 0 448 512",path:"M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"},pause:{viewBox:"0 0 384 512",path:"M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"},stop:{viewBox:"0 0 448 512",path:"M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z"},bell:{viewBox:"0 0 448 512",path:"M224 0c-17.7 0-32 14.3-32 32l0 3.2C119 50 64 114.6 64 192l0 21.7c0 48.1-16.4 94.8-46.4 132.4L7.8 358.3C2.7 364.6 0 372.4 0 380.5 0 400.1 15.9 416 35.5 416l376.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2l-9.8-12.2C400.4 308.5 384 261.8 384 213.7l0-21.7c0-77.4-55-142-128-156.8l0-3.2c0-17.7-14.3-32-32-32zM162 464c7.1 27.6 32.2 48 62 48s54.9-20.4 62-48l-124 0z"},child:{viewBox:"0 0 320 512",path:"M96 64A64 64 0 1 1 224 64 64 64 0 1 1 96 64zm48 320l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32L80 287.8 59.1 321c-9.4 15-29.2 19.4-44.1 10S-4.5 301.9 4.9 287l39.9-63.3C69.7 184 113.2 160 160 160s90.3 24 115.2 63.6L315.1 287c9.4 15 4.9 34.7-10 44.1s-34.7 4.9-44.1-10L240 287.8 240 480c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96-32 0z"},spa:{viewBox:"0 0 576 512",path:"M169.7 227.5c34.3 18.7 64.5 44.1 88.8 74.5 11.1 13.9 21 28.9 29.4 44.8 8.5-15.9 18.3-30.8 29.4-44.8 24.3-30.5 54.5-55.9 88.8-74.5 41.7-22.7 89.4-35.5 139.7-35.5l9.9 0c11.1 0 20.1 9 20.1 20.1 0 148-119.9 267.9-267.9 267.9l-40.2 0C119.9 480 0 360.1 0 212.1 0 201 9 192 20.1 192l9.9 0c50.4 0 98.1 12.8 139.7 35.5zM303.9 38c16.9 15.9 61.4 63.4 89 142.3-40.1 20.2-75.8 48.2-104.9 82.1-29.2-33.9-64.8-61.8-104.9-82.1 27.6-78.9 72.2-126.4 89-142.3 4.3-4.1 10-6 15.9-6s11.6 2 15.9 6z"},desktop:{viewBox:"0 0 576 512",path:"M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l176 0 0 32-48 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-48 0 0-32 176 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L64 64zM512 384L64 384 64 128l448 0 0 256z"},mobile:{viewBox:"0 0 384 512",path:"M80 0C44.7 0 16 28.7 16 64l0 384c0 35.3 28.7 64 64 64l224 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L80 0zm112 432a24 24 0 1 1 0 48 24 24 0 1 1 0-48zM64 64l256 0 0 320L64 384 64 64z"},expand:{viewBox:"0 0 448 512",path:"M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM416 32l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32zM32 352c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64c0-17.7-14.3-32-32-32zm416 0c-17.7 0-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96c0-17.7-14.3-32-32-32z"},shirt:{viewBox:"0 0 640 512",path:"M211.8 0c7.8 0 14.3 5.7 16.7 13.2C240.8 51.9 277.1 80 320 80s79.2-28.1 91.5-66.8C413.9 5.7 420.4 0 428.2 0l12.6 0c22.5 0 44.2 7.9 61.5 22.3L628.5 127.4c6.6 5.5 10.7 13.5 11.4 22.1s-2.1 17.1-7.8 23.6l-56 64c-11.4 13.1-31.2 14.6-44.6 3.5L480 197.7 480 448c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-250.3-51.5 42.9c-13.3 11.1-33.1 9.6-44.6-3.5l-56-64c-5.7-6.5-8.5-15-7.8-23.6s4.8-16.6 11.4-22.1L137.7 22.3C155 7.9 176.7 0 199.2 0l12.6 0z"}};function ee(t,e={}){const a=ra[t],r=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=e.size??"1em";r.setAttribute("viewBox",a.viewBox),r.setAttribute("width",typeof n=="number"?`${n}px`:n),r.setAttribute("height",typeof n=="number"?`${n}px`:n),r.setAttribute("fill","currentColor"),e.className?r.setAttribute("class",`fa-icon ${e.className}`):r.setAttribute("class","fa-icon"),e.ariaLabel?(r.setAttribute("role","img"),r.setAttribute("aria-label",e.ariaLabel)):r.setAttribute("aria-hidden","true");const i=document.createElementNS("http://www.w3.org/2000/svg","path");return i.setAttribute("d",a.path),r.appendChild(i),r}function Aa(t,e={}){const a=ra[t],r=e.size??"1em",n=typeof r=="number"?`${r}px`:r,i=e.className?`fa-icon ${e.className}`:"fa-icon",p=e.ariaLabel?`role="img" aria-label="${e.ariaLabel}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a.viewBox}" width="${n}" height="${n}" fill="currentColor" class="${i}" ${p}><path d="${a.path}"/></svg>`}const za=[".......TTTTTT.......",".....TTSSSSSSTT.....","....TSSSSSSSSSST....","...TSSSSSSSSSSSST...","..TSTCCTSSSSTCCTST..","..TSCTTCSSSSCTTCST..",".TSSCTTCSSSSCTTCSST.",".TSSTCCTSSSSTCCTSST.",".TSSHHSSSSSSSSHHSST.",".TSSSSSSSTSSTSSSSST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSMMMMMMSSGSST.",".TSSSMMMMMMMMMMSSST.","TSSSSMMMMMMMMMMSSSST","TSGSSMMMMMMMMMMSSGST",".TSSSTTMMMMMMTTSSST.","..TTSSSTSSSSTSSSTT..","...TTTT.TTTT.TTTT..."],Ga=[".......TTTTTT.......",".....TTSSSSSSTT.....","....TSSSSSSSSSST....","...TSSSSSSSSSSSST...","..TSSSSSSSSSSSSSST..","..TSSTTSSSSSSTTSST..",".TSSTSSTSSSSTSSTSST.",".TSSSSSSSSSSSSSSSST.",".TSSHHSSSSSSSSHHSST.",".TSSSSSSSTSSTSSSSST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSMMMMMMSSGSST.",".TSSSMMMMMMMMMMSSST.","TSSSSMMMMMMMMMMSSSST","TSGSSMMMMMMMMMMSSGST",".TSSSTTMMMMMMTTSSST.","..TTSSSTSSSSTSSSTT..","...TTTT.TTTT.TTTT..."],ia={id:"frog-idle",frames:[za,Ga],frameMs:1200},La={id:"frog-sleeping",frames:[["......TTTTTTTT......","....TTSSSSSSSSTT....","...TSSSSSSSSSSSST...","..TSSSSSSSSSSSSSST..",".TSSTTTSSSSSSTTTSST.",".TSHHSSSSSSSSSSHHST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSSSSSSSSSGSST.","..TSSSSSSSSSSSSSST..","...TSSSSSSSSSSSST...","....TTSSSSSSSSTT....","......TTTTTTTT......"]]},sa={id:"lilypad",frames:[["........TTTTTTTTTTTT........",".....TTTSSSSSSSSSSSSSTT.....","...TTSSSSVVVVVSSSSSSSSSTT...","..TSSSSVVVVSSSSSSSSSSSSSST..",".TSSSSSVVSSSSSSSSSSSSSSSSST.","TSSSSSSSSSSSSSSSSSTTTTT.....","TSSGGGGGGGGGGGGSTT..........","TSSSSSSSSSSSSSSSSSTTTTT.....",".TSSSSSSSSGSSSSSSSSSSSSSSST.","..TTSSSSSSSGSSSSSSSSSSSSSTT.","....TTTBBBBBBBBBBBBBBTTT....",".......TTTTTTTTTTTTTT......."]]},ja=["........TTTTTT..........","......TTCCCCTTTT.....H..","....TTCCCCTT............","...TCCCCCT..............","...TCCCCT..........H....","..TCCCCT................","..TCHCCT................",".TCCCCT.................",".TCHCCT.......H.........",".TCHCCT......HHH........",".TCCCCT.......H.........",".TCCCCT.................",".THCCCT.................","..TCCCCT................","..TCCCCT..........H.....","...TCCCCT........HHH....","...TCCCCCT........H.....","....TTCCCCTT............","......TTCCCCTTTT........","........TTTTTT.........."],Ba=["........TTTTTT..........","......TTCCCCTTTT.....H..","....TTCCCCTT............","...TCCCCCT.........H....","...TCCCCT.........HHH...","..TCCCCT...........H....","..TCHCCT................",".TCCCCT.................",".TCHCCT.................",".TCHCCT.......H.........",".TCCCCT.................",".TCCCCT.................",".THCCCT.................","..TCCCCT................","..TCCCCT................","...TCCCCT.........H.....","...TCCCCCT..............","....TTCCCCTT............","......TTCCCCTTTT........","........TTTTTT.........."],ca={id:"moon-crescent",frames:[ja,Ba],frameMs:900},Ra={id:"frog-contenta",frames:[["................................","................................","................................","...H.......TTTTTTTTTT.......H...","..HHH....TTSSGSSSSGSSTT....HHH..","...H...TTSGSSSSSSSSSSGSTT...H...","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCTCTSSSSSSTCCTCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSTTTTTTTTSSSSSSSSST..","..TSSSSSSSSSSTHHHHTSSSSSSSSSST..","..TSGSSSSSSSSSTTTTSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},_t={id:"frog-tranquila",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSSSSSSSSSSSSSSSSSSSST....","...TSSSSSSSSSSSSSSSSSSSSSSSST...","...TSSSTSSSSTSSSSSSTSSSSTSSST...","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSTSSSSTSSSSSSSSSST..","..TSSSSSSSSSSSTTTTSSSSSSSSSSST..","..TSGSSSSSSSSSSSSSSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},Pa={id:"frog-cansada",frames:[["................................","..........................PPPP..","............................P...","...........TTTTTTTTTT......P....",".........TTSSGSSSSGSSTT...PPPP..",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSSSSSSSSSSSSSSSSSSSST....","...TSSSTTTTTTSSSSSSTTTTTTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSGGGGSSSSSSSSGGGGSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSSSTTSSSSSSSSSSSST..","..TSSSSSSSSSSSTHHTSSSSSSSSSSST..","..TSGSSSSSSSSSSTTSSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},qa={id:"frog-tensa",frames:[["................................","................................","................................","...........TTTTTTTTTT.......T...",".........TTSSGSSSSGSSTT....TAT..",".......TTSGSSSSSSSSSSGSTT..TAT..","......TTTSSSSSSSSSSSSSSTTT..T...",".....TSSSTTTTSSSSSSTTTTSSST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCCCTSSSSSSTCCCCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSSSSSSSTSTSTSTSSSSSSSSSST..","..TSGSSSSSSSSTSTSTSTSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},Ia={id:"frog-triste",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSTTTTSSSSSSTTTTSST......",".....TSTTSSSSSSSSSSSSSSTTST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCTCTSSSSSSTCCTCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTAAAATSSSSSSTAAAATSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSASSSSSSSSSSSSASSSSSST..","..TSSSHHHASSSSSSSSSSSSAHHHSSST..","..TSSSSSSASSSSSSSSSSSSASSSSSST..","..TSSSSSSSSSSSTTTTSSSSSSSSSSST..","..TSGSSSSSSSSTSSSSTSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},Tt={contenta:Ra,tranquila:_t,cansada:Pa,tensa:qa,triste:Ia},la=["................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSTTTTTTTTSSSSSSSSSST.","..TSSSSSSSSSSSTTTTSSSSSSSSSSSST.",".TSGSSSSSSSSSSSSSSSSSSSSSSSSGST.",".TSSSSSSSSMMMMMMMMMMSSSSSSSSST..","TSSSSSSSMMMMMMMMMMMMMMSSSSSSSST.","TSSSSSSMMMMMMMMMMMMMMMMSSSSSSST.","TSSGSSMMMMMMMMMMMMMMMMMMSSGSSST.","TSSSSMMMMMMMMMMMMMMMMMMMMSSSSST.","TSSSSMMMMMMMMMMMMMMMMMMMMSSSSST.","TSSGSSMMMMMMMMMMMMMMMMMMSSGSSST.",".TSSSSMMMMMMMMMMMMMMMMMMSSSSST..",".TSSSSSSMMMMMMMMMMMMMMSSSSSSST..","..TSSSSSSMMMMMMMMMMMMSSSSSSST...","...TGSSSSSSMMMMMMMMSSSSSSGT.....","...TSSSSSSSSSTTTTSSSSSSSSST.....","....TSSSSSSGT....TGSSSSSSST.....",".....TTTTTT........TTTTTT.......","................................","................................","................................"],da=["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSSSTTTTSSSSSSSSSSSST.","..TSSSSSSSSSSTACASTSSSSSSSSSSST.","..TSGSSSSSSSSSTTTTSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................","................................","................................","................................"],Da={id:"frog-inhaling",frames:[la]},Va={id:"frog-exhaling",frames:[da]},_a={id:"frog-breathing",frames:[la,da],frameMs:4e3},Oa={id:"frog-stretching",frames:[["....TTTT..............TTTT......","...TSSSSST..........TSSSSST.....","...TSGSSST..........TSGSSST.....","....TSSSSST........TSSSSST......",".....TSSSSSTTTTTTTTSSSSST.......","......TTSGSSGSSSSGSSTTST........","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSTTTTTTTTSSSSSSSSSST.","..TSSSSSSSSSTHHHHHHTSSSSSSSSSST.","..TSGSSSSSSSSTTTTTTSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................","................................","................................","................................"]]},$a={id:"frog-ears",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......","..TTTTSSSSSSSSSSSSSSSSSSSSTTTT..",".TSSSSTSSSSSSSSSSSSSSSSSSSTSSSST",".TSGSSTTSSSSTSSSSSSTSSSSTTTSGSST",".TSSSSSTTTTTSSSSSSSSTTTTTSSSSST.","..TSSSTSSSSSSSSSSSSSSSSSSSTSSST.","...TTTSSHHHSSSSSSSSSSSSHHHSSTTT.","....TSSSSSSSSTTTTTTSSSSSSSSST...","....TSSSSSSSSTSSSSTSSSSSSSSST...","....TSGSSSSSSSTTTTSSSSSSSSGST...",".....TSSSSSSMMMMMMMMSSSSSSST....",".....TSSSSSMMMMMMMMMMSSSSST.....",".....TGSSSMMMMMMMMMMMMSSSGT.....",".....TSSSSMMMMMMMMMMMMSSSST.....","......TSSSMMMMMMMMMMMMSSST......",".......TSSMMMMMMMMMMMMSST.......","......TSSSSMMMMMMMMMMMSSST......",".....TSSSSSSSMMMMMMMMSSSSSST....",".....TSSSSSSSSTTTTTSSSSSSSST....","......TGSSSSGT.....TSGSSSST.....",".......TTTTTT.......TTTTTT......","................................","................................","................................","................................","................................"]]},Wa={id:"neutral-leaf",frames:[[".......TT.......","......TVVT......",".....TVVVVT.....","....TVVMMVVT....","...TVVMMMMVVT...","..TVVMMTTMMVVT..","..TVVMMTTMMVVT..",".TVVVMMTTMMVVVT.",".TVVVMMTTMMVVVT.","..TVVMMTTMMVVT..","..TVVMMTTMMVVT..","...TVVMMMMVVT...","....TVVMMVVT....",".....TVTTT......","......TT........","................"]]};function le(t){var r;const e=t.frames[0].length,a=((r=t.frames[0][0])==null?void 0:r.length)??0;return{def:t,currentFrame:0,lastFrameTime:0,width:a,height:e}}function jt(t,e){if(t.def.frames.length<=1)return;const a=t.def.frameMs??600;e-t.lastFrameTime>=a&&(t.currentFrame=(t.currentFrame+1)%t.def.frames.length,t.lastFrameTime=e)}function te(t,e,a,r,n=1){const i=e.def.frames[e.currentFrame],p=Math.max(1,Math.floor(n));for(let s=0;s<i.length;s++){const S=i[s];for(let c=0;c<S.length;c++){const T=S[c],m=Ha[T]??"transparent";m!=="transparent"&&(t.fillStyle=X[m],t.fillRect(a+c*p,r+s*p,p,p))}}}function Oe(t,e){const a=document.createElement("canvas"),r=window.devicePixelRatio??1;a.width=Math.round(t*r),a.height=Math.round(e*r),a.style.width=`${t}px`,a.style.height=`${e}px`,a.style.imageRendering="pixelated";const n=a.getContext("2d");return n.scale(r,r),{canvas:a,ctx:n}}class Ot{constructor(e){bt(this,"instances",new Set);bt(this,"rafId",null);bt(this,"onTick");bt(this,"reducedMotion");this.onTick=e,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches}add(e){this.instances.add(e)}remove(e){this.instances.delete(e)}start(){if(this.rafId!==null)return;const e=a=>{var r;if(!this.reducedMotion)for(const n of this.instances)jt(n,a);(r=this.onTick)==null||r.call(this,a),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}function Ua(t){t.innerHTML="";const e=document.createElement("section");e.className="home-screen",e.setAttribute("role","main"),e.setAttribute("aria-label","Pantalla de inicio de RoRoGarden");const a=document.createElement("style");a.textContent=`
    .home-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-xl) var(--space-md) var(--space-lg);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
    }

    .home-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-sm);
    }

    .home-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      letter-spacing: 0.05em;
      line-height: 2;
      margin: 0;
    }

    .home-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-agua-profunda);
      text-align: center;
      max-width: 260px;
      line-height: 1.5;
      margin: 0;
    }

    .home-scene {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-sm);
      flex: 1;
      justify-content: center;
      margin: var(--space-sm) 0;
    }

    .home-scene canvas {
      display: block;
    }

    .home-footer {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-sm);
      width: 100%;
    }

    .btn-enter {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md) var(--space-xl);
      min-height: var(--touch-target-min);
      min-width: 200px;
      max-width: 100%;
      box-sizing: border-box;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: break-word;
      cursor: pointer;
      line-height: 1.8;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      letter-spacing: 0.03em;
      text-align: center;
    }

    @media (hover: hover) {
      .btn-enter:hover {
        opacity: 0.92;
        transform: translateY(-2px);
      }
    }

    .btn-enter:active {
      transform: translateY(1px) scale(0.98);
    }

    .btn-enter:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 4px;
    }

    .home-note {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-musgo);
      text-align: center;
      margin: 0;
    }

    .desktop-hint {
      display: none;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-bosque);
      text-align: center;
      margin: 0;
      opacity: 0.85;
    }

    @media (min-width: 601px) {
      .desktop-hint {
        display: block;
      }
    }
  `,document.head.appendChild(a);const r=document.createElement("header");r.className="home-header";const n=document.createElement("h1");n.className="home-title",n.textContent="RoRoGarden";const i=document.createElement("p");i.className="home-subtitle",i.textContent="Tu rincón para aflojar un ratito",r.appendChild(n),r.appendChild(i);const p=document.createElement("div");p.className="home-scene",p.setAttribute("aria-hidden","true");const s=5,S=28,c=24,{canvas:T,ctx:m}=Oe(S*s,c*s),v=le(ia),M=le(sa),x=0,l=11,d=4,g=2,C=new Ot(()=>{m.clearRect(0,0,S*s,c*s),te(m,M,x*s,l*s,s),te(m,v,d*s,g*s,s)});C.add(v),C.add(M),C.start(),p.appendChild(T);const f=document.createElement("footer");f.className="home-footer";const b=document.createElement("button");b.className="btn-enter",b.textContent="Entrar al jardín",b.setAttribute("aria-label","Entrar al jardín — próximamente"),b.addEventListener("click",()=>{b.innerHTML="";const A=ee("frog",{size:14});A.style.marginRight="var(--space-xs)",b.appendChild(A),b.appendChild(document.createTextNode(` ${o.home.loading}`)),setTimeout(()=>{window.location.hash="#/jardin"},350)});const y=document.createElement("p");y.className="home-note";const k=ee("heart",{size:12});k.style.marginRight="var(--space-xs)",y.appendChild(k),y.appendChild(document.createTextNode(o.home.peaceNote));const E=document.createElement("p");E.className="desktop-hint",E.textContent="Presioná Enter o Espacio para interactuar",f.appendChild(b),f.appendChild(y),f.appendChild(E),e.appendChild(r),e.appendChild(p),e.appendChild(f),t.appendChild(e),m.clearRect(0,0,S*s,c*s),te(m,M,x*s,l*s,s),te(m,v,d*s,g*s,s);const H=A=>{(A.key==="Enter"||A.key===" ")&&document.activeElement!==b&&(A.preventDefault(),b.click())};return window.addEventListener("keydown",H),()=>{window.removeEventListener("keydown",H),C.stop(),a.remove()}}const Fa=[{id:"antes-de-entrar",name:"Antes de entrar",enabled:!1,time:"07:45",days:[1,2,3,4,5],eventText:"Una pausa para mí"},{id:"media-jornada",name:"Pausa de media jornada",enabled:!1,time:"12:30",days:[1,2,3,4,5],eventText:"Una pausa para mí"},{id:"cierre-dia",name:"Cierre del día",enabled:!1,time:"18:00",days:[1,2,3,4,5],eventText:"Una pausa para mí"}],Ya={1:"MO",2:"TU",3:"WE",4:"TH",5:"FR",6:"SA",7:"SU"};function Ja(t){return typeof t!="string"?!1:t.match(/^([01]\d|2[0-3]):([0-5]\d)$/)!==null}function pa(t){return!(!t||typeof t!="object"||!["antes-de-entrar","media-jornada","cierre-dia"].includes(t.id)||typeof t.enabled!="boolean"||!Ja(t.time)||!Array.isArray(t.days)||t.days.length===0||!t.days.every(e=>typeof e=="number"&&e>=1&&e<=7)||typeof t.eventText!="string"||t.eventText.length===0||t.eventText.length>40)}function Xt(t){return t.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function Xa(t){const e=new TextEncoder;if(e.encode(t).length<=75)return t;const r=[];let n=[],i=!0;const p=75;for(const s of t){const S=Array.from(e.encode(s)),c=i?p:p-1;if(n.length+S.length>c){const m=new TextDecoder().decode(new Uint8Array(n));r.push(i?m:" "+m),n=[...S],i=!1}else n.push(...S)}if(n.length>0){const S=new TextDecoder().decode(new Uint8Array(n));r.push(i?S:" "+S)}return r.join(`\r
`)}function Qa(t){const e=t.filter(i=>i.enabled),a=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RoRoGarden//NONSGML RoRoGarden PWA//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH"],r={1:"20260105",2:"20260106",3:"20260107",4:"20260108",5:"20260109",6:"20260110",7:"20260111"};for(const i of e){const[p,s]=i.time.split(":"),S=parseInt(p,10),c=parseInt(s,10);let T=c+10,m=S;T>=60&&(T-=60,m=(m+1)%24);const v=String(S).padStart(2,"0"),M=String(c).padStart(2,"0"),x=String(m).padStart(2,"0"),l=String(T).padStart(2,"0"),d=[...i.days].sort((A,L)=>A-L),g=d[0]??1,C=r[g],f=`${C}T${v}${M}00`,b=`${C}T${x}${l}00`,y=d.map(A=>Ya[A]).join(","),k=Xt(i.eventText),E=Xt("Un ratito para aflojar. RoRoGarden te acompaña."),H=`roro-reminder-${i.id}@rorogarden.app`;a.push("BEGIN:VEVENT"),a.push(`UID:${H}`),a.push("DTSTAMP:20261102T000000Z"),a.push(`DTSTART:${f}`),a.push(`DTEND:${b}`),a.push(`RRULE:FREQ=WEEKLY;BYDAY=${y}`),a.push(`SUMMARY:${k}`),a.push(`DESCRIPTION:${E}`),a.push("TRANSP:TRANSPARENT"),a.push("BEGIN:VALARM"),a.push("ACTION:DISPLAY"),a.push(`DESCRIPTION:${k}`),a.push("TRIGGER:PT0S"),a.push("END:VALARM"),a.push("END:VEVENT")}return a.push("END:VCALENDAR"),a.map(i=>Xa(i)).join(`\r
`)+`\r
`}function Ka(t,e,a,r,n){if(r)return null;const i=e.getDay(),p=i===0?7:i,s=e.getHours()*60+e.getMinutes();for(const S of t){if(!S.enabled||!S.days.includes(p)||a[S.id]===n)continue;const[c,T]=S.time.split(":").map(v=>parseInt(v,10)),m=c*60+T;if(s>=m&&s<m+15)return S}return null}const Ct={WINDOW_DAYS:10,MIN_DIFFICULT_DAYS_IN_WINDOW:6,CONSECUTIVE_DIFFICULT_RECENT:3,COOLDOWN_DAYS:21};function Qt(t){return t==="triste"||t==="tensa"}function Kt(t,e){const a=t.filter(r=>r.date===e&&(r.type==="checkin"||r.type==="diario")).sort((r,n)=>n.createdAt.localeCompare(r.createdAt));for(const r of a)if("mood"in r.data&&r.data.mood)return r.data.mood;return null}function Za(t,e){const a=new Date(`${t}T00:00:00`),r=new Date(`${e}T00:00:00`),n=Math.abs(a.getTime()-r.getTime());return Math.round(n/(1e3*60*60*24))}function eo({entries:t,currentDateStr:e,lastNoticeDateStr:a,supportSuggestionsEnabled:r,vacationMode:n}){if(!r||n||a&&Za(e,a)<Ct.COOLDOWN_DAYS)return!1;const i=Array.from(new Set(t.filter(c=>(c.type==="checkin"||c.type==="diario")&&c.date<=e).map(c=>c.date))).sort((c,T)=>T.localeCompare(c));if(i.length<Ct.CONSECUTIVE_DIFFICULT_RECENT)return!1;const p=i.slice(0,Ct.CONSECUTIVE_DIFFICULT_RECENT);for(const c of p){const T=Kt(t,c);if(!T||!Qt(T))return!1}let s=0;const S=new Date(`${e}T00:00:00`);for(let c=0;c<Ct.WINDOW_DAYS;c++){const T=new Date(S);T.setDate(T.getDate()-c);const m=T.getFullYear(),v=String(T.getMonth()+1).padStart(2,"0"),M=String(T.getDate()).padStart(2,"0"),x=`${m}-${v}-${M}`,l=Kt(t,x);l&&Qt(l)&&s++}return s>=Ct.MIN_DIFFICULT_DAYS_IN_WINDOW}const pt=4,Et="roro_entry_",ft="roro_garden_state",ma="RoRoGarden",to={1:t=>({...t,version:2}),2:t=>({...t,version:3}),3:t=>({...t,version:4})},kt={version:4,obtainedItemIds:[],placedDecorations:[],frogName:null,lastGiftDate:null,gardenAnimationsEnabled:!0,hemisphere:"sur",frogNameAnswered:!1,frogOutfit:{},showWeekInGarden:!0,weekShowWeekend:!1,showPatterns:!1,dismissedPatternIds:[],reminders:Fa,vacationMode:!1,lastSupportNoticeDate:null,supportSuggestionsEnabled:!0,dismissedInAppReminders:{}},mt=new Map;function st(){try{if(typeof window>"u"||!window.localStorage)return!1;const t="__roro_test__";return window.localStorage.setItem(t,"1"),window.localStorage.removeItem(t),!0}catch{return!1}}function wt(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${r}`}function $t(t,e,a){return a?`${t}_${e}_${a}`:`${t}_${e}`}function Sa(t,e,a=wt()){const r=Date.now().toString(),n=new Date().toISOString(),i={id:$t(t,a,r),version:pt,type:t,date:a,createdAt:n,updatedAt:n,data:e};return ht(i)}function Bt(t){let e={...t},a=Number(e.version??1);for(;a<pt;){const r=to[a];typeof r=="function"&&(e=r(e)),a+=1,e.version=a}return e}function ht(t){try{const e={...t,version:pt,updatedAt:new Date().toISOString()},a=`${Et}${e.id}`,r=JSON.stringify(e);if(st()?window.localStorage.setItem(a,r):mt.set(a,r),typeof document<"u")try{document.dispatchEvent(new CustomEvent("roro:dataChanged"))}catch{}return{success:!0,data:e}}catch{return{success:!1,error:"No se pudo guardar el registro localmente. El jardín seguirá funcionando."}}}function Nt(){try{const t=[];if(st())for(let e=0;e<window.localStorage.length;e++){const a=window.localStorage.key(e);if(a&&a.startsWith(Et)){const r=window.localStorage.getItem(a);if(r)try{const n=JSON.parse(r);t.push(Bt(n))}catch{}}}else for(const[e,a]of mt.entries())if(e.startsWith(Et))try{t.push(Bt(JSON.parse(a)))}catch{}return t.sort((e,a)=>e.date!==a.date?a.date.localeCompare(e.date):a.createdAt.localeCompare(e.createdAt)),{success:!0,data:t}}catch{return{success:!1,data:[],error:"No se pudieron recuperar los registros guardados."}}}function ao(t){try{const e=`${Et}${t}`;return st()?window.localStorage.removeItem(e):mt.delete(e),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudo eliminar el registro."}}}function oo(){try{if(st()){const t=[];for(let e=0;e<window.localStorage.length;e++){const a=window.localStorage.key(e);a&&a.startsWith(Et)&&t.push(a)}for(const e of t)window.localStorage.removeItem(e)}return mt.clear(),ua(),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudieron borrar todos los registros."}}}function Le(){try{let t=null;if(st()?t=window.localStorage.getItem(ft):t=mt.get(ft)??null,!t)return{...kt};const e=JSON.parse(t);return{...kt,...e,version:pt}}catch{return{...kt}}}function K(t){try{const e={...t,version:pt},a=JSON.stringify(e);if(st()?window.localStorage.setItem(ft,a):mt.set(ft,a),typeof document<"u")try{document.dispatchEvent(new CustomEvent("roro:dataChanged"))}catch{}return{success:!0,data:e}}catch{return{success:!1,error:"No se pudo guardar el jardín."}}}function ua(){try{return st()?window.localStorage.removeItem(ft):mt.delete(ft),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudo reiniciar el jardín."}}}function no(){try{const t=Nt();if(!t.success||!t.data)return{success:!1,error:"Error al reunir los registros para exportar."};const e=Le(),a={app:ma,version:pt,exportedAt:new Date().toISOString(),entries:t.data,gardenState:e};return{success:!0,data:JSON.stringify(a,null,2)}}catch{return{success:!1,error:"No se pudo generar el archivo de respaldo."}}}function ro(t){try{let e;try{e=JSON.parse(t)}catch{return{success:!1,error:"El archivo no contiene un JSON válido."}}if(!e||e.app!==ma||!Array.isArray(e.entries))return{success:!1,error:"El archivo no corresponde a un respaldo válido de RoRoGarden."};for(const n of e.entries)if(!n||typeof n!="object"||!n.id||!n.type||!n.date||!n.data)return{success:!1,error:"El archivo contiene registros incompletos o corruptos. No se modificaron tus datos."};let a=null;if(e.gardenState&&typeof e.gardenState=="object"){const n=e.gardenState,i=!Array.isArray(n.placedDecorations)||n.placedDecorations.every(m=>typeof m.id=="string"&&typeof m.catalogId=="string"&&typeof m.x=="number"&&m.x>=0&&m.x<=4&&typeof m.y=="number"&&m.y>=0&&m.y<=4),p=n.frogName===null||typeof n.frogName=="string"&&n.frogName.length<=20,s=!("reminders"in n)||Array.isArray(n.reminders)&&n.reminders.every(m=>pa(m)),S=(n.weekShowWeekend===void 0||typeof n.weekShowWeekend=="boolean")&&(n.showWeekInGarden===void 0||typeof n.showWeekInGarden=="boolean")&&(n.showPatterns===void 0||typeof n.showPatterns=="boolean")&&(n.vacationMode===void 0||typeof n.vacationMode=="boolean")&&(n.supportSuggestionsEnabled===void 0||typeof n.supportSuggestionsEnabled=="boolean"),c=n.dismissedPatternIds===void 0||Array.isArray(n.dismissedPatternIds)&&n.dismissedPatternIds.every(m=>typeof m=="string"),T=n.frogOutfit===void 0||typeof n.frogOutfit=="object"&&n.frogOutfit!==null&&!Array.isArray(n.frogOutfit)&&["cabeza","ojos","cuerpo","patitas"].every(m=>n.frogOutfit[m]===void 0||n.frogOutfit[m]===null||typeof n.frogOutfit[m]=="string");if(!i||!p||!s||!S||!c||!T)return{success:!1,error:"La configuración del jardín en el archivo no es válida. No se modificaron tus datos."};a={...kt,...n,version:pt}}let r=0;for(const n of e.entries){const i=Bt(n);ht(i).success&&r++}return a&&K(a),{success:!0,data:{imported:r}}}catch{return{success:!1,error:"Ocurrió un error inesperado al importar el respaldo."}}}function io(t=new Date){const e=t.getHours();return e>=6&&e<9?"amanecer":e>=9&&e<19?"dia":e>=19&&e<21?"atardecer":"noche"}function so(t=new Date,e="sur"){const a=t.getMonth()+1,r=t.getDate(),n=a*100+r;let i;return n>=321&&n<=620?i="otono":n>=621&&n<=920?i="invierno":n>=921&&n<=1220?i="primavera":i="verano",e==="sur"?i:{verano:"invierno",otono:"primavera",invierno:"verano",primavera:"otono"}[i]}function co(t=new Date,e="sur"){const a=io(t),r=so(t,e),n=a==="noche";let i,p,s,S;switch(a){case"amanecer":i="menta",p="crema",s="turquesa";break;case"dia":i="azulNiebla",p="celesteAgua",s="celesteAgua";break;case"atardecer":i="acento",p="salvia",s="aguaProfunda";break;case"noche":default:i="tinta",p="aguaProfunda",s="aguaProfunda";break}switch(r){case"primavera":S="sapo";break;case"verano":S="bosque";break;case"otono":S="acento";break;case"invierno":S="musgo";break}const c={primavera:"Primavera",verano:"Verano",otono:"Otoño",invierno:"Invierno"},T={amanecer:"Amanecer",dia:"Día",atardecer:"Atardecer",noche:"Noche"};return{timeOfDay:a,season:r,hemisphere:e,skyColors:{top:X[i],bottom:X[p]},waterColor:X[s],foliageColor:X[S],isNight:n,label:`${c[r]} · ${T[a]}`}}const lo={visitantes:"Visitantes",hongos:"Hongos",plantas:"Plantas",agua:"Agua",cielo:"Cielo",cositas:"Cositas"},po={id:"vis-sapito-menta",frames:[["................","................","................","......TTTT......","....TTMGGMTT....","...TTTMMMMTTT...","..TTCTTMMTCTTT..","..TTTTTMMTTTTT..",".TMMTTMMMMTTMMT.",".THHMMMMMMMMHHT.","..TMMMTMMTMMMT..","..TMMMMTTMMMMT..","...TMCCCCCCMT...","..TMCCCCCCCCMT..","...TTTTTTTTTT...","................"],["................","................","................","......TTTT......","....TTMGGMTT....","...TMMMMMMMMT...","..TMTTMMMMTTMT..","..TTMMTMMTMMTT..",".TMMMMMMMMMMMMT.",".THHMMMMMMMMHHT.","..TMMMTMMTMMMT..","..TMMMMTTMMMMT..","...TMCCCCCCMT...","..TMCCCCCCCCMT..","...TTTTTTTTTT...","................"]],frameMs:1400},mo={id:"vis-sapito-dorado",frames:[["................","................","................","......TTTT......","....TTHCCHTT....","...TTTHHHHTTT...","..TTCTTHHTCTTT..","..TTTTTHHTTTTT..",".THHTTHHHHTTHHT.",".THHHHHHHHHHHHT.","..THHHTHHTHHHT..","..THHHHTTHHHHT..","...THCCCCCCHT...","..THCCCCCCCCHT..","...TTTTTTTTTT...","................"]]},So={id:"vis-rana-lunita",frames:[["................","..........H.....",".............H..","......TTTT......","....TTNPPNTT....","...TTTNNNNTTT...","..TTTCTNNTTCTT..","..TTTTTNNTTTTT..",".TNNTTNNNNTTNNT.",".THHNNNNNNNNHHT.","..TNNNTNNTNNNT..","..TNNNNTTNNNNT..","...TNMMMMMMNT...","..TNMMMMMMMMNT..","...TTTTTTTTTT...","................"]]},uo={id:"vis-sapo-abuelo",frames:[["............PPP.",".............P..","............PPP.","......TTTT......","...CCCCGGCCCC...","..TGGGGGGGGGGT..","..TGTTGGGGTTGT..",".TGTGGTGGTGGTGT.",".TGGGGGGGGGGGGT.",".THHGGGGGGGGHHT.",".TGGGGTGGTGGGGT.","..TGGGGTTGGGGT..","..TGGSSSSSSGGT..","..TGSSSSSSSSGT..","...TTTTTTTTTT...","................"]]},To={id:"vis-sapito-bebe",frames:[["................","................","................","...TTT....TTT...","..TSCCT..TCCST..","..TSCTSTTSCTST..","...TSSSSSSSST...","...TSSSSSSSST...","...HSSSSSSSSH...","...TSSTSSTSST...","...TSSSTTSSST...",".AAAAAAAAAAAAAA.",".AAUUAAUUAAUUAA.","..AUAAUAAUAAUA..","................","................"]]},fo={id:"hongo-calido",frames:[["................",".....TTTTTT.....","...TTHHHHHHTT...","..THCCHHHHHHHT..","..TCHHHHHHHHHT..",".THHHHHHHHHHHHT.",".TTTTTTTTTTTTTT.","..CCTCCTCCTCCT..","...TTTTTTTTTT...","....TTMMMMTT....","....TMTMMTMT....","...TMHMTTMHMT...","...TMMMMMMMMT...","....TTMMMMTT....","......TTTT......","................"]]},ho={id:"hongo-doble",frames:[["................","...TTTT.........",".TTHHHHTT.......",".THCCHHHT.......","THCHHHHHHT......","TTTTTTTTTT......",".CCTCCTCC..TTT..","..TTTTTT..TCCCT.","...TMMT..TTTTTTT","..TTMMTT..HHTHH.","..TTMMTT...TTT..","..HMTTMH..TTMMT.","..TMMMMT..TMMMT.","..TTTTTTTTTTTT..","TTGGGGGGGGGGGGTT","..TTTTTTTTTTTT.."]]},vo={id:"hongo-crema",frames:[["................","................",".....TTTTTT.....","...TTCCCCHCTT...","..TCCHCCCCCCCT..","..THCCCCCCCHCT..","..TTTTTTTTTTTT..","...HHTHHTHHTH...","....TTTTTTTT....","....TTMMMMTT....","....TMTMMTMT....","...TMHMTTMHMT...","....TMMMMMMT....","....TTMMMMTT....","......TTTT......","................"]]},go={id:"hongo-musgoso",frames:[["................",".....TTTTTT.....","...TTGGGGGGTT...","..TGVVGGGGGGGT..","..TGGGGGGGVGGT..",".TGGGGVGGGGGGGT.",".TTTTTTTTTTTTTT.","..VVTVVTVVTVVT..","...TTTTTTTTTT...","....TSTSSTST....","...TSHSTTSHST...","...TSSSSSSSST...","....TSSSSSST....","..TTTTTTTTTTTT..",".TTGGGGGGGGGGTT.","...TTTTTTTTTT..."]]},bo={id:"planta-juncos",frames:[["....TT....TT....","...THHT..THHT...","...TCHT..TCHT...","...TCHT..TCHT...","...THHT..THHT...","...TTTT..TTTT...","....TG....TG....","....TG....TG....","....TG....TG....","....TGT..TTG....","....TGTTTTTG....","....TGTSSTTG....","....TGTTTTTG....","..TTTTSSSSTTTT..",".TTSGSSSSGSSGTT.","...TTTTTTTTTT..."],[".....TT....TT...","....THHT..THHT..","....TCHT..TCHT..","....TCHT..TCHT..","....THHT..THHT..","....TTTT..TTTT..",".....TG....TG...","....TG....TG....","....TG....TG....","....TGT..TTG....","....TGTTTTTG....","....TGTSSTTG....","....TGTTTTTG....","..TTTTSSSSTTTT..",".TTSGSSSSGSSGTT.","...TTTTTTTTTT..."]],frameMs:1200},Co={id:"planta-helecho",frames:[["................","................","................","................",".......TT.......","......TSGT......","...T..TSGT..T...","..TGTTTSGTTTGT..","..TGGSTSGTVGGT..","..TVGSTSGTSGST..","TTTTTGTSGTGTTTTT","TGSSSTTSGTTVVSGT","TSGGGSTSGTSGGGST","TTVVSGTSGTGSSSTT","..TTTTTTTTTTTT..",".....TTTTTT....."]]},xo={id:"planta-flor-loto",frames:[["................","................","................","................",".......TT.......",".......TT.......","...TTTTCCTTTT...","...THHTHCTHHT...","..TTHHTCHTHHTT..","TTHTTHTHCTHTTHTT",".THHTHTCCTHTHHT.","..THHTTCCTTHHT..","...TTTTTTTTTT...",".TTVVSTTTTSSSTT.",".TTTTSSSSSSTTTT.",".....TTTTTT....."]]},yo={id:"planta-trebol",frames:[["................",".......TT.......","......TVVT......",".....TMMVVT.....",".....TVVVST.....","....TTVVSVTT....","...TVVTTTTVVT...","..TMMVVTTVVMMT..","..TVVVVTSVVVVT..","..TVVSVTTVSVVT..","...TTTT..TTTT...",".......TG.......",".......TG.......",".......TG.......",".......TG.......","................"]]},Mo={id:"planta-brote",frames:[["................","................","................","..TTTTT..TTTTT..",".TVMMVVTTVVMMVT.","..TVVVSTTSVVVT..","...TTTTTGTTTT...",".......TG.......",".......TG.......",".......TG.......",".......TG.......",".......TG.......",".......TG.......","..TTTTTTTTTTTT..",".TGGBGGGBGGBGGT.","..TTTTTTTTTTTT.."]]},Eo={id:"agua-nenufar-rosa",frames:[["................","................","................","................","......TTTT......",".....THHHHT.....",".....THCCHT.....",".....THCCHT.....","....TTTTTTTT....","..TTSVSSSSTT....",".TSVVSSSST......",".TSSSSSSSSTT....",".TGGGGGGGSSSTTT.","..TTTTSSSSTTTT..","..A...TTTT...A..","................"]]},wo={id:"agua-hojita-barco",frames:[["................","................","................","................","................","................","................","...TTTTTTTTTT...",".TTSVVVSSSSSSTT.","..TGGGSSSSGGGT..","...TSSGGGGSST...","....TSSSSSST....",".....TTTTTT.....",".AAAAAAAAAAAAAA.","..UU....UU..UU..","................"]]},No={id:"agua-ondas",frames:[["................","................","................","................","................","......TTTT......","....TTAAAATT....","...TA..UU..AT...","..TA..U.CU..AT..","...TA..UU..AT...","....TTAAAATT....","......TTTT......","................","................","................","................"],["................","................","................","................",".....TTTTTT.....","...TTAAAAAATT...",".TTA........ATT.",".T...UUUUUU...T.","TA...U....U...AT",".T...UUUUUU...T.",".TTA........ATT.","...TTAAAAAATT...",".....TTTTTT.....","................","................","................"]],frameMs:1e3},ko={id:"agua-piedra-rio",frames:[["................","................","................","................","................","......TTTT......","...TMMNNNNTTT...","..TMNNNNNNNNNT..","..TNNTNNNNTNNT..",".TNNNTNNNNTNNNT.","..TNHNNTTNNHNT..","..TNNNNNNNNPPT..","...TTNNNPPPTT...",".....TTTTTT.....","................","................"]]},Ho={id:"cielo-estrella",frames:[["................","................",".......TT.......",".......TT.......","......TCCT......","......TCCT......",".TTTTTCCCCTTTTT.","..TCCCTCCTCCCT..","...TCCTCCTCCT...","....THCCCCHT....","....TMMTTMMT....","....TMMMMMMT....","....TMTTTTMT....","....TT....TT....","................","................"],["................","................",".......TT.......",".......TT.......","......TCCT......","......TCCT......",".TTTTTCCCCTTTTT.","..TCCCCCCCCCCT..","...TCCTCCTCCT...","....THCCCCHT....","....TMMTTMMT....","....TMMMMMMT....","....TMTTTTMT....","....TT....TT....","................","................"]],frameMs:800},Ao={id:"cielo-nubecita",frames:[["................","................","................","................","......TTTTTT....",".....TCCCCCCT...",".....TCCCCCCT...","..TTTCTCCTCCCT..",".TCCCCTCCTCCCCT.",".TCCHCCTTCCHCCT.",".TCCCCCCCCCCCCT.","..TTTTTTTTTTTT..","................","................","................","................"]]},zo={id:"cielo-trio-estrellas",frames:[["................","............H...","...H............","..HCH...........","...H............","................","................","...........H....","................","................","................",".....H..........","....HCH.........",".....H..........",".............H..","................"],["................","............H...","................","...H............","................","................","...........H....","..........HCH...","...........H....","................","................","................",".....H..........","................",".............H..","................"]],frameMs:900},Go={id:"cielo-halo-luna",frames:[["....A.A.A.......","...A.......A....","....TTTT....A...","...TCCT.....HA..","A.TCCT..........",".TCCT...........",".TCCT.........A.",".TTTT...........",".TCHT.........A.",".THCT...........",".TCCCT........A.","..TCCCT......A..","A..TCCCTT...H...",".A..TTTTTT......","..A.......A.....",".....A.A.A......"]]},Lo={id:"cosa-farol",frames:[["......TTTT......",".....T....T.....","....TTTTTTTT....","...TTTTTTTTTT...","......TTTT......","....TTCCCCTT.H..","...TCCCCCHCCT...","...TCCHCCCCCT...","...TCCHCCCHCT...","...TCCCCCCCCT...","...TCCCCHCCCT...","..H.TTCCCCTT....","...TTTTTTTTTT...","....TTTTTTTT....",".....T....T.....","................"],["......TTTT......",".....T....T.....","....TTTTTTTT....","...TTTTTTTTTT...",".H....TTTT......","....TTCCCCTT....","...TCCCHCCCCT...","...TCCCHCCCCT...","...TCCCCCHCCT...","...TCHCCCCCCT...","...TCCCCCCHCT.H.","....TTCCCCTT....","...TTTTTTTTTT...","....TTTTTTTT....",".....T....T.....","................"]],frameMs:700},jo={id:"cosa-tronquito",frames:[["................","................","................","................","................","..TTTTTTTTTTTT..",".TTVVVVVVBTHHCT.",".TBBBBBGGTCHCHT.",".TBGGBBBBTHCHHT.",".TBBBBBBBTCHHHT.",".TBBBGGBBBTHHCT.",".TTGGBBBBBTTTT..","...TTTTTTTTTT...","................","................","................"]]},Bo={id:"cosa-cartelito",frames:[["................","................","...TTTTTTTTTT...","..TCCHHHHHHHHT..","..TCHTHHHHTHHT..","..THHTHHHHTHHT..","..THHHTHHTHHHT..","..THHHHTTHHHHT..","...TTTTTTTTTT...","......THHT......","......THHT......","......THHT......","......THHT......","....TTTTTTTT....","...TGGGGGGGGT...","....TTTTTTTT...."]]},Ro={id:"cosa-piedras-apiladas",frames:[["................","....H...........","............H...",".......TT.......",".....TTMNTT.....",".....TNMNNT.....",".....TTTTTT.....","....TNNNNNNT....","....TMMNNNNT....","....TTNNNNTT....","...TTNTTTTNTT...","..TMMNNNNNNNNT..","..TNNTNNNNTNNT..","...THNNTTNNHT...",".....TTTTTT.....","................"]]},Wt=[{id:"vis-sapito-menta",category:"visitantes",name:"Sapito Menta",description:"Un compañero sereno que visita la orilla.",sprite:po,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"vis-sapito-dorado",category:"visitantes",name:"Sapito Cálido",description:"Trae un tono suave de sol a tu rincón.",sprite:mo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"vis-rana-lunita",category:"visitantes",name:"Rana Lunita",description:"Le gusta sentarse a mirar la luna en silencio.",sprite:So,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"mirar-luna"},{id:"vis-sapo-abuelo",category:"visitantes",name:"Sapo Mayor",description:"Duerme plácidamente sin apuro alguno.",sprite:uo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"dormir"},{id:"vis-sapito-bebe",category:"visitantes",name:"Sapito Pequeño",description:"Apenas chapotea cerca de las hojas.",sprite:To,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"nadar"},{id:"hongo-calido",category:"hongos",name:"Hongo Cálido",description:"Sombrero redondeado con tono de solcito.",sprite:fo,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"hongo-doble",category:"hongos",name:"Hongo Doble",description:"Dos compañeros creciendo pegaditos.",sprite:ho,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"hongo-crema",category:"hongos",name:"Honguito Crema",description:"Suave y claro como la luna llena.",sprite:vo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"hongo-musgoso",category:"hongos",name:"Hongo del Musgo",description:"Creció sobre una alfombra verde tierna.",sprite:go,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-juncos",category:"plantas",name:"Juncos del Estanque",description:"Se mecen suavemente con la brisa.",sprite:bo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"planta-helecho",category:"plantas",name:"Helecho Suave",description:"Hojas arqueadas que abrazan la tierra.",sprite:Co,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-flor-loto",category:"plantas",name:"Flor de Loto",description:"Se abre en el agua con calma absoluta.",sprite:xo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"planta-trebol",category:"plantas",name:"Trébol del Bosque",description:"Tres hojitas verdes para dar buena sombra.",sprite:yo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-brote",category:"plantas",name:"Brotecito Tierno",description:"Recién asoma de la tierra húmeda.",sprite:Mo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"agua-nenufar-rosa",category:"agua",name:"Nenúfar Florecido",description:"Una florcita descansando sobre la hoja verde.",sprite:Eo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"agua-hojita-barco",category:"agua",name:"Hojita Barco",description:"Flota suave como un barquito de papel.",sprite:wo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"agua-ondas",category:"agua",name:"Ondas en el Agua",description:"Un círculo que se expande en silencio.",sprite:No,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"parpadear"},{id:"agua-piedra-rio",category:"agua",name:"Piedra de Arroyo",description:"Redondeada y suave por el agua fresca.",sprite:ko,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cielo-estrella",category:"cielo",name:"Estrella Mansa",description:"Titila despacio cuidando la noche.",sprite:Ho,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"parpadear"},{id:"cielo-nubecita",category:"cielo",name:"Nubecita Baja",description:"Pasa despacio como un algodón.",sprite:Ao,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"quieto"},{id:"cielo-trio-estrellas",category:"cielo",name:"Trío de Estrellas",description:"Tres luces que se acompañan en lo alto.",sprite:zo,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"parpadear"},{id:"cielo-halo-luna",category:"cielo",name:"Halo de Luna",description:"Luz tenue que ilumina el estanque.",sprite:Go,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"quieto"},{id:"cosa-farol",category:"cositas",name:"Farol de Luciérnagas",description:"Luz cálida y mansa para la noche.",sprite:Lo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"cosa-tronquito",category:"cositas",name:"Tronco Caído",description:"Un puente de madera tapizado de musgo.",sprite:jo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cosa-cartelito",category:"cositas",name:"Cartelito de Madera",description:"Un rincón señalado con cariño.",sprite:Bo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cosa-piedras-apiladas",category:"cositas",name:"Piedritas en Equilibrio",description:"Un pequeño monumento a la paciencia.",sprite:Ro,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"}],xt=new Map(Wt.map(t=>[t.id,t]));function Po(t,e,a,r=Math.random){if(t.lastGiftDate===e)return{gift:null,newObtainedIds:[...t.obtainedIds],giftedToday:!0};const n=a.filter(s=>!t.obtainedIds.includes(s.id));if(n.length===0)return{gift:null,newObtainedIds:[...t.obtainedIds],giftedToday:!1};const i=Math.floor(r()*n.length),p=n[i];return{gift:p,newObtainedIds:[...t.obtainedIds,p.id],giftedToday:!1}}const Rt=5,Pt=6;function Ta(t,e){return e===0?"cielo":e===1||e===5?"tierra":"agua"}function qt(t,e){return t==="cielo"?e==="cielo":t==="ambos"?e==="tierra"||e==="agua":t===e}function qo(t,e,a=1,r=1){return!(t<0||e<0||t+a>Rt||e+r>Pt)}function Io(t,e,a,r,n){if(!qo(a,r,e.gridWidth,e.gridHeight))return!1;for(let i=0;i<e.gridHeight;i++)for(let p=0;p<e.gridWidth;p++){const s=Ta(a+p,r+i);if(!qt(e.terrain,s))return!1}for(const i of t)if(i.x===a&&i.y===r)return!1;return!0}function Do(t,e,a,r){if(!Io(t,e,a,r))return t;const n={id:`placed_${e.id}_${Date.now()}_${Math.floor(Math.random()*1e3)}`,catalogId:e.id,x:a,y:r};return[...t,n]}function Vo(t,e){return t.filter(a=>a.id!==e)}const fa="roro_setting_sound",ha="roro_setting_vibration";let Ht=null;function _o(){if(typeof window>"u")return null;try{if(!Ht){const t=window.AudioContext||window.webkitAudioContext;t&&(Ht=new t)}return Ht}catch{return null}}function va(){try{return typeof window>"u"||!window.localStorage?!1:window.localStorage.getItem(fa)==="true"}catch{return!1}}function Oo(t){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(fa,t?"true":"false")}catch{}}function ga(){try{return typeof window>"u"||!window.localStorage?!1:window.localStorage.getItem(ha)==="true"}catch{return!1}}function $o(t){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ha,t?"true":"false")}catch{}}function It(){if(va())try{const t=_o();if(!t)return;t.state==="suspended"&&t.resume().catch(()=>{});const e=t.currentTime,a=1.4,r=t.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.12,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+a),r.connect(t.destination);const n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(528,e),n.connect(r);const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(1056,e);const p=t.createGain();p.gain.setValueAtTime(.03,e),p.gain.exponentialRampToValueAtTime(1e-4,e+a*.8),i.connect(p),p.connect(r),n.start(e),i.start(e),n.stop(e+a),i.stop(e+a)}catch{}}function Wo(t=40){if(ga())try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(t)}catch{}}function Mt(){It(),Wo(40)}const Uo={id:"outfit-jardinera-girasol",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".........TPP........PPT.........",".........TPPT......TPPT.........","........TPCTTTTTTTTTTCPT........",".......TPPPPPCHHHHCPPPPPT.......",".......TPPPPCHTTTTHCPPPPT.......",".......TPPPPPCHTTHCPPPPPT.......",".......TPPPPPPCHHCPPPPPPT.......","......TPPPPPPPPBBPPPPPPPPT......","......TTPPPPPPPBBPPPPPPPTT......","......TNNNNNNTTTTTTNNNNNNT......","................................","................................","................................","................................"]]},Fo={id:"outfit-bufanda",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTTTTTTTTTTTTTTTT.....","....THHHCCCHHHHCCCHHHHCCCHHT....","....THHCCCCHHHHCCCCHHHCCCCHT....",".....TTTTTTTTTTTTHHCCTTTTTT.....",".................THHCT..........",".................TCHHT..........",".................THHCT..........",".................TCTCT..........","..................T.T...........","................................","................................","................................","................................","................................","................................"]]},Yo={id:"outfit-delantal-jardin",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","..........TAA......AAT..........","..........TANT....TNAT..........",".........TTNNTTTTTTNNTT.........",".........TAAAAAAAAAAAAT.........",".........TAAATTTTTTAAAT.........",".........TAAAT.CH.TAAAT.........",".........TAAAT.TT.TAAAT.........","........TTNNNNTTTTNNNNTT........",".......TTNNNNNNNNNNNNNNTT.......","........TTTTTTTTTTTTTTTT........","................................","................................","................................","................................"]]},Jo={id:"outfit-lentes-redondos",frames:[["................................","................................","................................","................................","................................","................................","................................",".......TTTTT........TTTTT.......","......T.....T......T.....T......",".....T.A.....T....T.A.....T.....","....TT.......TTTTTT.......TT....",".....T.......T....T.......T.....","......T.....T......T.....T......",".......TTTTT........TTTTT.......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Xo={id:"outfit-lentes-cuadrados",frames:[["................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTT......TTTTTTTT.....",".....TB....CT......TB....CT.....","....TTB.....BBBBBBBB.....BTT....",".....TB.....T......T.....BT.....",".....TB.....T......T.....BT.....",".....TTTTTTTT......TTTTTTTT.....","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Qo={id:"outfit-lentes-sol",frames:[["................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTT......TTTTTTTT.....",".....TPPPAPPT......TPPPAPPT.....","....TTPAPPTTTTTTTTTTTTPAPPTT....",".....TPPPPTTT......TTTPPPPT.....","......TTTTTT........TTTTTT......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Ko={id:"outfit-peinado-cubata",frames:[["...........TTTTTTTTTT...........",".........TTPPTTTTTTPPTT.........","........TPPTTTTTTTTTTPPT........","........TTHHHHHHHHHHHHTT........",".........TTCCHHHHCCHCTT.........","........TTTPTTTTTTTTPTTT........","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Zo={id:"outfit-gorrito-hongo",frames:[["..........TTTTTTTTTTTT..........","........TTHHHCCHHHHCCHTT........",".......THHCCHHHHHHCCHHHHT.......","......THHHHHHHHHHCCHHHHHHT......","......TTTTTTTTTTTTTTTTTTTT......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},en={id:"outfit-brote-flor",frames:[[".............TTHHT..............","............THHCCHT.............",".............TTHHT..TTT.........","..........TTTTTBT..TSSBT........",".........TSSBBTTBTTBBTT.........","..........TTTTTTTTTT............","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},tn={id:"outfit-sombrero-sol",frames:[["..........TTTTTTTTTTTT..........",".........TCCCCCCCCCCCCT.........",".........THHHHHHHHHHHHT.........","....TTTTTTTTTTTTTTTTTTTTTTTT....","...TCCCCCCCCCCCCCCCCCCCCCCCCT...","....TTTTTTTTTTTTTTTTTTTTTTTT....","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},an={id:"outfit-botas-lluvia",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTT........TTTTTTT.....",".....TCCCCCT........TCCCCCT.....","....TTUUUUUTT......TTUUUUUTT....","....TPPPPPPPTT....TTPPPPPPPT....",".....TTTTTTTT......TTTTTTTT.....","................................"]]},on={id:"outfit-pantuflas",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTT........TTTTTTT.....","....TCCHHHCCT......TCCHHHCCT....","....THHHHHHHT......THHHHHHHT....",".....TTTTTTT........TTTTTTT.....","................................"]]},nn=[{slot:"cabeza",label:"Cabeza"},{slot:"ojos",label:"Lentes"},{slot:"cuerpo",label:"Ropita"},{slot:"patitas",label:"Patitas"}],ba=[{id:"peinado-cubata",name:"Peinado de cubata",slot:"cabeza",description:"Rodete alto bien recogido con colita cálida.",sprite:Ko},{id:"gorrito-hongo",name:"Gorrito de hongo",slot:"cabeza",description:"Boina suave de honguito con lunares crema.",sprite:Zo},{id:"brote-flor",name:"Brote con flor",slot:"cabeza",description:"Una hojita fresca con florcita arriba.",sprite:en},{id:"sombrero-sol",name:"Sombrero de sol",slot:"cabeza",description:"Sombrerito de ala ancha con cinta cálida.",sprite:tn},{id:"lentes-redondos",name:"Lentes redondos",slot:"ojos",description:"Anteojos redondos con cristal claro.",sprite:Jo},{id:"lentes-cuadrados",name:"Lentes de lectura",slot:"ojos",description:"Anteojos rectangulares marco bosque.",sprite:Xo},{id:"lentes-sol",name:"Lentes de sol",slot:"ojos",description:"Gafas oscuras con brillito para los días de sol.",sprite:Qo},{id:"jardinera-girasol",name:"Jardinera con girasol",slot:"cuerpo",description:"Jardinera azul con un girasol en el pecho.",sprite:Uo},{id:"bufanda-tejida",name:"Bufanda tejida",slot:"cuerpo",description:"Bufanda cálida y suave para los días frescos.",sprite:Fo},{id:"delantal-jardin",name:"Delantal de sala",slot:"cuerpo",description:"Delantal celeste con bolsillito y flor.",sprite:Yo},{id:"botas-lluvia",name:"Botas de lluvia",slot:"patitas",description:"Botitas de goma turquesa para chapotear.",sprite:an},{id:"pantuflas-calidas",name:"Pantuflas cálidas",slot:"patitas",description:"Pantuflas suaves y calentitas para descansar.",sprite:on}],Ca=new Map(ba.map(t=>[t.id,t]));function rn(t,e){const a={...t??{}},r=Ca.get(e);return r&&(a[r.slot]===r.id?a[r.slot]=null:a[r.slot]=r.id),a}function sn(t,e){const a={...t??{}};return a[e]=null,a}function cn(t){if(!t)return[];const e=["patitas","cuerpo","ojos","cabeza"],a=[];for(const r of e){const n=t[r];if(n){const i=Ca.get(n);i&&a.push(i)}}return a}const ln=[{id:"wardrobe-v1",emoji:"👕",title:"Ropita para tu sapito",description:'Tu sapo ahora puede usar jardinera, bufanda, lentes, botas y más. Tocá "Vestir" en el jardín para elegir su look.',dismissLabel:"¡Qué bueno!",actionLabel:"Ir a vestirlo",actionRoute:"#/jardin"}],xa="roro_seen_news_";function dn(){for(const t of ln)try{if(localStorage.getItem(xa+t.id)!=="true")return t}catch{return null}return null}function Zt(t){try{localStorage.setItem(xa+t,"true")}catch{}}function pn(t){t.innerHTML="";let e=Le();const a=wt();let n=window.location.hash.includes("modo=acomodar"),i=!1,p="cabeza",s=null;if(n){const h=window.location.hash.match(/item=([^&]+)/);h&&h[1]&&(s=h[1])}let S="tranquila";const c=Nt();if(c.success&&c.data&&c.data.length>0){for(const h of c.data)if((h.type==="checkin"||h.type==="diario")&&"mood"in h.data&&h.data.mood){S=h.data.mood;break}}const T=c.success&&c.data?c.data.some(h=>h.date===a):!1;let m=null;if(T&&e.lastGiftDate!==a){const h=Po({obtainedIds:e.obtainedItemIds,lastGiftDate:e.lastGiftDate},a,Wt);h.gift&&(m=h.gift)}const v=co(new Date,e.hemisphere),M="roro_pc_view_mode",x=typeof window<"u"&&window.innerWidth>=601;let l=!1;try{const h=localStorage.getItem(M);h!==null?l=h==="true":l=x}catch{l=x}const d=document.createElement("section");d.className="jardin-screen",l&&(d.classList.add("jardin-pc-mode"),t.classList.add("container-jardin-pc")),d.setAttribute("role","main"),d.setAttribute("aria-label",o.jardin.title);const g=()=>{d.classList.toggle("jardin-pc-mode",l),t.classList.toggle("container-jardin-pc",l)},C=document.createElement("style");C.textContent=`
    .jardin-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-sm) var(--space-md) var(--space-md);
      background: linear-gradient(
        180deg,
        ${v.skyColors.top} 0%,
        ${v.skyColors.bottom} 55%,
        ${v.foliageColor} 100%
      );
      overflow-y: auto;
      position: relative;
    }

    .jardin-nav {
      width: 100%;
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: space-between;
      gap: 4px;
      z-index: 10;
    }

    .nav-btn {
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 6px 4px;
      min-height: 40px;
      cursor: pointer;
      line-height: 1.2;
      white-space: nowrap;
      text-align: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      flex: 1 1 0;
      min-width: 0;
    }

    .nav-btn.nav-btn-icon {
      flex: 0 0 40px;
      min-width: 40px;
      max-width: 40px;
      padding: 0;
    }

    .nav-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .nav-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .nav-btn.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .jardin-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
      margin: var(--space-xs) 0;
    }

    .jardin-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.6;
      margin: 0;
    }

    .frog-name-badge {
      font-family: var(--font-pixel);
      font-size: 0.5625rem;
      color: var(--color-tinta);
      background-color: var(--color-overlay-crema);
      padding: 2px 8px;
      border-radius: var(--border-radius-sm);
      border: 1px solid var(--color-bosque);
      margin-top: 2px;
    }

    .jardin-world-hint {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      opacity: 0.85;
    }

    .stage-wrapper {
      position: relative;
      width: 100%;
      max-width: 320px;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: var(--space-xs) 0;
    }

    .canvas-container {
      position: relative;
      width: 280px;
      height: 220px;
      background: transparent;
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      cursor: pointer;
    }

    .stage-canvas {
      width: 100%;
      height: 100%;
      image-rendering: pixelated;
      display: block;
    }

    .frog-speech-bubble {
      position: absolute;
      top: 22%;
      left: 50%;
      transform: translate(-50%, -50%);
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: 6px 14px;
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      box-shadow: 0 4px 14px rgba(43, 58, 66, 0.28);
      pointer-events: auto;
      cursor: pointer;
      z-index: 30;
      white-space: nowrap;
      text-align: center;
      animation: floatSpeech 6s ease-out forwards;
      user-select: none;
    }

    /* ── Adaptación para PC / Escritorio ── */
    .jardin-screen.jardin-pc-mode {
      padding: var(--space-sm) var(--space-lg) var(--space-sm);
      overflow: hidden;
    }

    .jardin-screen.jardin-pc-mode .jardin-nav {
      max-width: 620px;
      flex-shrink: 0;
    }

    .jardin-screen.jardin-pc-mode .stage-wrapper {
      flex: 1 1 auto;
      max-width: 620px;
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: var(--space-xs) 0;
    }

    .jardin-screen.jardin-pc-mode .canvas-container {
      /* Crece para llenar el espacio disponible manteniendo proporción 140:110 */
      width: 100%;
      max-width: 620px;
      height: auto;
      aspect-ratio: 140 / 110;
      max-height: calc(100% - 4px);
      border-width: 4px;
      box-shadow: 0 10px 30px rgba(43, 58, 66, 0.28);
    }

    .jardin-screen.jardin-pc-mode .jardin-actions {
      max-width: 620px;
      width: 100%;
      grid-template-columns: repeat(4, 1fr);
      gap: var(--space-xs);
      flex-shrink: 0;
      margin-top: var(--space-xs);
    }

    .jardin-screen.jardin-pc-mode .jardin-header {
      flex-shrink: 0;
      margin: 2px 0;
    }

    .jardin-screen.jardin-pc-mode .action-btn {
      padding: var(--space-xs) var(--space-xs);
      font-size: var(--font-size-sm);
    }

    .jardin-screen.jardin-pc-mode .frog-speech-bubble {
      font-size: 15px;
      padding: 8px 18px;
      top: 32%;
      box-shadow: 0 6px 20px rgba(43, 58, 66, 0.35);
    }

    .jardin-screen.jardin-pc-mode .acomodar-panel {
      max-width: 580px;
    }

    .jardin-screen.jardin-pc-mode .acomodar-item-thumb {
      width: 50px;
      height: 50px;
    }

    .pc-keyboard-hint {
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--color-tinta);
      opacity: 0.82;
      margin-top: 6px;
      text-align: center;
      display: none;
      line-height: 1.3;
    }

    .jardin-screen.jardin-pc-mode .pc-keyboard-hint {
      display: block;
    }

    .frog-speech-bubble::after {
      content: '';
      position: absolute;
      bottom: -7px;
      left: 50%;
      transform: translateX(-50%);
      border-width: 7px 6px 0 6px;
      border-style: solid;
      border-color: var(--color-tinta) transparent transparent transparent;
    }

    @keyframes floatSpeech {
      0% { opacity: 0; transform: translate(-50%, -35%) scale(0.9); }
      8% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      85% { opacity: 1; transform: translate(-50%, -50%) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -58%) scale(0.95); }
    }

    @media (prefers-reduced-motion: reduce) {
      .frog-speech-bubble {
        animation: none;
        opacity: 1;
        transform: translate(-50%, -50%);
      }
    }

    /* Grilla de colocación (Modo Acomodar) */
    .decor-grid-overlay {
      position: absolute;
      inset: 0;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      grid-template-rows: repeat(6, 1fr);
      gap: 0;
      padding: 0;
      box-sizing: border-box;
      background-color: rgba(43, 58, 66, 0.35);
      z-index: 15;
    }

    .grid-cell-btn {
      background-color: rgba(246, 239, 201, 0.15);
      border: 1px dashed rgba(246, 239, 201, 0.45);
      border-radius: 0;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 0;
      box-sizing: border-box;
      position: relative;
      transition: background-color var(--transition-fast), border-color var(--transition-fast);
      width: 100%;
      height: 100%;
    }

    .grid-cell-btn:hover, .grid-cell-btn:focus-visible {
      background-color: rgba(246, 239, 201, 0.5);
      outline: 2px solid var(--color-acento);
      outline-offset: -2px;
    }

    .grid-cell-btn.cell-compatible {
      background-color: rgba(142, 209, 207, 0.4);
      border: 2px dashed var(--color-menta);
      animation: pulseCell 2s infinite ease-in-out;
    }

    .grid-cell-btn.cell-incompatible {
      opacity: 0.25;
      cursor: not-allowed;
    }

    @keyframes pulseCell {
      0%, 100% { background-color: rgba(142, 209, 207, 0.3); }
      50% { background-color: rgba(142, 209, 207, 0.6); }
    }

    .grid-cell-btn.center-frog {
      background-color: rgba(63, 111, 94, 0.45);
      border: 1px solid var(--color-bosque);
      cursor: default;
    }

    .cell-placed-badge {
      font-size: 11px;
      font-weight: 700;
      color: var(--color-crema);
      background: var(--color-bosque);
      border-radius: 50%;
      width: 18px;
      height: 18px;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 1px 3px rgba(0,0,0,0.3);
    }

    .acomodar-panel {
      width: 100%;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      margin-top: var(--space-xs);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .acomodar-items-row {
      display: flex;
      gap: var(--space-xs);
      overflow-x: auto;
      padding: 4px 2px;
    }

    .acomodar-item-thumb {
      width: 44px;
      height: 44px;
      background-color: var(--color-salvia);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
      transition: transform var(--transition-fast);
      padding: 0;
    }

    .vestir-panel {
      width: 100%;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      margin-top: var(--space-xs);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-sizing: border-box;
    }

    .jardin-screen.jardin-pc-mode .vestir-panel {
      max-width: 620px;
    }

    .vestir-tabs {
      display: flex;
      gap: 6px;
      width: 100%;
    }

    .vestir-tab {
      flex: 1;
      min-height: 40px;
      padding: 6px 8px;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 4px;
      transition: background-color var(--transition-fast), color var(--transition-fast);
    }

    .vestir-tab.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .vestir-items-row {
      display: flex;
      gap: var(--space-xs);
      overflow-x: auto;
      padding: 4px 2px;
    }

    .vestir-item-btn {
      min-width: 72px;
      min-height: 70px;
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 3px;
      padding: 4px 6px;
      cursor: pointer;
      flex-shrink: 0;
      color: var(--color-tinta);
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      line-height: 1.15;
      text-align: center;
      transition: transform var(--transition-fast), background-color var(--transition-fast);
    }

    .vestir-item-btn:hover {
      transform: translateY(-1px);
    }

    .vestir-item-btn.selected {
      background-color: var(--color-salvia);
      border: 3px solid var(--color-acento);
    }

    .vestir-item-btn:focus-visible,
    .vestir-tab:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 2px;
    }

    .acomodar-item-thumb.selected {
      border: 3px solid var(--color-acento);
      transform: translateY(-2px);
    }

    .jardin-actions {
      width: 100%;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-xs);
      margin-top: var(--space-xs);
    }

    .action-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-xs);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      text-align: center;
      line-height: 1.25;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: break-word;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .action-btn.secondary {
      background-color: var(--color-musgo);
    }

    .action-btn.tertiary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border-color: var(--color-bosque);
    }

    .action-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .action-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    /* Modal de Regalo y de Nombre */
    .modal-overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(43, 58, 66, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-md);
      z-index: 50;
      backdrop-filter: blur(2px);
    }

    .modal-card {
      background-color: var(--color-crema);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      padding: var(--space-md);
      max-width: 320px;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: var(--space-sm);
      box-shadow: var(--shadow-desktop-frame);
    }

    .modal-title {
      font-family: var(--font-pixel);
      font-size: 0.6875rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .modal-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.4;
      margin: 0;
    }

    /* ── Cartel "¿Qué hay de nuevo?" ── */
    .whats-new-card {
      border-color: var(--color-bosque);
      background: linear-gradient(
        160deg,
        var(--color-menta) 0%,
        var(--color-crema) 60%
      );
      position: relative;
    }

    .whats-new-chip {
      display: inline-block;
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      padding: 3px 8px;
      border-radius: 999px;
      letter-spacing: 0.03em;
    }

    .whats-new-emoji {
      font-size: 2.5rem;
      line-height: 1;
      /* Respeta prefers-reduced-motion: animación desactivada si se prefiere */
      animation: whatsNewBounce 0.6s ease-out both;
    }

    @media (prefers-reduced-motion: reduce) {
      .whats-new-emoji {
        animation: none;
      }
    }

    @keyframes whatsNewBounce {
      0%   { transform: scale(0.5); opacity: 0; }
      70%  { transform: scale(1.15); opacity: 1; }
      100% { transform: scale(1); }
    }

    .whats-new-btn-row {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      width: 100%;
    }

    .name-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      padding: var(--space-sm);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      width: 100%;
      box-sizing: border-box;
      text-align: center;
      background-color: var(--color-menta);
      color: var(--color-tinta);
    }

    .name-input:focus {
      outline: 3px solid var(--color-acento);
    }

    .reminder-inapp-banner {
      width: 100%;
      max-width: 320px;
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-xs);
      box-shadow: var(--shadow-sm);
      margin-top: 4px;
    }

    .reminder-banner-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.35;
    }

    .reminder-banner-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 6px 10px;
      cursor: pointer;
      flex-shrink: 0;
      min-height: 36px;
      box-sizing: border-box;
    }

    .support-card-section {
      width: 100%;
      max-width: 320px;
      background-color: var(--color-crema);
      border: 2px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      margin-top: var(--space-xs);
      box-shadow: var(--shadow-sm);
    }

    .support-card-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
    }

    .support-card-msg {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      line-height: 1.45;
      margin: 0;
    }

    .support-actions-row {
      display: flex;
      gap: var(--space-xs);
      margin-top: 4px;
    }

    .support-action-btn {
      flex: 1;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      padding: var(--space-xs);
      border-radius: var(--border-radius-sm);
      text-align: center;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-height: 38px;
    }

    .support-action-btn.primary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 1px solid var(--color-bosque);
    }

    .support-action-btn.secondary {
      background-color: transparent;
      color: var(--color-tinta);
      border: 1px solid var(--color-agua-profunda);
    }

    .support-never-link {
      align-self: center;
      font-family: var(--font-ui);
      font-size: 11px;
      color: var(--color-agua-profunda);
      background: none;
      border: none;
      cursor: pointer;
      text-decoration: underline;
      padding: 4px;
    }
  `,document.head.appendChild(C);const f=document.createElement("nav");f.className="jardin-nav",f.setAttribute("aria-label","Navegación del jardín");const b=document.createElement("button");b.className="nav-btn",b.textContent=o.app.back,b.setAttribute("aria-label","Volver al inicio"),b.addEventListener("click",()=>{window.location.hash="#/"});const y=document.createElement("button");y.className="nav-btn",y.appendChild(ee("heart",{size:12})),y.appendChild(document.createTextNode(o.jardin.coleccionBtn)),y.setAttribute("aria-label","Ver mi colección"),y.addEventListener("click",()=>{window.location.hash="#/micoleccion"});const k=document.createElement("button");k.className=`nav-btn ${n?"active":""}`,k.appendChild(ee("rotate",{size:12})),k.appendChild(document.createTextNode(o.jardin.decorarBtn)),k.setAttribute("aria-label","Acomodar elementos"),k.addEventListener("click",()=>{n=!n,n&&(i=!1),_e()});const E=document.createElement("button");E.className="nav-btn",E.appendChild(ee("shirt",{size:12})),E.appendChild(document.createTextNode(o.jardin.vestirBtn)),E.setAttribute("aria-label","Vestir al sapo"),E.addEventListener("click",()=>{i=!i,i&&(n=!1),_e()});const H=document.createElement("button");if(H.className="nav-btn nav-btn-icon",H.appendChild(ee("gear",{size:14})),H.setAttribute("aria-label","Ajustes"),H.addEventListener("click",()=>{window.location.hash="#/ajustes"}),f.appendChild(b),f.appendChild(y),f.appendChild(k),f.appendChild(E),e.showWeekInGarden!==!1){const h=document.createElement("button");h.className="nav-btn",h.appendChild(ee("bookOpen",{size:12})),h.appendChild(document.createTextNode(o.jardin.semanaBtn)),h.setAttribute("aria-label","Ver resumen de mi semana"),h.addEventListener("click",()=>{window.location.hash="#/semana"}),f.appendChild(h)}const A=document.createElement("button");A.className="nav-btn nav-btn-icon";const L=()=>{A.innerHTML="",A.appendChild(ee(l?"mobile":"desktop",{size:14}));const h=l?"Cambiar a vista compacta de celular":"Cambiar a vista amplia de PC";A.title=h,A.setAttribute("aria-label",h)};L(),A.addEventListener("click",()=>{l=!l;try{localStorage.setItem(M,l?"true":"false")}catch{}g(),L()}),f.appendChild(A),f.appendChild(H);const z=document.createElement("header");z.className="jardin-header";const w=document.createElement("h1");if(w.className="jardin-title",w.textContent=o.jardin.title,z.appendChild(w),e.frogName){const h=document.createElement("span");h.className="frog-name-badge",h.textContent=`Sapo: ${e.frogName}`,z.appendChild(h)}const _=document.createElement("p");_.className="jardin-world-hint",_.textContent=v.label,z.appendChild(_);const U=document.createElement("div");U.className="stage-wrapper";const j=document.createElement("div");j.className="canvas-container";const G=140,O=110,{canvas:ae,ctx:u}=Oe(G*2,O*2);ae.className="stage-canvas",ae.style.width="",ae.style.height="",j.appendChild(ae);let q=null,ne=null,fe=0,se=null,be=0;const Ne=()=>{const h=performance.now();if(h-be<250)return;be=h,It(),fe=-10,se&&clearTimeout(se),se=setTimeout(()=>{fe=0},280),ne&&(clearTimeout(ne),ne=null),q&&(q.remove(),q=null);const N=o.jardin.frogTap[Math.floor(Math.random()*o.jardin.frogTap.length)];q=document.createElement("div"),q.className="frog-speech-bubble",q.textContent=N,q.title="Tocá para cerrar";const P=Date.now();q.addEventListener("click",R=>{R.stopPropagation(),!(Date.now()-P<600)&&(ne&&(clearTimeout(ne),ne=null),q==null||q.remove(),q=null)}),j.appendChild(q),ne=setTimeout(()=>{q==null||q.remove(),q=null,ne=null},6e3)};j.addEventListener("click",h=>{if(n)return;const N=j.getBoundingClientRect(),P=h.clientX-N.left,R=h.clientY-N.top,I=G*2/N.width,B=O*2/N.height,D=P*I,Z=R*B;Math.hypot(D-136,Z-124)<55&&Ne()}),j.addEventListener("mousemove",h=>{if(n)return;const N=j.getBoundingClientRect(),P=h.clientX-N.left,R=h.clientY-N.top,I=G*2/N.width,B=O*2/N.height,D=P*I,Z=R*B;Math.hypot(D-136,Z-124)<55?(j.style.cursor="pointer",j.title=e.frogName?`Tu sapo ${e.frogName} (clic o barra espaciadora)`:"Tu sapo (clic o barra espaciadora)"):(j.style.cursor="default",j.title="")}),j.addEventListener("mouseleave",()=>{j.style.cursor="default",j.title=""});const Q=Tt[S]??ia,re=le(Q),F=le(sa),ie=le(ca),Me=new Map,ue=()=>{Me.clear();for(const h of e.placedDecorations){const N=xt.get(h.catalogId);N&&Me.set(h.id,le(N.sprite))}};ue();let de=null,tt=0;const $e=1e3/30;let Qe=!0;const Ke=window.matchMedia("(prefers-reduced-motion: reduce)").matches,je=e.gardenAnimationsEnabled&&!Ke,Be=h=>{u.fillStyle=v.skyColors.top,u.fillRect(0,0,G*2,38),u.fillStyle=v.skyColors.bottom,u.fillRect(0,38,G*2,16);for(let W=0;W<G*2;W+=4)u.fillRect(W+(W%8===0?0:2),36,2,2);if(v.isNight){te(u,ie,210,8,2);const W=h*.003,Te=[{x:34,y:12,s:2,phase:0},{x:68,y:22,s:1,phase:1.2},{x:110,y:15,s:2,phase:2.4},{x:154,y:10,s:1,phase:3.6},{x:178,y:24,s:2,phase:.8},{x:260,y:18,s:1,phase:4.8}];for(const Y of Te){const we=Math.sin(W+Y.phase);u.fillStyle=we>.3?X.crema:X.azulNiebla,u.fillRect(Y.x,Y.y,Y.s,Y.s),Y.s>1&&we>.7&&(u.fillRect(Y.x-1,Y.y,1,1),u.fillRect(Y.x+Y.s,Y.y,1,1))}}else u.fillStyle=v.skyColors.bottom===X.azulNiebla?X.crema:X.menta,u.fillRect(28,16,20,6),u.fillRect(32,12,12,4),u.fillRect(160,22,24,6),u.fillRect(166,18,14,4);u.fillStyle=X.bosque,u.fillRect(0,50,G*2,4);for(let W=0;W<G*2;W+=18)u.fillRect(W+2,46,14,6),u.fillRect(W+4,44,10,3);u.fillStyle=v.foliageColor,u.fillRect(0,52,G*2,34),u.fillStyle=X.crema,u.fillRect(24,62,2,2),u.fillRect(96,68,2,2),u.fillRect(180,60,2,2),u.fillRect(244,64,2,2),u.fillStyle=X.acento,u.fillRect(58,66,2,2),u.fillRect(138,58,2,2),u.fillRect(212,70,2,2),u.fillStyle=X.azulNiebla,u.fillRect(42,74,6,3),u.fillRect(44,72,4,2),u.fillRect(160,70,8,4),u.fillRect(162,68,5,2),u.fillStyle=X.musgo,u.fillRect(72,76,4,6),u.fillRect(70,76,8,3),u.fillStyle=X.crema,u.fillRect(72,74,4,2),u.fillRect(192,72,4,6),u.fillRect(190,72,8,3),u.fillStyle=X.acento,u.fillRect(192,70,4,2),u.fillStyle=X.bosque,u.beginPath(),u.ellipse(G,137,133,49,0,0,Math.PI*2),u.fill(),u.fillStyle=X.musgo,u.beginPath(),u.ellipse(G,137,130,46,0,0,Math.PI*2),u.fill(),u.fillStyle=v.waterColor,u.beginPath(),u.ellipse(G,137,126,43,0,0,Math.PI*2),u.fill();const N=h*.002;u.fillStyle=X.turquesa,u.fillRect(40+Math.sin(N)*4,120,22,2),u.fillRect(180+Math.sin(N+1)*5,126,26,2),u.fillRect(60+Math.sin(N+2)*4,150,18,2),u.fillRect(195+Math.sin(N+3)*5,156,24,2),u.fillStyle=X.celesteAgua,u.fillRect(90+Math.cos(N)*3,114,16,1),u.fillRect(150+Math.cos(N+2)*3,162,20,1),u.fillRect(110+Math.sin(N+.5)*3,134,12,1),u.fillRect(220+Math.cos(N+1.5)*3,142,14,1),u.strokeStyle=X.turquesa,u.lineWidth=1,u.beginPath(),u.ellipse(G,152,38+Math.sin(N*1.5)*2,10,0,0,Math.PI*2),u.stroke(),u.fillStyle=X.bosque;const P=Math.sin(N*.8)*1;u.fillRect(32+P,108,2,22),u.fillRect(44+P,112,2,18),u.fillRect(238-P,110,2,20),u.fillRect(252-P,106,2,24),u.fillStyle=X.salvia,u.fillRect(30+P,106,6,4),u.fillRect(42+P,110,6,4),u.fillRect(236-P,108,6,4),u.fillRect(250-P,104,6,4),u.fillStyle=v.foliageColor,u.fillRect(0,184,G*2,36),u.fillStyle=X.bosque;for(let W=0;W<G*2;W+=8)u.fillRect(W+2,182,3,4),u.fillRect(W+4,180,2,4);u.fillStyle=X.salvia;for(let W=0;W<G*2;W+=12)u.fillRect(W+1,183,2,3);u.fillStyle=X.acento,u.fillRect(30,196,2,2),u.fillRect(84,200,2,2),u.fillRect(140,192,2,2),u.fillRect(216,198,2,2),u.fillRect(262,193,2,2),u.fillStyle=X.crema,u.fillRect(56,194,2,2),u.fillRect(118,202,2,2),u.fillRect(188,190,2,2),u.fillRect(238,200,2,2),u.fillStyle=X.azulNiebla,u.fillRect(16,204,6,4),u.fillRect(18,202,4,2),u.fillRect(256,206,7,4),u.fillRect(258,204,4,2),u.fillRect(102,208,5,3),u.fillRect(104,206,3,2),u.fillStyle=X.tinta,u.fillRect(16,208,6,1),u.fillRect(256,210,7,1),u.fillRect(102,211,5,1);const R=G*2/Rt,I=O*2/Pt;for(const W of e.placedDecorations){const Te=Me.get(W.id);if(Te){je&&jt(Te,h);const Y=Math.round(W.x*R+(R-32)/2),we=Math.round(W.y*I+(I-32)/2);te(u,Te,Y,we,2)}}const B=Math.round(2*R+(R-56)/2),D=Math.round(4*I+(I-24)/2);te(u,F,B,D,2),je&&jt(re,h);const Z=B-4,$=D-44+fe;te(u,re,Z,$,2);const oe=cn(e.frogOutfit);for(const W of oe)te(u,le(W.sprite),Z,$,2)},pe=h=>{if(!Qe)return;const N=h-tt;N>$e&&(tt=h-N%$e,Be(h)),je&&(de=requestAnimationFrame(pe))};Be(performance.now()),je&&(de=requestAnimationFrame(pe));const Ge=()=>{Qe=!document.hidden,Qe&&je?(tt=performance.now(),de=requestAnimationFrame(pe)):de&&cancelAnimationFrame(de)};document.addEventListener("visibilitychange",Ge);const Ce=document.createElement("div");Ce.className="decor-grid-overlay",Ce.style.display=n?"grid":"none";const Ee=document.createElement("div");Ee.className="acomodar-panel",Ee.style.display=n?"flex":"none";const Re=()=>{Ce.innerHTML="";const h=s?xt.get(s):null;for(let N=0;N<Pt;N++)for(let P=0;P<Rt;P++){const R=document.createElement("button");R.className="grid-cell-btn";const I=Ta(P,N);if(R.title=`Fila ${N+1}, Columna ${P+1} (${I})`,P===2&&N===4){R.classList.add("center-frog"),R.disabled=!0,R.title="Lugar del sapo",R.innerHTML='<span style="font-size: 14px; opacity: 0.85;" aria-hidden="true">🐸</span>',Ce.appendChild(R);continue}const B=e.placedDecorations.find(D=>D.x===P&&D.y===N);if(B){const D=xt.get(B.catalogId);R.title=`${(D==null?void 0:D.name)||"Objeto"} (tocá para guardar en la colección)`,R.innerHTML='<span class="cell-placed-badge" title="Tocá para guardar">✓</span>',R.addEventListener("click",()=>{e={...e,placedDecorations:Vo(e.placedDecorations,B.id)},K(e),ue(),Re(),ke(),Be(performance.now())})}else h&&(qt(h.terrain,I)?(R.classList.add("cell-compatible"),R.title=`Colocar ${h.name} acá (${I})`):R.classList.add("cell-incompatible")),R.addEventListener("click",()=>{if(!s)return;const D=xt.get(s);if(!D)return;if(!qt(D.terrain,I)){const $=Ee.querySelector(".acomodar-hint");$&&($.textContent=`🌱 ${D.name} prefiere terreno de ${D.terrain}.`,$.style.color="var(--color-acento)",setTimeout(()=>{$.textContent="Tocá un casillero compatible para colocar:",$.style.color="var(--color-bosque)"},2500));return}const Z=Do(e.placedDecorations,D,P,N);e={...e,placedDecorations:Z},K(e),ue(),s=null,Re(),ke(),Be(performance.now())});Ce.appendChild(R)}},ke=()=>{Ee.innerHTML="";const h=document.createElement("span");h.className="acomodar-hint",h.style.cssText="font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;",h.textContent=s?"Tocá un casillero iluminado para colocar:":o.jardin.gridHint,Ee.appendChild(h);const N=document.createElement("div");N.className="acomodar-items-row";const P=new Set(e.placedDecorations.map(B=>B.catalogId)),R=e.obtainedItemIds.map(B=>xt.get(B)).filter(B=>!!B&&!P.has(B.id));if(R.length===0){const B=document.createElement("span");B.style.cssText="font-family: var(--font-ui); font-size: var(--font-size-xs); color: var(--color-tinta);",B.textContent="No tenés más objetos libres. Tocá uno colocado con ✓ para guardarlo.",N.appendChild(B)}else for(const B of R){const D=document.createElement("button");D.className=`acomodar-item-thumb ${s===B.id?"selected":""}`,D.title=`${B.name} (${B.terrain})`;const{canvas:Z,ctx:$}=Oe(32,32),oe=le(B.sprite);te($,oe,0,0,2),D.appendChild(Z),D.addEventListener("click",()=>{s=s===B.id?null:B.id,Re(),ke()}),N.appendChild(D)}Ee.appendChild(N);const I=document.createElement("button");I.className="action-btn",I.style.cssText="padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);",I.textContent=o.jardin.gridDoneBtn,I.addEventListener("click",()=>{n=!1,_e()}),Ee.appendChild(I)},Pe=document.createElement("div");Pe.className="vestir-panel",Pe.style.display="none";const nt=()=>{var oe,W;Pe.innerHTML="";const h=document.createElement("span");h.style.cssText="font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;",h.textContent=o.jardin.wardrobeHint,Pe.appendChild(h);const N=document.createElement("div");N.className="vestir-tabs";for(const{slot:Te,label:Y}of nn){const we=document.createElement("button");we.type="button",we.className=`vestir-tab ${p===Te?"active":""}`;const et=!!((oe=e.frogOutfit)!=null&&oe[Te]);we.textContent=et?`${Y} ✓`:Y,we.addEventListener("click",()=>{p=Te,nt()}),N.appendChild(we)}Pe.appendChild(N);const P=document.createElement("div");P.className="vestir-items-row";const R=((W=e.frogOutfit)==null?void 0:W[p])??null,I=document.createElement("button");I.type="button",I.className=`vestir-item-btn ${R?"":"selected"}`,I.title="Quitar prenda de esta categoría";const B=document.createElement("span");B.style.cssText="font-size: 16px; line-height: 32px;",B.textContent="✕",B.setAttribute("aria-hidden","true");const D=document.createElement("span");D.textContent=o.jardin.wardrobeEmptySlot,I.appendChild(B),I.appendChild(D),I.addEventListener("click",()=>{e={...e,frogOutfit:sn(e.frogOutfit,p)},K(e),nt(),Be(performance.now())}),P.appendChild(I);const Z=ba.filter(Te=>Te.slot===p);for(const Te of Z){const Y=document.createElement("button");Y.type="button";const we=R===Te.id;Y.className=`vestir-item-btn ${we?"selected":""}`,Y.title=Te.description;const{canvas:et,ctx:Fe}=Oe(32,32);et.style.width="32px",et.style.height="32px",te(Fe,le(Q),0,0,1),te(Fe,le(Te.sprite),0,0,1),Y.appendChild(et);const St=document.createElement("span");St.textContent=Te.name,Y.appendChild(St),Y.addEventListener("click",()=>{e={...e,frogOutfit:rn(e.frogOutfit,Te.id)},K(e),nt(),Be(performance.now())}),P.appendChild(Y)}Pe.appendChild(P);const $=document.createElement("button");$.type="button",$.className="action-btn",$.style.cssText="padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);",$.textContent=o.jardin.wardrobeDoneBtn,$.addEventListener("click",()=>{i=!1,_e()}),Pe.appendChild($)},_e=()=>{Ce.style.display=n?"grid":"none",Ee.style.display=n?"flex":"none",Pe.style.display=i?"flex":"none",We.style.display=n||i?"none":"",k.classList.toggle("active",n),E.classList.toggle("active",i),n&&(Re(),ke()),i&&nt()};j.appendChild(Ce),U.appendChild(j),U.appendChild(Ee),U.appendChild(Pe);const We=document.createElement("div");We.className="jardin-actions";const Ue=document.createElement("button");Ue.className="action-btn",Ue.appendChild(ee("spa",{size:15})),Ue.appendChild(document.createTextNode(o.jardin.pausaBtn)),Ue.addEventListener("click",()=>{window.location.hash="#/pausa"});const at=document.createElement("button");at.className="action-btn secondary",at.appendChild(ee("frog",{size:15})),at.appendChild(document.createTextNode(o.jardin.checkinBtn)),at.addEventListener("click",()=>{window.location.hash="#/checkin"});const ot=document.createElement("button");ot.className="action-btn secondary",ot.appendChild(ee("moon",{size:15})),ot.appendChild(document.createTextNode(o.jardin.diarioBtn)),ot.addEventListener("click",()=>{window.location.hash="#/diario"});const qe=document.createElement("button");qe.className="action-btn tertiary",qe.appendChild(ee("bookOpen",{size:15})),qe.appendChild(document.createTextNode(o.jardin.historialBtn)),qe.addEventListener("click",()=>{window.location.hash="#/historial"}),We.appendChild(Ue),We.appendChild(at),We.appendChild(ot),We.appendChild(qe);const rt=Ka(e.reminders??[],new Date,e.dismissedInAppReminders??{},e.vacationMode,a);let xe=null;if(rt){xe=document.createElement("div"),xe.className="reminder-inapp-banner",xe.setAttribute("role","region"),xe.setAttribute("aria-label","Recordatorio de pausa");const h=document.createElement("p");h.className="reminder-banner-text",h.textContent=`⏰ ${rt.eventText}`;const N=document.createElement("button");N.type="button",N.className="reminder-banner-btn",N.textContent="Aflojar",N.addEventListener("click",()=>{e={...e,dismissedInAppReminders:{...e.dismissedInAppReminders??{},[rt.id]:a}},K(e),xe==null||xe.remove(),window.location.hash="#/pausa"}),xe.appendChild(h),xe.appendChild(N)}let he=null;const vt=c.success&&c.data?c.data:[];if(eo({entries:vt,currentDateStr:a,lastNoticeDateStr:e.lastSupportNoticeDate,supportSuggestionsEnabled:e.supportSuggestionsEnabled,vacationMode:e.vacationMode})){he=document.createElement("article"),he.className="support-card-section",he.setAttribute("role","region"),he.setAttribute("aria-label",o.apoyo.cardTitle);const h=document.createElement("h2");h.className="support-card-title",h.textContent=o.apoyo.cardTitle;const N=document.createElement("p");N.className="support-card-msg",N.textContent=o.apoyo.cardMessage;const P=document.createElement("div");P.className="support-actions-row";const R=document.createElement("a");R.className="support-action-btn primary",R.href="#/ayuda",R.textContent=o.apoyo.cardHelpBtn,R.addEventListener("click",()=>{e={...e,lastSupportNoticeDate:a},K(e)});const I=document.createElement("button");I.type="button",I.className="support-action-btn secondary",I.textContent=o.apoyo.cardDismissBtn,I.addEventListener("click",()=>{e={...e,lastSupportNoticeDate:a},K(e),he==null||he.remove()});const B=document.createElement("button");B.type="button",B.className="support-never-link",B.textContent=o.apoyo.cardNeverBtn,B.addEventListener("click",()=>{e={...e,supportSuggestionsEnabled:!1,lastSupportNoticeDate:a},K(e),he==null||he.remove()}),P.appendChild(R),P.appendChild(I),he.appendChild(h),he.appendChild(N),he.appendChild(P),he.appendChild(B)}const it=document.createElement("p");it.className="pc-keyboard-hint",it.textContent="💡 En PC: Espacio para interactuar con tu sapo · Tecla A para acomodar · Tecla V para vestir · Esc para salir",d.appendChild(f),d.appendChild(z),xe&&d.appendChild(xe),d.appendChild(U),he&&d.appendChild(he),d.appendChild(We),d.appendChild(it),t.appendChild(d);const ct=h=>{const N=h.target;N&&(N.tagName==="INPUT"||N.tagName==="TEXTAREA"||N.isContentEditable)||(h.code==="Space"?n||(h.preventDefault(),Ne()):h.key==="a"||h.key==="A"?(n=!n,n&&(i=!1),_e()):h.key==="v"||h.key==="V"?(i=!i,i&&(n=!1),_e()):h.key==="Escape"&&(q&&(ne&&clearTimeout(ne),q.remove(),q=null),(n||i)&&(n=!1,i=!1,_e())))};window.addEventListener("keydown",ct),n&&_e();const Ze=dn();if(Ze!==null&&!m&&(e.frogNameAnswered||e.frogName!==null)&&Ze){const h=Ze,N=document.createElement("div");N.className="modal-overlay",N.setAttribute("role","dialog"),N.setAttribute("aria-modal","true"),N.setAttribute("aria-labelledby","whats-new-title");const P=document.createElement("div");P.className="modal-card whats-new-card";const R=document.createElement("span");R.className="whats-new-chip",R.textContent="✨ Novedad",R.setAttribute("aria-hidden","true");const I=document.createElement("div");I.className="whats-new-emoji",I.textContent=h.emoji,I.setAttribute("aria-hidden","true");const B=document.createElement("h2");B.id="whats-new-title",B.className="modal-title",B.textContent=h.title;const D=document.createElement("p");D.className="modal-desc",D.textContent=h.description;const Z=document.createElement("div");if(Z.className="whats-new-btn-row",h.actionLabel&&h.actionRoute){const oe=document.createElement("button");oe.type="button",oe.className="btn-primary",oe.textContent=h.actionLabel,oe.addEventListener("click",()=>{Zt(h.id),N.remove(),h.actionRoute==="#/jardin"?document.dispatchEvent(new CustomEvent("openVestirMode")):window.location.hash=h.actionRoute}),Z.appendChild(oe)}const $=document.createElement("button");$.type="button",$.className="action-btn",$.textContent=h.dismissLabel,$.addEventListener("click",()=>{Zt(h.id),N.remove()}),Z.appendChild($),P.appendChild(R),P.appendChild(I),P.appendChild(B),P.appendChild(D),P.appendChild(Z),N.appendChild(P),d.appendChild(N),$.focus()}if(m){const h=m,N=document.createElement("div");N.className="modal-overlay";const P=document.createElement("div");P.className="modal-card";const R=document.createElement("h2");R.className="modal-title",R.textContent=o.jardin.giftTitle;const{canvas:I,ctx:B}=Oe(48,48),D=le(h.sprite);te(B,D,0,0,3);const Z=document.createElement("h3");Z.style.cssText="font-family: var(--font-pixel); font-size: 0.625rem; color: var(--color-tinta); margin: 0;",Z.textContent=h.name;const $=document.createElement("p");$.className="modal-desc",$.textContent=h.description;const oe=document.createElement("button");oe.className="action-btn",oe.textContent=o.jardin.giftDismiss,oe.addEventListener("click",()=>{e={...e,obtainedItemIds:[...new Set([...e.obtainedItemIds,h.id])],lastGiftDate:a},K(e),N.remove(),It()}),P.appendChild(R),P.appendChild(I),P.appendChild(Z),P.appendChild($),P.appendChild(oe),N.appendChild(P),d.appendChild(N),oe.focus()}if(!m&&!e.frogNameAnswered&&e.frogName===null){const h=document.createElement("div");h.className="modal-overlay";const N=document.createElement("div");N.className="modal-card";const P=document.createElement("h2");P.className="modal-title",P.textContent=o.jardin.frogNamePrompt;const R=document.createElement("input");R.type="text",R.maxLength=20,R.placeholder=o.jardin.frogNamePlaceholder,R.className="name-input";const I=document.createElement("div");I.style.cssText="display: flex; gap: var(--space-xs); width: 100%; margin-top: var(--space-xs);";const B=document.createElement("button");B.className="action-btn secondary",B.style.flex="1",B.style.padding="var(--space-xs)",B.style.fontSize="var(--font-size-sm)",B.textContent=o.jardin.frogNameSkip,B.addEventListener("click",()=>{e={...e,frogNameAnswered:!0},K(e),h.remove()});const D=document.createElement("button");D.className="action-btn",D.style.flex="1",D.style.padding="var(--space-xs)",D.style.fontSize="var(--font-size-sm)",D.textContent=o.jardin.frogNameSave,D.addEventListener("click",()=>{const Z=R.value.trim();if(e={...e,frogName:Z.length>0?Z:null,frogNameAnswered:!0},K(e),h.remove(),e.frogName){const $=document.createElement("span");$.className="frog-name-badge",$.textContent=`Sapo: ${e.frogName}`,z.insertBefore($,_)}}),I.appendChild(B),I.appendChild(D),N.appendChild(P),N.appendChild(R),N.appendChild(I),h.appendChild(N),d.appendChild(h)}const dt=()=>{i=!0,n=!1,_e(),E.focus()};return document.addEventListener("openVestirMode",dt,{once:!0}),()=>{de&&cancelAnimationFrame(de),document.removeEventListener("visibilitychange",Ge),window.removeEventListener("keydown",ct),document.removeEventListener("openVestirMode",dt),se&&clearTimeout(se),t.classList.remove("container-jardin-pc"),C.remove()}}function mn(t){t.innerHTML="";const e=document.createElement("section");e.className="checkin-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.checkin.title);const a=document.createElement("style");a.textContent=`
    .checkin-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 70%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
    }

    .checkin-top {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .checkin-header {
      text-align: center;
    }

    .checkin-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
    }

    .checkin-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: var(--space-xs) 0 0;
      line-height: 1.4;
    }

    .moods-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: var(--space-xs);
      margin: var(--space-sm) 0;
    }

    @media (max-width: 380px) {
      .moods-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .mood-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-xs);
      background-color: var(--color-menta);
      border: 2px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      cursor: pointer;
      min-height: 64px;
      transition: transform var(--transition-fast), border-color var(--transition-fast), background-color var(--transition-fast);
    }

    .mood-card:hover {
      transform: translateY(-2px);
      background-color: var(--color-celeste-agua);
    }

    .mood-card.selected {
      border: 3px solid var(--color-bosque);
      background-color: var(--color-crema);
      box-shadow: 0 4px 10px rgba(43, 58, 66, 0.2);
    }

    .mood-card:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 2px;
    }

    .mood-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-tinta);
      margin-top: var(--space-xs);
      text-align: center;
    }

    .mood-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      text-align: center;
      min-height: 20px;
      margin: 0 0 var(--space-xs);
      font-style: italic;
    }

    .note-container {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      margin-bottom: var(--space-sm);
    }

    .note-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-bosque);
    }

    .note-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-tinta);
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-sm);
      min-height: 60px;
      resize: vertical;
      box-sizing: border-box;
      width: 100%;
    }

    .note-input:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 2px;
    }

    .actions-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-sm);
      width: 100%;
      margin-top: var(--space-sm);
    }

    .btn-action {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      font-weight: 600;
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      box-sizing: border-box;
    }

    .btn-skip {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 2px solid var(--color-bosque);
    }

    .btn-save {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border: 2px solid var(--color-tinta);
    }

    .btn-action:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .btn-action:active {
      transform: translateY(1px);
    }

    .btn-action:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .toast-overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(43, 58, 66, 0.6);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-lg);
      z-index: 50;
      backdrop-filter: blur(2px);
    }

    .toast-card {
      background-color: var(--color-crema);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      padding: var(--space-lg);
      max-width: 320px;
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
      box-shadow: var(--shadow-desktop-frame);
    }

    .toast-message {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-tinta);
      line-height: 1.5;
      margin: 0;
    }
  `,document.head.appendChild(a);const r=document.createElement("div");r.className="checkin-top";const n=document.createElement("button");n.className="back-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"});const i=document.createElement("header");i.className="checkin-header";const p=document.createElement("h1");p.className="checkin-title",p.textContent=o.checkin.title;const s=document.createElement("p");s.className="checkin-subtitle",s.textContent=o.checkin.subtitle,i.appendChild(p),i.appendChild(s),r.appendChild(n),r.appendChild(i);const S=document.createElement("div");S.className="moods-grid",S.setAttribute("role","radiogroup"),S.setAttribute("aria-label","Seleccioná cómo llegás hoy");const c=document.createElement("p");c.className="mood-desc",c.textContent=o.moods.tranquila.description;let T="tranquila";const m=["contenta","tranquila","cansada","tensa","triste"],v=new Map;m.forEach(b=>{const y=document.createElement("button");y.className=`mood-card ${b===T?"selected":""}`,y.setAttribute("role","radio"),y.setAttribute("aria-checked",b===T?"true":"false"),y.setAttribute("aria-label",`${o.moods[b].label}: ${o.moods[b].description}`);const k=1,{canvas:E,ctx:H}=Oe(32*k,32*k),A=Tt[b],L=le(A);te(H,L,0,0,k);const z=document.createElement("span");z.className="mood-label",z.textContent=o.moods[b].label,y.appendChild(E),y.appendChild(z),y.addEventListener("click",()=>{T=b,c.textContent=o.moods[b].description,v.forEach((w,_)=>{const U=_===T;w.className=`mood-card ${U?"selected":""}`,w.setAttribute("aria-checked",U?"true":"false")})}),v.set(b,y),S.appendChild(y)});const M=document.createElement("div");M.className="note-container";const x=document.createElement("label");x.className="note-label",x.htmlFor="checkin-note-input",x.textContent=o.checkin.promptText;const l=document.createElement("textarea");l.id="checkin-note-input",l.className="note-input",l.placeholder=o.checkin.placeholder,l.maxLength=280,M.appendChild(x),M.appendChild(l);const d=document.createElement("div");d.className="actions-row";const g=document.createElement("button");g.className="btn-action btn-skip",g.textContent=o.app.skip,g.setAttribute("aria-label","Saltar check-in sin guardar");const C=document.createElement("button");C.className="btn-action btn-save",C.textContent=o.app.save,C.setAttribute("aria-label","Guardar check-in de hoy"),d.appendChild(g),d.appendChild(C);const f=b=>{const y=document.createElement("div");y.className="toast-overlay",y.setAttribute("role","alert");const k=document.createElement("div");k.className="toast-card";const E=document.createElement("p");E.className="toast-message",E.textContent=b,k.appendChild(E),y.appendChild(k),e.appendChild(y),setTimeout(()=>{window.location.hash="#/jardin"},1800)};return C.addEventListener("click",()=>{const b=wt(),y=$t("checkin",b);ht({id:y,version:1,type:"checkin",date:b,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),data:{mood:T,note:l.value.trim()||void 0}}),f(o.checkin.savedWarmth)}),g.addEventListener("click",()=>{f(o.checkin.skippedWarmth)}),e.appendChild(r),e.appendChild(S),e.appendChild(c),e.appendChild(M),e.appendChild(d),t.appendChild(e),()=>{a.remove()}}function Sn(t){t.innerHTML="";let e=0,a="tranquila",r="",n="",i="",p=null;const s=document.createElement("section");s.className="diario-screen",s.setAttribute("role","main"),s.setAttribute("aria-label",o.diario.title);const S=document.createElement("style");S.textContent=`
    .diario-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
    }

    .diario-top {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .step-indicator {
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      color: var(--color-musgo);
      margin: 0;
      text-align: center;
    }

    .diario-header {
      text-align: center;
    }

    .diario-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.6;
      margin: 0;
    }

    .diario-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: var(--space-xs) 0 0;
      line-height: 1.4;
    }

    .moods-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: var(--space-xs);
      margin: var(--space-sm) 0;
    }

    @media (max-width: 380px) {
      .moods-grid {
        grid-template-columns: repeat(3, 1fr);
      }
    }

    .mood-card {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: var(--space-xs);
      background-color: var(--color-menta);
      border: 2px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      cursor: pointer;
      min-height: 64px;
      transition: transform var(--transition-fast), border-color var(--transition-fast), background-color var(--transition-fast);
    }

    .mood-card.selected {
      border: 3px solid var(--color-bosque);
      background-color: var(--color-crema);
      box-shadow: 0 4px 10px rgba(43, 58, 66, 0.2);
    }

    .mood-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-tinta);
      margin-top: var(--space-xs);
      text-align: center;
    }

    .question-box {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      margin: var(--space-md) 0;
    }

    .question-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-tinta);
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      min-height: 120px;
      resize: vertical;
      box-sizing: border-box;
      width: 100%;
      line-height: 1.5;
    }

    .question-input:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 2px;
    }

    .actions-row {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-sm);
      width: 100%;
      margin-top: var(--space-sm);
    }

    .btn-action {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      font-weight: 600;
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      text-align: center;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      box-sizing: border-box;
    }

    .btn-skip {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 2px solid var(--color-bosque);
    }

    .btn-next {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border: 2px solid var(--color-tinta);
    }

    .btn-action:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .btn-action:active {
      transform: translateY(1px);
    }

    .btn-action:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    /* Ritual nocturno */
    .ritual-screen {
      flex: 1;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: var(--space-md);
      text-align: center;
      padding: var(--space-lg);
      background: radial-gradient(
        circle at 50% 30%,
        var(--color-agua-profunda) 0%,
        var(--color-tinta) 100%
      );
      border-radius: var(--border-radius-md);
      color: var(--color-crema);
    }

    .ritual-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-crema);
      line-height: 1.8;
      margin: 0;
    }

    .ritual-msg {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-celeste-agua);
      max-width: 260px;
      line-height: 1.5;
      margin: 0;
    }

    .ritual-goodnight {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-turquesa);
      margin-top: var(--space-xs);
    }
  `,document.head.appendChild(S);const c=()=>{if(s.innerHTML="",e===4){const d=document.createElement("div");d.className="ritual-screen",d.setAttribute("role","region"),d.setAttribute("aria-label",o.diario.ritualTitle);const g=document.createElement("h2");g.className="ritual-title",g.textContent=o.diario.ritualTitle;const C=4,{canvas:f,ctx:b}=Oe(32*C,28*C),y=le(ca),k=le(La),E=window.matchMedia("(prefers-reduced-motion: reduce)").matches,H=()=>{b.clearRect(0,0,32*C,28*C),te(b,y,8*C,0,C),te(b,k,6*C,14*C,C)};H(),E||(p=new Ot(H),p.add(y),p.start());const A=document.createElement("p");A.className="ritual-msg",A.textContent=o.diario.ritualMessage;const L=document.createElement("p");L.className="ritual-goodnight",L.textContent=o.diario.ritualGoodnight;const z=document.createElement("button");z.className="btn-action btn-next",z.style.marginTop="var(--space-md)",z.textContent="Volver al jardín",z.addEventListener("click",()=>{window.location.hash="#/jardin"}),d.appendChild(g),d.appendChild(f),d.appendChild(A),d.appendChild(L),d.appendChild(z),s.appendChild(d),E||setTimeout(()=>{window.location.hash==="#/diario"&&(window.location.hash="#/jardin")},3500);return}const T=document.createElement("div");T.className="diario-top";const m=document.createElement("button");m.className="back-btn",m.textContent=o.app.back,m.setAttribute("aria-label","Volver al paso anterior o al jardín"),m.addEventListener("click",()=>{e>0?(e--,c()):window.location.hash="#/jardin"});const v=document.createElement("p");v.className="step-indicator",v.textContent=`Paso ${e+1} de 4`;const M=document.createElement("header");M.className="diario-header";const x=document.createElement("h1");x.className="diario-title";const l=document.createElement("p");if(l.className="diario-subtitle",M.appendChild(x),M.appendChild(l),T.appendChild(m),T.appendChild(v),T.appendChild(M),s.appendChild(T),e===0){x.textContent=o.diario.stepMoodTitle,l.textContent=o.diario.stepMoodSubtitle;const d=document.createElement("div");d.className="moods-grid",["contenta","tranquila","cansada","tensa","triste"].forEach(y=>{const k=document.createElement("button");k.className=`mood-card ${y===a?"selected":""}`,k.setAttribute("aria-label",o.moods[y].label);const E=1,{canvas:H,ctx:A}=Oe(32*E,32*E),L=Tt[y],z=le(L);te(A,z,0,0,E);const w=document.createElement("span");w.className="mood-label",w.textContent=o.moods[y].label,k.appendChild(H),k.appendChild(w),k.addEventListener("click",()=>{a=y,e=1,c()}),d.appendChild(k)}),s.appendChild(d);const C=document.createElement("div");C.className="actions-row";const f=document.createElement("button");f.className="btn-action btn-skip",f.textContent=o.app.skip,f.addEventListener("click",()=>{e=1,c()});const b=document.createElement("button");b.className="btn-action btn-next",b.textContent=o.app.next,b.addEventListener("click",()=>{e=1,c()}),C.appendChild(f),C.appendChild(b),s.appendChild(C)}else{const d=document.createElement("div");d.className="question-box";let g="",C="",f="",b="";e===1?(g=o.diario.step1Title,C=o.diario.step1Subtitle,f=o.diario.step1Placeholder,b=r):e===2?(g=o.diario.step2Title,C=o.diario.step2Subtitle,f=o.diario.step2Placeholder,b=n):(g=o.diario.step3Title,C=o.diario.step3Subtitle,f=o.diario.step3Placeholder,b=i),x.textContent=g,l.textContent=C;const y=document.createElement("textarea");y.className="question-input",y.placeholder=f,y.value=b,y.maxLength=400,d.appendChild(y),s.appendChild(d);const k=document.createElement("div");k.className="actions-row";const E=document.createElement("button");E.className="btn-action btn-skip",E.textContent=o.app.skip;const H=document.createElement("button");H.className="btn-action btn-next",H.textContent=e===3?o.diario.finishBtn:o.app.next;const A=L=>{if(e===1&&(r=L),e===2&&(n=L),e===3&&(i=L),e===3){const z=wt();ht({id:$t("diario",z),version:1,type:"diario",date:z,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),data:{mood:a,lindo:r||void 0,peso:n||void 0,suelto:i||void 0}}),e=4}else e++;c()};E.addEventListener("click",()=>{A("")}),H.addEventListener("click",()=>{A(y.value.trim())}),k.appendChild(E),k.appendChild(H),s.appendChild(k),y.focus()}};return t.appendChild(s),c(),()=>{p&&p.stop(),S.remove()}}function un(t){t.innerHTML="";const e=document.createElement("section");e.className="historial-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.historial.title);const a=document.createElement("style");a.textContent=`
    .historial-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
    }

    .historial-header {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      margin-bottom: var(--space-md);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .title-box {
      text-align: center;
    }

    .historial-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
    }

    .historial-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: 0;
    }

    .entries-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      flex: 1;
    }

    .empty-state {
      background-color: var(--color-crema);
      border: 2px dashed var(--color-musgo);
      border-radius: var(--border-radius-md);
      padding: var(--space-xl) var(--space-md);
      text-align: center;
      margin: auto 0;
    }

    .empty-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-bosque);
      line-height: 1.5;
      margin: 0;
    }

    .entry-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-shadow: 0 2px 6px rgba(43, 58, 66, 0.1);
    }

    .entry-card-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-xs);
      border-bottom: 1px solid var(--color-salvia);
      padding-bottom: var(--space-xs);
    }

    .entry-meta {
      display: flex;
      align-items: center;
      gap: var(--space-xs);
    }

    .entry-badge {
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      padding: 2px 6px;
      border-radius: var(--border-radius-sm);
      background-color: var(--color-bosque);
      color: var(--color-crema);
    }

    .entry-badge.diario {
      background-color: var(--color-agua-profunda);
    }

    .entry-date {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-musgo);
    }

    .entry-mood-row {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      margin: var(--space-xs) 0;
    }

    .entry-mood-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-bosque);
    }

    .entry-content {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.4;
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .diario-item {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .diario-q {
      font-weight: 600;
      color: var(--color-musgo);
      font-size: var(--font-size-xs);
    }

    .diario-a {
      color: var(--color-tinta);
    }

    .entry-actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--space-sm);
      margin-top: var(--space-xs);
      border-top: 1px dashed var(--color-salvia);
      padding-top: var(--space-xs);
    }

    .card-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      background: none;
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      cursor: pointer;
      min-height: 36px;
      min-width: 36px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

    .card-btn.del {
      border-color: var(--color-acento);
      color: var(--color-tinta);
    }

    .card-btn:hover {
      background-color: var(--color-menta);
    }

    .card-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Modal de confirmación y edición */
    .modal-overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(43, 58, 66, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-md);
      z-index: 50;
      backdrop-filter: blur(2px);
    }

    .modal-card {
      background-color: var(--color-crema);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      padding: var(--space-md);
      max-width: 340px;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      box-shadow: var(--shadow-desktop-frame);
    }

    .modal-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .modal-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.4;
      margin: 0;
    }

    .modal-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-sm);
      min-height: 80px;
      width: 100%;
      box-sizing: border-box;
      resize: vertical;
    }

    .modal-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-sm);
      margin-top: var(--space-xs);
    }

    .btn-modal {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      padding: var(--space-sm);
      min-height: var(--touch-target-min);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .btn-modal.cancel {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 2px solid var(--color-bosque);
    }

    .btn-modal.confirm {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border: 2px solid var(--color-tinta);
    }
  `,document.head.appendChild(a);const r=document.createElement("div");r.className="historial-header";const n=document.createElement("button");n.className="back-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"});const i=document.createElement("div");i.className="title-box";const p=document.createElement("h1");p.className="historial-title",p.textContent=o.historial.title;const s=document.createElement("p");s.className="historial-subtitle",s.textContent=o.historial.subtitle,i.appendChild(p),i.appendChild(s),r.appendChild(n),r.appendChild(i);const S=document.createElement("div");S.className="entries-list";const c=()=>{S.innerHTML="";const v=Nt(),x=(v.success&&v.data?v.data:[]).filter(l=>l.type==="checkin"||l.type==="diario");if(x.length===0){const l=document.createElement("div");l.className="empty-state";const d=document.createElement("p");d.className="empty-text",d.textContent=o.historial.empty,l.appendChild(d),S.appendChild(l);return}x.forEach(l=>{var U;const d=document.createElement("article");d.className="entry-card";const g=document.createElement("div");g.className="entry-card-header";const C=document.createElement("div");C.className="entry-meta";const f=document.createElement("span");f.className=`entry-badge ${l.type}`,f.textContent=l.type==="checkin"?o.historial.checkinBadge:o.historial.diarioBadge;const b=document.createElement("time");b.className="entry-date",b.textContent=l.date,C.appendChild(f),C.appendChild(b),g.appendChild(C);const y=document.createElement("div");y.className="entry-mood-row";const k="mood"in l.data?l.data.mood:void 0;if(k&&Tt[k]){const{canvas:G,ctx:O}=Oe(32,32),ae=Tt[k],u=le(ae);te(O,u,0,0,1),y.appendChild(G)}const E=document.createElement("span");E.className="entry-mood-label",E.textContent=(k&&((U=o.moods[k])==null?void 0:U.label))??k??"",y.appendChild(E);const H=document.createElement("div");if(H.className="entry-content",l.type==="checkin"){const j=l.data;if(j.note){const G=document.createElement("p");G.textContent=j.note,H.appendChild(G)}}else{const j=l.data;if(j.lindo){const G=document.createElement("div");G.className="diario-item",G.innerHTML=`<span class="diario-q">${o.diario.step1Title}:</span> <span class="diario-a">${j.lindo}</span>`,H.appendChild(G)}if(j.peso){const G=document.createElement("div");G.className="diario-item",G.innerHTML=`<span class="diario-q">${o.diario.step2Title}:</span> <span class="diario-a">${j.peso}</span>`,H.appendChild(G)}if(j.suelto){const G=document.createElement("div");G.className="diario-item",G.innerHTML=`<span class="diario-q">${o.diario.step3Title}:</span> <span class="diario-a">${j.suelto}</span>`,H.appendChild(G)}}const A=document.createElement("div");A.className="entry-actions";const L=document.createElement("button");L.className="card-btn";const z=ee("pen",{size:12});z.style.marginRight="var(--space-xs)",L.appendChild(z),L.appendChild(document.createTextNode(o.app.edit)),L.setAttribute("aria-label",`Editar registro del ${l.date}`),L.addEventListener("click",()=>{m(l)});const w=document.createElement("button");w.className="card-btn del";const _=ee("trash",{size:12});_.style.marginRight="var(--space-xs)",w.appendChild(_),w.appendChild(document.createTextNode(o.app.delete)),w.setAttribute("aria-label",`Borrar registro del ${l.date}`),w.addEventListener("click",()=>{T(l.id)}),A.appendChild(L),A.appendChild(w),d.appendChild(g),d.appendChild(y),H.childNodes.length>0&&d.appendChild(H),d.appendChild(A),S.appendChild(d)})},T=v=>{const M=document.createElement("div");M.className="modal-overlay",M.setAttribute("role","dialog"),M.setAttribute("aria-modal","true");const x=document.createElement("div");x.className="modal-card";const l=document.createElement("h3");l.className="modal-title",l.textContent=o.app.delete;const d=document.createElement("p");d.className="modal-desc",d.textContent=o.historial.confirmDelete;const g=document.createElement("div");g.className="modal-actions";const C=document.createElement("button");C.className="btn-modal cancel",C.textContent=o.app.cancel,C.addEventListener("click",()=>M.remove());const f=document.createElement("button");f.className="btn-modal confirm",f.textContent=o.app.delete,f.addEventListener("click",()=>{ao(v),M.remove(),c()}),g.appendChild(C),g.appendChild(f),x.appendChild(l),x.appendChild(d),x.appendChild(g),M.appendChild(x),e.appendChild(M),f.focus()},m=v=>{const M=document.createElement("div");M.className="modal-overlay",M.setAttribute("role","dialog"),M.setAttribute("aria-modal","true");const x=document.createElement("div");x.className="modal-card";const l=document.createElement("h3");l.className="modal-title",l.textContent=o.historial.editNoteTitle;const d=document.createElement("textarea");if(d.className="modal-input",v.type==="checkin")d.value=v.data.note??"";else{const b=v.data;d.value=[b.lindo,b.peso,b.suelto].filter(Boolean).join(`
`)}const g=document.createElement("div");g.className="modal-actions";const C=document.createElement("button");C.className="btn-modal cancel",C.textContent=o.app.cancel,C.addEventListener("click",()=>M.remove());const f=document.createElement("button");f.className="btn-modal confirm",f.textContent=o.app.save,f.addEventListener("click",()=>{const b=d.value.trim();v.type==="checkin"?v.data.note=b||void 0:v.data.lindo=b||void 0,ht(v),M.remove(),c()}),g.appendChild(C),g.appendChild(f),x.appendChild(l),x.appendChild(d),x.appendChild(g),M.appendChild(x),e.appendChild(M),d.focus()};return e.appendChild(r),e.appendChild(S),t.appendChild(e),c(),()=>{a.remove()}}const Dt="roro_cloud_user_id",ya="roro_cloud_auto_sync";function Ut(){try{let t=localStorage.getItem(Dt);return t||(typeof crypto<"u"&&crypto.randomUUID?t="user_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):t="user_"+Math.random().toString(36).slice(2,12)+Date.now().toString(36),localStorage.setItem(Dt,t)),t}catch{return"default_user"}}function Tn(t){try{const e=t.trim().replace(/[^a-zA-Z0-9_\-.]/g,"").slice(0,64);e&&localStorage.setItem(Dt,e)}catch{}}function Ma(){try{return localStorage.getItem(ya)==="true"}catch{return!1}}function fn(t){try{localStorage.setItem(ya,t?"true":"false")}catch{}}async function hn(){if(typeof navigator<"u"&&!navigator.onLine)return{available:!1,message:"Sin conexión a internet."};try{const t=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"status"})});return t.ok?{available:!0,message:"Conexión lista."}:{available:!1,message:(await t.json().catch(()=>({}))).error||`Servidor no disponible (código ${t.status}).`}}catch{return{available:!1,message:"No se pudo conectar con el servidor."}}}async function Ea(){if(typeof navigator<"u"&&!navigator.onLine)return{success:!1,message:"Sin conexión a internet en este momento."};try{const t=Ut(),e=Nt(),a=e.success?e.data:[],r=Le(),n=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"push",userId:t,entries:a,gardenState:r})}),i=await n.json().catch(()=>({}));return n.ok?{success:!0,message:"Copia guardada con éxito en la nube."}:{success:!1,message:i.error||"Error al guardar en la nube."}}catch{return{success:!1,message:"No se pudo conectar con el servidor."}}}async function vn(){if(typeof navigator<"u"&&!navigator.onLine)return{success:!1,message:"Sin conexión a internet en este momento."};try{const t=Ut(),e=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"pull",userId:t})}),a=await e.json().catch(()=>({}));if(!e.ok)return{success:!1,message:a.error||"Error al descargar datos de la nube."};const r=Array.isArray(a.entries)?a.entries:[];let n=0;for(const i of r)try{let p={};typeof i.data_json=="string"?p=JSON.parse(i.data_json):i.data_json&&typeof i.data_json=="object"&&(p=i.data_json);const s={id:i.id,version:i.version||4,type:i.type,date:i.entry_date,createdAt:i.created_at,updatedAt:i.updated_at,data:p};ht(s),n++}catch{}if(a.gardenState&&a.gardenState.state_json)try{const i=JSON.parse(a.gardenState.state_json);i&&typeof i=="object"&&K(i)}catch{}return{success:!0,message:`Se recuperaron ${n} registros y el estado del jardín.`,count:n}}catch{return{success:!1,message:"No se pudo conectar con el servidor."}}}function gn(){Ma()&&setTimeout(()=>{Ea().catch(()=>{})},1e3)}typeof document<"u"&&document.addEventListener("roro:dataChanged",()=>{gn()});function bn(t){t.innerHTML="";const e=document.createElement("section");e.className="ajustes-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.ajustes.title);const a=document.createElement("style");a.textContent=`
    .ajustes-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
      gap: var(--space-md);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .ajustes-header {
      text-align: center;
    }

    .ajustes-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
    }

    .privacy-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      align-items: center;
      gap: var(--space-sm);
    }

    .privacy-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-bosque);
      font-weight: 600;
      line-height: 1.4;
      margin: 0;
    }

    .warning-card {
      background-color: var(--color-acento);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      color: var(--color-tinta);
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      line-height: 1.4;
    }

    .settings-group {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .group-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .group-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0 0 var(--space-xs);
      line-height: 1.4;
    }

    .btn-action {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      border-radius: var(--border-radius-sm);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      text-align: center;
      line-height: 1.35;
      white-space: normal;
      overflow-wrap: break-word;
      word-break: break-word;
      box-sizing: border-box;
    }

    .btn-primary {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border: 2px solid var(--color-tinta);
    }

    .btn-secondary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 2px solid var(--color-bosque);
    }

    .btn-danger {
      background-color: var(--color-crema);
      color: var(--color-tinta);
      border: 2px solid var(--color-acento);
    }

    .btn-action:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .btn-action:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .modal-overlay {
      position: absolute;
      inset: 0;
      background-color: rgba(43, 58, 66, 0.65);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: var(--space-md);
      z-index: 50;
      backdrop-filter: blur(2px);
    }

    .modal-card {
      background-color: var(--color-crema);
      border: 3px solid var(--color-tinta);
      border-radius: var(--border-radius-lg);
      padding: var(--space-md);
      max-width: 320px;
      width: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      box-shadow: var(--shadow-desktop-frame);
    }

    .modal-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .modal-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.4;
      margin: 0;
    }

    .modal-actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: var(--space-sm);
      margin-top: var(--space-xs);
    }

    .file-hidden {
      display: none;
    }

    .toast-msg {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-bosque);
      text-align: center;
      margin-top: var(--space-xs);
      min-height: 18px;
    }

    .radio-option {
      display: flex;
      align-items: center;
      gap: var(--space-sm);
      cursor: pointer;
      min-height: var(--touch-target-min);
    }
  `,document.head.appendChild(a);const r=document.createElement("button");r.className="back-btn",r.textContent=o.app.back,r.setAttribute("aria-label","Volver al jardín"),r.addEventListener("click",()=>{window.location.hash="#/jardin"});const n=document.createElement("header");n.className="ajustes-header";const i=document.createElement("h1");i.className="ajustes-title",i.textContent=o.ajustes.title,n.appendChild(i);const p=document.createElement("div");p.className="privacy-card",p.innerHTML=`${Aa("lock",{size:16})}<p class="privacy-text">${o.ajustes.privacyNote}</p>`;let s=null;st()||(s=document.createElement("div"),s.className="warning-card",s.textContent=o.ajustes.storageWarning);const S=document.createElement("p");S.className="toast-msg";const c=V=>{S.textContent=V,setTimeout(()=>{S.textContent=""},3e3)},T=document.createElement("div");T.className="settings-group";const m=document.createElement("h2");m.className="group-title",m.textContent=o.ajustes.audioTitle;const v=document.createElement("label");v.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const M=document.createElement("span");M.className="group-desc",M.style.margin="0",M.textContent=o.ajustes.soundLabel;const x=document.createElement("input");x.type="checkbox",x.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",x.checked=va(),x.addEventListener("change",()=>{Oo(x.checked),c("Preferencia de sonido actualizada")}),v.appendChild(M),v.appendChild(x);const l=document.createElement("label");l.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const d=document.createElement("span");d.className="group-desc",d.style.margin="0",d.textContent=o.ajustes.vibrationLabel;const g=document.createElement("input");g.type="checkbox",g.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",g.checked=ga(),g.addEventListener("change",()=>{$o(g.checked),c("Preferencia de vibración actualizada")}),l.appendChild(d),l.appendChild(g),T.appendChild(m),T.appendChild(v),T.appendChild(l);const C=Le(),f=document.createElement("div");f.className="settings-group";const b=document.createElement("h2");b.className="group-title",b.textContent=o.ajustes.gardenTitle;const y=document.createElement("label");y.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const k=document.createElement("span");k.className="group-desc",k.style.margin="0",k.textContent=o.ajustes.gardenAnimationsLabel;const E=document.createElement("input");E.type="checkbox",E.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",E.checked=C.gardenAnimationsEnabled,E.addEventListener("change",()=>{const V=Le();K({...V,gardenAnimationsEnabled:E.checked}),c("Animaciones del jardín actualizadas")}),y.appendChild(k),y.appendChild(E);const H=document.createElement("div");H.style.cssText="display: flex; flex-direction: column; gap: 4px; margin-top: var(--space-xs);";const A=document.createElement("span");A.className="group-desc",A.style.fontWeight="bold",A.textContent=o.ajustes.hemisphereLabel;const L=document.createElement("label");L.className="radio-option";const z=document.createElement("input");z.type="radio",z.name="hemisphere",z.value="sur",z.checked=C.hemisphere==="sur",z.style.cssText="accent-color: var(--color-bosque);";const w=document.createElement("span");w.className="group-desc",w.style.margin="0",w.textContent=o.ajustes.hemisphereSur,L.appendChild(z),L.appendChild(w);const _=document.createElement("label");_.className="radio-option";const U=document.createElement("input");U.type="radio",U.name="hemisphere",U.value="norte",U.checked=C.hemisphere==="norte",U.style.cssText="accent-color: var(--color-bosque);";const j=document.createElement("span");j.className="group-desc",j.style.margin="0",j.textContent=o.ajustes.hemisphereNorte,_.appendChild(U),_.appendChild(j);const G=V=>{const J=Le();K({...J,hemisphere:V}),c("Hemisferio actualizado")};z.addEventListener("change",()=>{z.checked&&G("sur")}),U.addEventListener("change",()=>{U.checked&&G("norte")}),H.appendChild(A),H.appendChild(L),H.appendChild(_);const O=document.createElement("h3");O.className="group-title",O.style.marginTop="var(--space-sm)",O.textContent=o.ajustes.resetGardenTitle;const ae=document.createElement("p");ae.className="group-desc",ae.textContent=o.ajustes.resetGardenDesc;const u=document.createElement("button");u.className="btn-action btn-danger",u.textContent=o.ajustes.resetGardenBtn,u.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const J=document.createElement("div");J.className="modal-card";const He=document.createElement("h3");He.className="modal-title",He.textContent=o.ajustes.resetGardenTitle;const ye=document.createElement("p");ye.className="modal-desc",ye.textContent=o.ajustes.resetGardenConfirm1;const Ae=document.createElement("div");Ae.className="modal-actions";const ge=document.createElement("button");ge.className="btn-action btn-secondary",ge.textContent=o.app.cancel,ge.addEventListener("click",()=>V.remove());const me=document.createElement("button");me.className="btn-action btn-danger",me.textContent="Sí, continuar",me.addEventListener("click",()=>{V.remove();const ze=document.createElement("div");ze.className="modal-overlay";const Ie=document.createElement("div");Ie.className="modal-card";const Ye=document.createElement("h3");Ye.className="modal-title",Ye.textContent="Confirmación final";const Je=document.createElement("p");Je.className="modal-desc",Je.textContent=o.ajustes.resetGardenConfirm2;const De=document.createElement("div");De.className="modal-actions";const Xe=document.createElement("button");Xe.className="btn-action btn-secondary",Xe.textContent=o.app.cancel,Xe.addEventListener("click",()=>ze.remove());const Ve=document.createElement("button");Ve.className="btn-action btn-danger",Ve.textContent="Reiniciar jardín",Ve.addEventListener("click",()=>{ua(),ze.remove(),c(o.ajustes.resetGardenSuccess)}),De.appendChild(Xe),De.appendChild(Ve),Ie.appendChild(Ye),Ie.appendChild(Je),Ie.appendChild(De),ze.appendChild(Ie),e.appendChild(ze),Ve.focus()}),Ae.appendChild(ge),Ae.appendChild(me),J.appendChild(He),J.appendChild(ye),J.appendChild(Ae),V.appendChild(J),e.appendChild(V),me.focus()}),f.appendChild(b),f.appendChild(y),f.appendChild(H),f.appendChild(O),f.appendChild(ae),f.appendChild(u);const q=document.createElement("div");q.className="settings-group";const ne=document.createElement("h2");ne.className="group-title",ne.textContent=o.ajustes.weekTitle;const fe=document.createElement("label");fe.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const se=document.createElement("span");se.className="group-desc",se.style.margin="0",se.textContent=o.ajustes.showWeekLabel;const be=document.createElement("input");be.type="checkbox",be.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",be.checked=C.showWeekInGarden,be.addEventListener("change",()=>{const V=Le();K({...V,showWeekInGarden:be.checked}),c("Preferencia de Mi semana actualizada")}),fe.appendChild(se),fe.appendChild(be);const Ne=document.createElement("div");Ne.style.cssText="display: flex; flex-direction: column; gap: 4px; margin-top: var(--space-xs);";const Q=document.createElement("span");Q.className="group-desc",Q.style.fontWeight="bold",Q.textContent=o.ajustes.weekDaysLabel;const re=document.createElement("label");re.className="radio-option";const F=document.createElement("input");F.type="radio",F.name="weekDays",F.value="work",F.checked=!C.weekShowWeekend,F.style.cssText="accent-color: var(--color-bosque);";const ie=document.createElement("span");ie.className="group-desc",ie.style.margin="0",ie.textContent=o.ajustes.weekDaysWork,re.appendChild(F),re.appendChild(ie);const Me=document.createElement("label");Me.className="radio-option";const ue=document.createElement("input");ue.type="radio",ue.name="weekDays",ue.value="all",ue.checked=C.weekShowWeekend,ue.style.cssText="accent-color: var(--color-bosque);";const de=document.createElement("span");de.className="group-desc",de.style.margin="0",de.textContent=o.ajustes.weekDaysAll,Me.appendChild(ue),Me.appendChild(de);const tt=V=>{const J=Le();K({...J,weekShowWeekend:V}),c("Días de Mi semana actualizados")};F.addEventListener("change",()=>{F.checked&&tt(!1)}),ue.addEventListener("change",()=>{ue.checked&&tt(!0)}),Ne.appendChild(Q),Ne.appendChild(re),Ne.appendChild(Me);const $e=document.createElement("label");$e.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const Qe=document.createElement("span");Qe.className="group-desc",Qe.style.margin="0",Qe.textContent=o.ajustes.showPatternsLabel;const Ke=document.createElement("input");Ke.type="checkbox",Ke.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",Ke.checked=C.showPatterns,Ke.addEventListener("change",()=>{const V=Le();K({...V,showPatterns:Ke.checked}),c("Preferencia de patrones actualizada")}),$e.appendChild(Qe),$e.appendChild(Ke);const je=document.createElement("button");je.type="button",je.className="btn-action btn-secondary",je.style.marginTop="var(--space-xs)",je.textContent=o.ajustes.remindersBtn,je.addEventListener("click",()=>{window.location.hash="#/recordatorios"});const Be=document.createElement("label");Be.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min); margin-top: var(--space-xs);";const pe=document.createElement("span");pe.className="group-desc",pe.style.margin="0",pe.textContent=o.ajustes.vacationLabel;const Ge=document.createElement("input");Ge.type="checkbox",Ge.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",Ge.checked=C.vacationMode,Ge.addEventListener("change",()=>{const V=Le();K({...V,vacationMode:Ge.checked}),c("Preferencia de avisos actualizada")}),Be.appendChild(pe),Be.appendChild(Ge);const Ce=document.createElement("label");Ce.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const Ee=document.createElement("span");Ee.className="group-desc",Ee.style.margin="0",Ee.textContent=o.ajustes.supportSuggestionsLabel;const Re=document.createElement("input");Re.type="checkbox",Re.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",Re.checked=C.supportSuggestionsEnabled,Re.addEventListener("change",()=>{const V=Le();K({...V,supportSuggestionsEnabled:Re.checked}),c("Preferencia de apoyo actualizada")}),Ce.appendChild(Ee),Ce.appendChild(Re);const ke=document.createElement("button");ke.type="button",ke.className="btn-action btn-secondary",ke.style.marginTop="var(--space-xs)",ke.textContent=o.ajustes.helpBtn,ke.addEventListener("click",()=>{window.location.hash="#/ayuda"}),q.appendChild(ne),q.appendChild(fe),q.appendChild(Ne),q.appendChild($e),q.appendChild(je),q.appendChild(Be),q.appendChild(Ce),q.appendChild(ke);const Pe=document.createElement("div");Pe.className="settings-group";const nt=document.createElement("h2");nt.className="group-title",nt.textContent=o.ajustes.exportTitle;const _e=document.createElement("p");_e.className="group-desc",_e.textContent=o.ajustes.exportDesc;const We=document.createElement("button");We.className="btn-action btn-primary",We.textContent=o.ajustes.exportBtn,We.addEventListener("click",()=>{const V=no();if(!V.success||!V.data){c("Error al exportar los datos.");return}const J=new Blob([V.data],{type:"application/json"}),He=URL.createObjectURL(J),ye=document.createElement("a");ye.href=He,ye.download=`rorogarden_respaldo_${wt()}.json`,document.body.appendChild(ye),ye.click(),document.body.removeChild(ye),URL.revokeObjectURL(He),c("Respaldo descargado con éxito.")}),Pe.appendChild(nt),Pe.appendChild(_e),Pe.appendChild(We);const Ue=document.createElement("div");Ue.className="settings-group";const at=document.createElement("h2");at.className="group-title",at.textContent=o.ajustes.importTitle;const ot=document.createElement("p");ot.className="group-desc",ot.textContent=o.ajustes.importDesc;const qe=document.createElement("input");qe.type="file",qe.accept=".json,application/json",qe.className="file-hidden";const rt=document.createElement("button");rt.className="btn-action btn-secondary",rt.textContent=o.ajustes.importBtn,rt.addEventListener("click",()=>{qe.click()}),qe.addEventListener("change",()=>{var He;const V=(He=qe.files)==null?void 0:He[0];if(!V)return;const J=new FileReader;J.onload=ye=>{var Xe;const Ae=(Xe=ye.target)==null?void 0:Xe.result;if(!Ae)return;const ge=document.createElement("div");ge.className="modal-overlay";const me=document.createElement("div");me.className="modal-card";const ze=document.createElement("h3");ze.className="modal-title",ze.textContent=o.ajustes.importTitle;const Ie=document.createElement("p");Ie.className="modal-desc",Ie.textContent=o.ajustes.importConfirm;const Ye=document.createElement("div");Ye.className="modal-actions";const Je=document.createElement("button");Je.className="btn-action btn-secondary",Je.textContent=o.app.cancel,Je.addEventListener("click",()=>{ge.remove(),qe.value=""});const De=document.createElement("button");De.className="btn-action btn-primary",De.textContent="Importar",De.addEventListener("click",()=>{var Jt;ge.remove(),qe.value="";const Ve=ro(Ae);Ve.success?c(`${o.ajustes.importSuccess} (${(Jt=Ve.data)==null?void 0:Jt.imported} registros)`):c(Ve.error??o.ajustes.importError)}),Ye.appendChild(Je),Ye.appendChild(De),me.appendChild(ze),me.appendChild(Ie),me.appendChild(Ye),ge.appendChild(me),e.appendChild(ge),De.focus()},J.readAsText(V)}),Ue.appendChild(at),Ue.appendChild(ot),Ue.appendChild(rt),Ue.appendChild(qe);const xe=document.createElement("div");xe.className="settings-group";const he=document.createElement("h2");he.className="group-title",he.textContent="Copia en la nube";const vt=document.createElement("p");vt.className="group-desc",vt.textContent="Podés respaldar tus datos en tu base de datos segura (SpiderWeb Arg). RoRoGarden sigue funcionando offline y guardando todo en tu dispositivo.";const gt=document.createElement("div");gt.style.cssText="display: flex; flex-direction: column; gap: var(--space-xs); margin-top: var(--space-xs);";const it=document.createElement("span");it.className="group-desc",it.style.fontWeight="bold",it.textContent="Tu clave de sincronización:";const ct=document.createElement("div");ct.style.cssText="display: flex; gap: var(--space-xs);";const Ze=document.createElement("input");Ze.type="text",Ze.value=Ut(),Ze.style.cssText="flex: 1; padding: var(--space-xs); border: 2px solid var(--color-bosque); border-radius: var(--border-radius-sm); font-family: monospace; font-size: 0.85rem; background: var(--color-crema); color: var(--color-tinta);",Ze.addEventListener("change",()=>{Tn(Ze.value),c("Clave de sincronización actualizada")});const lt=document.createElement("button");lt.type="button",lt.className="btn-action btn-secondary",lt.style.padding="0 var(--space-sm)",lt.textContent="Copiar",lt.addEventListener("click",()=>{navigator.clipboard&&(navigator.clipboard.writeText(Ze.value),c("Clave copiada al portapapeles"))}),ct.appendChild(Ze),ct.appendChild(lt),gt.appendChild(it),gt.appendChild(ct);const dt=document.createElement("label");dt.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min); margin-top: var(--space-xs);";const h=document.createElement("span");h.className="group-desc",h.style.margin="0",h.textContent="Sincronizar automáticamente en segundo plano";const N=document.createElement("input");N.type="checkbox",N.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",N.checked=Ma(),N.addEventListener("change",()=>{fn(N.checked),c("Preferencia de sincronización actualizada")}),dt.appendChild(h),dt.appendChild(N);const P=document.createElement("div");P.style.cssText="display: flex; flex-direction: column; gap: var(--space-xs); margin-top: var(--space-xs);";const R=document.createElement("button");R.type="button",R.className="btn-action btn-primary",R.textContent="Subir copia a la nube",R.addEventListener("click",async()=>{R.disabled=!0,R.textContent="Subiendo...";const V=await Ea();R.disabled=!1,R.textContent="Subir copia a la nube",c(V.message)});const I=document.createElement("button");I.type="button",I.className="btn-action btn-secondary",I.textContent="Descargar y fusionar desde la nube",I.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const J=document.createElement("div");J.className="modal-card";const He=document.createElement("h3");He.className="modal-title",He.textContent="Recuperar de la nube";const ye=document.createElement("p");ye.className="modal-desc",ye.textContent="Se descargarán los registros guardados con tu clave en la base de datos y se fusionarán con este dispositivo. ¿Querés continuar?";const Ae=document.createElement("div");Ae.className="modal-actions";const ge=document.createElement("button");ge.className="btn-action btn-secondary",ge.textContent=o.app.cancel,ge.addEventListener("click",()=>V.remove());const me=document.createElement("button");me.className="btn-action btn-primary",me.textContent="Descargar",me.addEventListener("click",async()=>{V.remove(),c("Descargando datos...");const ze=await vn();c(ze.message)}),Ae.appendChild(ge),Ae.appendChild(me),J.appendChild(He),J.appendChild(ye),J.appendChild(Ae),V.appendChild(J),e.appendChild(V)});const B=document.createElement("button");B.type="button",B.className="btn-action btn-secondary",B.style.fontSize="0.8rem",B.textContent="Probar conexión con el servidor",B.addEventListener("click",async()=>{B.disabled=!0,B.textContent="Comprobando...";const V=await hn();B.disabled=!1,B.textContent="Probar conexión con el servidor",V.available?c("¡Servidor conectado y listo!"):c(V.message)}),P.appendChild(R),P.appendChild(I),P.appendChild(B),xe.appendChild(he),xe.appendChild(vt),xe.appendChild(gt),xe.appendChild(dt),xe.appendChild(P);const D=document.createElement("div");D.className="settings-group";const Z=document.createElement("h2");Z.className="group-title",Z.textContent=o.ajustes.clearTitle;const $=document.createElement("p");$.className="group-desc",$.textContent=o.ajustes.clearDesc;const oe=document.createElement("button");oe.className="btn-action btn-danger",oe.textContent=o.ajustes.clearBtn,oe.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const J=document.createElement("div");J.className="modal-card";const He=document.createElement("h3");He.className="modal-title",He.textContent=o.ajustes.clearTitle;const ye=document.createElement("p");ye.className="modal-desc",ye.textContent=o.ajustes.clearFirstConfirm;const Ae=document.createElement("div");Ae.className="modal-actions";const ge=document.createElement("button");ge.className="btn-action btn-secondary",ge.textContent=o.app.cancel,ge.addEventListener("click",()=>V.remove());const me=document.createElement("button");me.className="btn-action btn-danger",me.textContent="Sí, continuar",me.addEventListener("click",()=>{V.remove();const ze=document.createElement("div");ze.className="modal-overlay";const Ie=document.createElement("div");Ie.className="modal-card";const Ye=document.createElement("h3");Ye.className="modal-title",Ye.textContent="Confirmación final";const Je=document.createElement("p");Je.className="modal-desc",Je.textContent=o.ajustes.clearSecondConfirm;const De=document.createElement("div");De.className="modal-actions";const Xe=document.createElement("button");Xe.className="btn-action btn-secondary",Xe.textContent=o.app.cancel,Xe.addEventListener("click",()=>ze.remove());const Ve=document.createElement("button");Ve.className="btn-action btn-danger",Ve.textContent="Borrar definitivamente",Ve.addEventListener("click",()=>{oo(),ze.remove(),c(o.ajustes.clearSuccess)}),De.appendChild(Xe),De.appendChild(Ve),Ie.appendChild(Ye),Ie.appendChild(Je),Ie.appendChild(De),ze.appendChild(Ie),e.appendChild(ze),Ve.focus()}),Ae.appendChild(ge),Ae.appendChild(me),J.appendChild(He),J.appendChild(ye),J.appendChild(Ae),V.appendChild(J),e.appendChild(V),me.focus()}),D.appendChild(Z),D.appendChild($),D.appendChild(oe);const W=document.createElement("div");W.className="settings-group";const Te=document.createElement("h2");Te.className="group-title",Te.textContent="La app",W.appendChild(Te);const Y=document.createElement("button");Y.type="button",Y.className="btn-action btn-secondary",Y.textContent=o.ajustes.welcomeBtn,Y.addEventListener("click",()=>{window.location.hash="#/bienvenida"}),W.appendChild(Y);const we=document.createElement("button");we.type="button",we.className="btn-action btn-secondary",we.textContent=o.ajustes.installBtn,we.addEventListener("click",()=>{window.location.hash="#/instalar"}),W.appendChild(we);const et=document.createElement("button");et.type="button",et.className="btn-action btn-secondary",et.textContent=o.ajustes.aboutBtn,et.addEventListener("click",()=>{window.location.hash="#/acerca"}),W.appendChild(et);const Fe=document.createElement("div");Fe.id="ajustes-update-card",Fe.style.display="none",Fe.className="update-card";const St=document.createElement("p");St.className="update-card-text",St.textContent=o.updateReady.text,Fe.appendChild(St);const ut=document.createElement("button");ut.type="button",ut.className="btn-primary",ut.style.marginTop="var(--space-xs)",ut.textContent=o.updateReady.updateBtn,ut.addEventListener("click",()=>{window.__swApplyUpdate?window.__swApplyUpdate():window.location.reload()}),Fe.appendChild(ut),W.appendChild(Fe);const ve=document.createElement("button");return ve.type="button",ve.className="btn-action btn-secondary",ve.textContent=o.checkUpdate.btn,ve.addEventListener("click",async()=>{if(ve.disabled=!0,ve.textContent=o.checkUpdate.checking,"serviceWorker"in navigator)try{if((await navigator.serviceWorker.ready).waiting){ve.textContent=o.checkUpdate.available,ve.disabled=!1,Fe.style.display="block";return}}catch{}const V=window.__swCheckUpdate;if(V){const J=await V();J==="available"?(ve.textContent=o.checkUpdate.available,ve.disabled=!1,Fe.style.display="block"):J==="error"?(ve.textContent=o.checkUpdate.errorMsg,ve.disabled=!1,setTimeout(()=>{ve.textContent=o.checkUpdate.btn},4e3)):(ve.textContent=o.checkUpdate.upToDate,ve.disabled=!1,setTimeout(()=>{ve.textContent=o.checkUpdate.btn},4e3))}else ve.textContent=o.checkUpdate.upToDate,ve.disabled=!1,setTimeout(()=>{ve.textContent=o.checkUpdate.btn},4e3)}),W.appendChild(ve),document.addEventListener("swUpdated",()=>{Fe.style.display="block"},{once:!0}),e.appendChild(r),e.appendChild(n),e.appendChild(p),s&&e.appendChild(s),e.appendChild(T),e.appendChild(f),e.appendChild(q),e.appendChild(Pe),e.appendChild(Ue),e.appendChild(xe),e.appendChild(D),e.appendChild(W),e.appendChild(S),t.appendChild(e),()=>{a.remove()}}const ea={voz:"Voz",cuerpo:"Cuerpo",silencio:"Silencio",respiracion:"Respiración",animo:"Ánimo"},yt="Si la ronquera te dura varios días, consultá con una fonoaudióloga o un médico.",Vt=[{id:"voz-silencio",category:"voz",title:"Pausa vocal en silencio",durationSeconds:60,steps:["Dejá de hablar por un minuto completo.","Aflojá los labios y dejá la boca apenas entreabierta.","Tomá aire suave por la nariz y descansá las cuerdas vocales."],note:yt},{id:"voz-bostezo",category:"voz",title:"Bostezo suave para soltar",durationSeconds:60,steps:["Provocá un bostezo lento abriendo la boca sin forzar.","Sentí cómo baja la mandíbula y se ensancha la garganta.","Soltá el aire con un suspiro mudo y relajá la lengua."],note:yt},{id:"voz-agua",category:"voz",title:"Tomar agua despacio",durationSeconds:60,steps:["Servite un vaso de agua fresca o tibia.","Tomá un sorbo chico y mantenelo un segundo en la boca.","Tragá despacio sintiendo cómo hidrata la garganta."],note:yt},{id:"voz-zumbido",category:"voz",title:'Zumbido suave con "mmm"',durationSeconds:60,steps:["Juntá los labios suavemente, sin apretar los dientes.",'Emití un sonido "mmm" bajito y cómodo, como masticando algo rico.',"Notá la vibración cosquilleando en los labios y la nariz."],note:yt},{id:"voz-grave",category:"voz",title:"Tono más grave y pausado",durationSeconds:75,steps:["Pensá en tu tono de voz habitual cuando hay mucho barullo.","Bajá un poquito el volumen y hablá un tono más grave.","Hacé pausas de un segundo entre frase y frase para no forzar."],note:yt},{id:"cuerpo-cuello",category:"cuerpo",title:"Estirar cuello y hombros",durationSeconds:60,steps:["Dejá caer la oreja derecha hacia el hombro derecho con suavidad.","Mantené tres respiraciones sin tironear y volvé al centro.","Repetí hacia el lado izquierdo y después rodá los hombros hacia atrás."]},{id:"cuerpo-espalda",category:"cuerpo",title:"Aliviar la espalda baja",durationSeconds:75,steps:["Parate con los pies separados al ancho de caderas.","Flexioná apenas las rodillas y apoyá las manos sobre los muslos.","Redondeá la columna como un gatito y después estirala suavemente."]},{id:"cuerpo-munecas-pies",category:"cuerpo",title:"Mover muñecas y tobillos",durationSeconds:60,steps:["Hacé círculos suaves con las dos muñecas hacia afuera y hacia adentro.","Sacudí los dedos como si te estuvieras secando gotitas de agua.","Levantá un pie y dibujá círculos con el tobillo; luego cambiá de pie."]},{id:"cuerpo-pies-apoyo",category:"cuerpo",title:"Apoyar los pies en la tierra",durationSeconds:60,steps:["Apoyá las dos plantas de los pies bien firmes en el piso.","Sentí el peso de tu cuerpo descargando hacia el suelo.","Aflojá las rodillas y dejá que los hombros caigan con calma."]},{id:"silencio-pico-ruido",category:"silencio",title:"Pausa tras un pico de ruido",durationSeconds:60,steps:["Cerrá los ojos unos segundos después del momento más ruidoso.","No intentes apagar los sonidos de alrededor; solo dejalos pasar.","Llevá tu atención al aire fresco entrando por tu nariz."]},{id:"silencio-oidos",category:"silencio",title:"Cubrir los oídos con las palmas",durationSeconds:60,steps:["Frotá las palmas de las manos para darles tibieza.","Tapate los oídos suavemente con las palmas ahuecadas.","Disfrutá del sonido apagado del mar adentro tuyo por unas respiraciones."]},{id:"silencio-ventana",category:"silencio",title:"Mirar a lo lejos por la ventana",durationSeconds:60,steps:["Acercate a una ventana o mirá el punto más lejano de la sala.","Desenfocá la vista del plano cercano y mirá un árbol o el cielo.","Parpadeá despacito dejando que los ojos descansen del foco corto."]},{id:"respiracion-tres-suspiros",category:"respiracion",title:"Tres suspiros hondos",durationSeconds:45,steps:["Tomá aire profundo por la nariz llenando el pecho.","Soltalo de golpe por la boca con un suspiro sonoro y aliviado.","Repetí dos veces más soltando cualquier tensión acumulada."]},{id:"respiracion-contar-lento",category:"respiracion",title:"Soltar el aire despacito",durationSeconds:60,steps:["Inhalá en 1, 2, 3 por la nariz.","Exhalá suavemente por la boca contando mentalmente hasta 6.","Repetí a tu propio ritmo sin apuro."]},{id:"respiracion-pecho-panza",category:"respiracion",title:"Mano en el pecho y mano en la panza",durationSeconds:60,steps:["Colocá una mano en el pecho y la otra en el ombligo.","Notá cuál de las dos manos se mueve más al respirar.","Buscá que el aire baje suave hacia la panza, inflando la mano de abajo."]},{id:"animo-cosa-bien",category:"animo",title:"Una cosa que hiciste bien hoy",durationSeconds:60,steps:["Pensá en un momento chiquito de hoy que salió lindo.","Puede ser una sonrisa, un abrazo, un límite puesto con cariño.","Reconocételo en silencio: eso también fue tu trabajo y tuvo valor."]},{id:"animo-sin-comparar",category:"animo",title:"Un minuto sin compararte",durationSeconds:60,steps:["Recordá que cada sala y cada grupo tienen dinámicas distintas.",'Soltá lo que creés que "otra docente haría mejor".',"Hacés lo mejor que podés con los recursos y el día que tenés hoy."]},{id:"animo-agradecer",category:"animo",title:"Agradecé un detalle del día",durationSeconds:60,steps:["Buscá un detalle simple del día: un mate caliente, el sol, una risa.","Traé esa imagen a la cabeza y sentí el agradecimiento en el pecho.","Guardalo como un pequeño refugio para cuando lo necesites."]}];function At(t,e){const a=[...t];for(let r=a.length-1;r>0;r--){const n=Math.floor(e()*(r+1)),i=a[r];a[r]=a[n],a[n]=i}return a}function Cn(t,e={}){const a=e.count??3,r=e.rng??Math.random,n=new Set(e.excludeIds??[]);let i=t.filter(m=>!(e.category&&e.category!=="todas"&&m.category!==e.category||e.maxDuration&&m.durationSeconds>e.maxDuration));if(i.length===0)return[];const p=i.filter(m=>!n.has(m.id));if(p.length>=a)return At(p,r).slice(0,a);const s=At(p,r),S=a-s.length,c=i.filter(m=>n.has(m.id)),T=At(c,r).slice(0,S);return[...s,...T].slice(0,a)}const xn=["todas","voz","cuerpo","silencio","respiracion","animo"];function yn(t){const e=document.createElement("section");e.className="pausa-view screen-fade-in",e.setAttribute("aria-label",o.pausa.title);const a=document.createElement("style");a.textContent=`
    .pausa-view {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
      padding: var(--space-md) var(--space-md) var(--space-xl);
      max-width: 480px;
      margin: 0 auto;
      width: 100%;
    }

    .pausa-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .pausa-nav-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-bosque);
      background: none;
      border: none;
      cursor: pointer;
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      display: flex;
      align-items: center;
      gap: var(--space-xs);
    }

    .pausa-nav-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    .pausa-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-xs);
    }

    .pausa-title {
      font-family: var(--font-pixel);
      font-size: 0.875rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .pausa-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: 0;
      line-height: 1.4;
    }

    /* Filtro horizontal de categorías con scroll táctil suave */
    .filter-bar {
      display: flex;
      gap: var(--space-xs);
      overflow-x: auto;
      padding: var(--space-xs) 0;
      scrollbar-width: none;
      -webkit-overflow-scrolling: touch;
      margin: 0 calc(-1 * var(--space-md));
      padding-left: var(--space-md);
      padding-right: var(--space-md);
    }

    .filter-bar::-webkit-scrollbar {
      display: none;
    }

    .filter-chip {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-bosque);
      background-color: var(--color-crema);
      border: 1.5px solid var(--color-salvia);
      border-radius: var(--border-radius-full);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      cursor: pointer;
      white-space: nowrap;
      transition: background-color var(--transition-fast), color var(--transition-fast), border-color var(--transition-fast);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .filter-chip.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .filter-chip:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Lista de desafíos */
    .challenges-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .challenge-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-shadow: 2px 2px 0 var(--color-tinta);
    }

    .challenge-card-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
    }

    .challenge-category-badge {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--color-bosque);
      background-color: var(--color-salvia);
      padding: 2px 8px;
      border-radius: var(--border-radius-sm);
    }

    .challenge-duration {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      font-weight: 600;
    }

    .challenge-card-title {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      font-weight: 700;
      color: var(--color-tinta);
      margin: var(--space-xs) 0;
      line-height: 1.3;
    }

    .challenge-btn-start {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
      align-self: flex-start;
      margin-top: var(--space-xs);
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .challenge-btn-start:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .challenge-btn-start:active {
      transform: translateY(1px);
    }

    .challenge-btn-start:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Botón Otras ideas */
    .btn-other-ideas {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-bosque);
      background-color: var(--color-menta);
      border: 2px solid var(--color-musgo);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
      margin: var(--space-xs) 0;
    }

    .btn-other-ideas:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Tarjeta Respirar un rato */
    .respirar-card {
      background-color: var(--color-celeste);
      border: 2px solid var(--color-agua-profunda);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .respirar-card-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-agua-profunda);
      margin: 0;
      display: flex;
      align-items: center;
      gap: var(--space-xs);
    }

    .respirar-card-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.4;
    }

    .respirar-card-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-agua-profunda);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
      align-self: flex-start;
      margin-top: var(--space-xs);
    }

    .respirar-card-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Botón Ahora no (mismo peso visual que los de salir, sin culpa) */
    .btn-now-not {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-musgo);
      background: none;
      border: 2px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      text-align: center;
      margin-top: var(--space-xs);
    }

    .btn-now-not:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }
  `,document.head.appendChild(a);const r=document.createElement("nav");r.className="pausa-nav",r.setAttribute("aria-label","Navegación de pausa");const n=document.createElement("button");n.className="pausa-nav-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"}),r.appendChild(n);const i=document.createElement("header");i.className="pausa-header";const p=document.createElement("h1");p.className="pausa-title",p.textContent=o.pausa.title;const s=document.createElement("p");s.className="pausa-subtitle",s.textContent=o.pausa.subtitle,i.appendChild(p),i.appendChild(s);let S="todas",c=[];const T=document.createElement("div");T.className="filter-bar",T.setAttribute("role","radiogroup"),T.setAttribute("aria-label","Filtrar por categoría");const m=[],v=document.createElement("div");v.className="challenges-list",v.setAttribute("aria-live","polite");function M(b,y){v.innerHTML="";const k=Cn(Vt,{count:3,category:b,excludeIds:y});c=k.map(E=>E.id),k.forEach(E=>{const H=document.createElement("article");H.className="challenge-card";const A=document.createElement("div");A.className="challenge-card-top";const L=document.createElement("span");L.className="challenge-category-badge",L.textContent=ea[E.category];const z=document.createElement("span");z.className="challenge-duration",z.textContent=`${E.durationSeconds} seg`,A.appendChild(L),A.appendChild(z);const w=document.createElement("h2");w.className="challenge-card-title",w.textContent=E.title;const _=document.createElement("button");_.className="challenge-btn-start",_.setAttribute("aria-label",`Empezar desafío: ${E.title}`),_.appendChild(ee("play",{size:10})),_.appendChild(document.createTextNode(` ${o.pausa.startBtn}`)),_.addEventListener("click",()=>{window.location.hash=`#/desafio/${E.id}`}),H.appendChild(A),H.appendChild(w),H.appendChild(_),v.appendChild(H)})}xn.forEach(b=>{const y=document.createElement("button");y.className=`filter-chip ${b===S?"active":""}`,y.setAttribute("role","radio"),y.setAttribute("aria-checked",b===S?"true":"false"),y.textContent=b==="todas"?o.pausa.filterAll:ea[b],y.addEventListener("click",()=>{S=b,m.forEach(k=>{k.classList.remove("active"),k.setAttribute("aria-checked","false")}),y.classList.add("active"),y.setAttribute("aria-checked","true"),M(S,[])}),m.push(y),T.appendChild(y)});const x=document.createElement("button");x.className="btn-other-ideas",x.appendChild(ee("rotate",{size:12})),x.appendChild(document.createTextNode(` ${o.pausa.otherIdeasBtn}`)),x.addEventListener("click",()=>{M(S,c)});const l=document.createElement("aside");l.className="respirar-card";const d=document.createElement("h2");d.className="respirar-card-title",d.appendChild(ee("wind",{size:12})),d.appendChild(document.createTextNode(` ${o.pausa.respirarCardTitle}`));const g=document.createElement("p");g.className="respirar-card-desc",g.textContent=o.pausa.respirarCardDesc;const C=document.createElement("button");C.className="respirar-card-btn",C.textContent=o.pausa.respirarBtn,C.setAttribute("aria-label","Ir a la pantalla de respiración guiada"),C.addEventListener("click",()=>{window.location.hash="#/respirar"}),l.appendChild(d),l.appendChild(g),l.appendChild(C);const f=document.createElement("button");return f.className="btn-now-not",f.textContent=o.pausa.nowNotBtn,f.setAttribute("aria-label","Volver al jardín sin hacer una pausa ahora"),f.addEventListener("click",()=>{window.location.hash="#/jardin"}),M(S,[]),e.appendChild(r),e.appendChild(i),e.appendChild(T),e.appendChild(v),e.appendChild(x),e.appendChild(l),e.appendChild(f),t.appendChild(e),()=>{a.remove()}}function Mn(t,e){const a=Vt.find(Q=>Q.id===e)??Vt[0],r=document.createElement("section");r.className="desafio-view screen-fade-in",r.setAttribute("aria-label",a.title);const n=document.createElement("style");n.textContent=`
    .desafio-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-md);
      padding: var(--space-md);
      max-width: 440px;
      margin: 0 auto;
      width: 100%;
      min-height: calc(100vh - 40px);
      justify-content: space-between;
    }

    .desafio-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .desafio-quit-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-musgo);
      background: none;
      border: none;
      cursor: pointer;
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
    }

    .desafio-quit-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    .desafio-step-badge {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 700;
      color: var(--color-bosque);
      background-color: var(--color-salvia);
      padding: 4px 12px;
      border-radius: var(--border-radius-full);
    }

    /* Barra de progreso suave continua (sin cuenta regresiva agresiva) */
    .desafio-progress-track {
      width: 100%;
      height: 8px;
      background-color: var(--color-salvia);
      border-radius: var(--border-radius-full);
      overflow: hidden;
      border: 1px solid var(--color-musgo);
    }

    .desafio-progress-fill {
      height: 100%;
      width: 0%;
      background-color: var(--color-bosque);
      border-radius: var(--border-radius-full);
      transition: width 0.2s linear;
    }

    /* Contenido central */
    .desafio-content {
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: var(--space-md);
      width: 100%;
    }

    .desafio-title {
      font-family: var(--font-pixel);
      font-size: 0.875rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.5;
    }

    .desafio-canvas-wrap {
      display: flex;
      align-items: center;
      justify-content: center;
      margin: var(--space-xs) 0;
    }

    .desafio-step-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-lg) var(--space-md);
      width: 100%;
      box-shadow: 2px 2px 0 var(--color-tinta);
    }

    .desafio-step-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-lg);
      font-weight: 600;
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.5;
    }

    .desafio-note {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-musgo);
      margin: var(--space-xs) 0 0;
      line-height: 1.4;
      font-style: italic;
    }

    /* Botones de acción */
    .desafio-actions {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      width: 100%;
    }

    .btn-step-next {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      font-weight: 700;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .btn-step-next:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .btn-step-next:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    .desafio-sub-actions {
      display: flex;
      gap: var(--space-sm);
      width: 100%;
    }

    .btn-pause-toggle {
      flex: 1;
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-bosque);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-musgo);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
    }

    .btn-pause-toggle:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Modal o estado de fin */
    .desafio-finish-state {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-lg) var(--space-md);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-md);
      text-align: center;
      width: 100%;
      box-shadow: 2px 2px 0 var(--color-tinta);
    }

    .desafio-finish-title {
      font-family: var(--font-pixel);
      font-size: 0.875rem;
      color: var(--color-bosque);
      margin: 0;
    }

    .desafio-finish-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.5;
    }
  `,document.head.appendChild(n);let i=null;const p=async()=>{var Q;try{"wakeLock"in navigator&&typeof((Q=navigator.wakeLock)==null?void 0:Q.request)=="function"&&(i=await navigator.wakeLock.request("screen"))}catch{}},s=()=>{try{i&&typeof i.release=="function"&&(i.release(),i=null)}catch{}};p();const S=document.createElement("div");S.className="desafio-top-bar";const c=document.createElement("span");c.className="desafio-step-badge";const T=document.createElement("button");T.className="desafio-quit-btn",T.textContent=o.desafio.quitBtn,T.setAttribute("aria-label","Terminar el desafío antes"),S.appendChild(c),S.appendChild(T);const m=document.createElement("div");m.className="desafio-progress-track",m.setAttribute("role","progressbar"),m.setAttribute("aria-valuemin","0"),m.setAttribute("aria-valuemax","100"),m.setAttribute("aria-valuenow","0");const v=document.createElement("div");v.className="desafio-progress-fill",m.appendChild(v);const M=document.createElement("div");M.className="desafio-canvas-wrap",M.setAttribute("aria-hidden","true");const x=a.category==="cuerpo"?Oa:a.category==="silencio"?$a:a.category==="respiracion"?_a:_t,l=4,{canvas:d,ctx:g}=Oe(32*l,32*l),C=le(x),f=new Ot(()=>{g.clearRect(0,0,32*l,32*l),te(g,C,0,0,l)});f.add(C),f.start(),te(g,C,0,0,l),M.appendChild(d);const b=document.createElement("div");b.className="desafio-content";const y=document.createElement("h1");y.className="desafio-title",y.textContent=a.title;const k=document.createElement("div");k.className="desafio-step-card",k.setAttribute("aria-live","polite");const E=document.createElement("p");E.className="desafio-step-text",k.appendChild(E);let H=null;a.note&&(H=document.createElement("p"),H.className="desafio-note",H.textContent=a.note,k.appendChild(H)),b.appendChild(y),b.appendChild(M),b.appendChild(k);const A=document.createElement("div");A.className="desafio-actions";const L=document.createElement("button");L.className="btn-step-next",L.textContent=o.desafio.nextBtn;const z=document.createElement("div");z.className="desafio-sub-actions";const w=document.createElement("button");w.className="btn-pause-toggle";const _=ee("pause",{size:10});w.appendChild(_);const U=document.createTextNode(` ${o.desafio.pauseBtn}`);w.appendChild(U),z.appendChild(w),A.appendChild(L),A.appendChild(z);let j=0;const G=a.steps.length;let O=!1,ae=!1;const u=Date.now();let q=0,ne=0;function fe(){c.textContent=`${o.desafio.stepLabel} ${j+1} ${o.desafio.stepOf} ${G}`,E.textContent=a.steps[j],j===G-1?L.textContent=o.desafio.finishBtn:L.textContent=o.desafio.nextBtn}fe();let se=null;function be(){if(!O&&!ae){const Q=Date.now()-u-q,re=Math.min(1,Q/(a.durationSeconds*1e3)),F=Math.floor(re*100);v.style.width=`${F}%`,m.setAttribute("aria-valuenow",F.toString())}se=requestAnimationFrame(be)}se=requestAnimationFrame(be),w.addEventListener("click",()=>{O=!O,w.innerHTML="",O?(ne=Date.now(),w.appendChild(ee("play",{size:10})),w.appendChild(document.createTextNode(` ${o.desafio.resumeBtn}`))):(q+=Date.now()-ne,w.appendChild(ee("pause",{size:10})),w.appendChild(document.createTextNode(` ${o.desafio.pauseBtn}`)))});function Ne(Q,re){ae=!0,s(),se&&cancelAnimationFrame(se),Mt();const F=Math.round((Date.now()-u-q)/1e3);Sa("desafio",{challengeId:a.id,title:a.title,category:a.category,durationSeconds:F,completed:Q}),r.innerHTML="";const ie=document.createElement("div");ie.className="desafio-finish-state";const Me=document.createElement("h2");Me.className="desafio-finish-title",Me.textContent=o.desafio.doneTitle;const ue=document.createElement("p");ue.className="desafio-finish-text",ue.textContent=re;const de=document.createElement("button");de.className="btn-step-next",de.textContent=o.desafio.backToGarden,de.addEventListener("click",()=>{window.location.hash="#/jardin"}),ie.appendChild(M),ie.appendChild(Me),ie.appendChild(ue),ie.appendChild(de),r.appendChild(ie),de.focus()}return L.addEventListener("click",()=>{j<G-1?(j+=1,fe(),Mt()):Ne(!0,o.desafio.doneMessage)}),T.addEventListener("click",()=>{Ne(!1,o.desafio.quitWarmth)}),r.appendChild(S),r.appendChild(m),r.appendChild(b),r.appendChild(A),t.appendChild(r),()=>{s(),se&&cancelAnimationFrame(se),f.stop(),n.remove()}}const zt={suave:{id:"suave",name:"Suave",subtitle:"4 seg - 6 seg",description:"Inhalar en 4, exhalar en 6. Ideal para aflojar el cuerpo y bajar un cambio.",phases:[{type:"inhalar",durationSeconds:4,label:"Tomá aire despacito por la nariz",salaLabel:"Inflamos como un globo"},{type:"exhalar",durationSeconds:6,label:"Soltá el aire lento por la boca",salaLabel:"Soltamos el aire como una brisa"}],cycleDurationSeconds:10},cuadrada:{id:"cuadrada",name:"Cuadrada",subtitle:"4 - 4 - 4 - 4",description:"Cuatro tiempos iguales con pausas suaves. Ayuda a despejar y ordenar la mente.",phases:[{type:"inhalar",durationSeconds:4,label:"Tomá aire despacito",salaLabel:"Tomamos aire juntos"},{type:"pausa",durationSeconds:4,label:"Sostené un instante sin apretar",salaLabel:"Esperamos quietitos como ranas"},{type:"exhalar",durationSeconds:4,label:"Soltá el aire despacito",salaLabel:"Soltamos el aire suave"},{type:"pausa",durationSeconds:4,label:"Un segundito en calma",salaLabel:"Quedamos en silencio"}],cycleDurationSeconds:16},corta:{id:"corta",name:"Corta",subtitle:"3 seg - 5 seg",description:"Rápida y liviana. Perfecta para un minuto entre una actividad y la siguiente.",phases:[{type:"inhalar",durationSeconds:3,label:"Aire adentro",salaLabel:"Aire adentro despacio"},{type:"exhalar",durationSeconds:5,label:"Aire afuera largo",salaLabel:"Soplamos como una pluma"}],cycleDurationSeconds:8}};function En(t,e,a,r=!1){const n=Math.max(0,e);if(n>=a){const d=t.phases[t.phases.length-1];return{isFinished:!0,currentPhaseIndex:t.phases.length-1,currentPhase:d,phaseElapsedSeconds:d.durationSeconds,phaseRemainingSeconds:0,phaseProgress:1,cycleIndex:Math.floor(a/t.cycleDurationSeconds),totalElapsedSeconds:a,totalDurationSeconds:a,totalProgress:1,displayText:r?"¡Muy bien, terminamos!":"Sesión completada con calma"}}const p=n%t.cycleDurationSeconds,s=Math.floor(n/t.cycleDurationSeconds);let S=0,c=0,T=t.phases[0];for(let d=0;d<t.phases.length;d++){const g=t.phases[d];if(p<S+g.durationSeconds){c=d,T=g;break}S+=g.durationSeconds}const m=p-S,v=Math.max(0,T.durationSeconds-m),M=Math.min(1,Math.max(0,m/T.durationSeconds)),x=Math.min(1,Math.max(0,n/a)),l=r?T.salaLabel:T.label;return{isFinished:!1,currentPhaseIndex:c,currentPhase:T,phaseElapsedSeconds:m,phaseRemainingSeconds:v,phaseProgress:M,cycleIndex:s,totalElapsedSeconds:n,totalDurationSeconds:a,totalProgress:x,displayText:l}}function wn(t){const e=document.createElement("section");e.className="respirar-view screen-fade-in",e.setAttribute("aria-label",o.respirar.title);const a=document.createElement("style");a.textContent=`
    .respirar-view {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-md);
      padding: var(--space-md);
      max-width: 440px;
      margin: 0 auto;
      width: 100%;
      min-height: calc(100vh - 40px);
      justify-content: space-between;
    }

    .respirar-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      width: 100%;
    }

    .respirar-back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-bosque);
      background: none;
      border: none;
      cursor: pointer;
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
    }

    .respirar-back-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Setup / Selector */
    .respirar-setup {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
      width: 100%;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      box-shadow: 2px 2px 0 var(--color-tinta);
    }

    .setup-header {
      text-align: center;
    }

    .setup-title {
      font-family: var(--font-pixel);
      font-size: 0.875rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.5;
    }

    .setup-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: var(--space-xs) 0 0;
    }

    .setup-section-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-tinta);
      margin: var(--space-xs) 0 4px;
    }

    .options-row {
      display: flex;
      gap: var(--space-xs);
      width: 100%;
    }

    .option-btn {
      flex: 1;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-bosque);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-salvia);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) 4px;
      min-height: var(--touch-target-min);
      cursor: pointer;
      text-align: center;
      transition: background-color var(--transition-fast), color var(--transition-fast);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2px;
    }

    .option-btn.active {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .option-btn:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Switch modo sala */
    .sala-switch-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
      padding: var(--space-xs) 0;
      border-top: 1px solid var(--color-salvia);
      border-bottom: 1px solid var(--color-salvia);
    }

    .sala-label-wrap {
      display: flex;
      flex-direction: column;
    }

    .sala-label-title {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-tinta);
    }

    .sala-label-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-musgo);
    }

    .sala-checkbox {
      width: 24px;
      height: 24px;
      cursor: pointer;
      accent-color: var(--color-bosque);
    }

    .respirar-warning {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-musgo);
      font-style: italic;
      text-align: center;
      margin: 0;
    }

    .btn-start-breathing {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      font-weight: 700;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
      width: 100%;
    }

    .btn-start-breathing:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }

    /* Pantalla Activa de Respiración */
    .breathing-active-wrap {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: space-between;
      width: 100%;
      height: 100%;
      flex: 1;
      gap: var(--space-md);
    }

    .breathing-circle-container {
      position: relative;
      width: 220px;
      height: 220px;
      display: flex;
      align-items: center;
      justify-content: center;
      margin: auto 0;
    }

    .breathing-orb {
      position: absolute;
      width: 180px;
      height: 180px;
      border-radius: 50%;
      background: radial-gradient(circle, var(--color-menta) 0%, var(--color-celeste) 70%, var(--color-salvia) 100%);
      border: 3px solid var(--color-bosque);
      transform: scale(0.85);
      transition: transform 0.4s ease-out;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 4px 12px rgba(43, 58, 66, 0.12);
    }

    /* Respeto a prefers-reduced-motion */
    @media (prefers-reduced-motion: reduce) {
      .breathing-orb {
        transform: scale(1) !important;
        transition: none !important;
      }
    }

    .breathing-phase-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-xl);
      font-weight: 700;
      color: var(--color-bosque);
      text-align: center;
      margin: 0;
      line-height: 1.4;
      max-width: 300px;
      min-height: 3.5rem;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .breathing-phase-text.sala-mode {
      font-size: 1.5rem;
      color: var(--color-tinta);
    }

    .breathing-controls {
      display: flex;
      gap: var(--space-sm);
      width: 100%;
    }

    .btn-b-control {
      flex: 1;
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-xs);
    }

    .btn-b-control.secondary {
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border-color: var(--color-musgo);
    }

    .btn-b-control:focus-visible {
      outline: 2px solid var(--color-acento);
      outline-offset: 2px;
    }
  `,document.head.appendChild(a);let r=null;const n=async()=>{var j;try{"wakeLock"in navigator&&typeof((j=navigator.wakeLock)==null?void 0:j.request)=="function"&&(r=await navigator.wakeLock.request("screen"))}catch{}},i=()=>{try{r&&typeof r.release=="function"&&(r.release(),r=null)}catch{}},p=document.createElement("nav");p.className="respirar-nav";const s=document.createElement("button");s.className="respirar-back-btn",s.textContent=o.app.back,s.setAttribute("aria-label","Volver a la selección de pausa"),s.addEventListener("click",()=>{window.location.hash="#/pausa"}),p.appendChild(s);let S="suave",c=1,T=!1;const m=document.createElement("div");m.className="respirar-setup";const v=document.createElement("header");v.className="setup-header";const M=document.createElement("h1");M.className="setup-title",M.textContent=o.respirar.title;const x=document.createElement("p");x.className="setup-subtitle",x.textContent=o.respirar.subtitle,v.appendChild(M),v.appendChild(x);const l=document.createElement("p");l.className="setup-section-label",l.textContent=o.respirar.patternLabel;const d=document.createElement("div");d.className="options-row",d.setAttribute("role","radiogroup"),d.setAttribute("aria-label",o.respirar.patternLabel);const g=[];Object.keys(zt).forEach(j=>{const G=zt[j],O=document.createElement("button");O.className=`option-btn ${j===S?"active":""}`,O.setAttribute("role","radio"),O.setAttribute("aria-checked",j===S?"true":"false"),O.innerHTML=`<strong>${G.name}</strong><span>${G.subtitle}</span>`,O.addEventListener("click",()=>{S=j,g.forEach(ae=>{ae.classList.remove("active"),ae.setAttribute("aria-checked","false")}),O.classList.add("active"),O.setAttribute("aria-checked","true")}),g.push(O),d.appendChild(O)});const C=document.createElement("p");C.className="setup-section-label",C.textContent=o.respirar.durationLabel;const f=document.createElement("div");f.className="options-row",f.setAttribute("role","radiogroup"),f.setAttribute("aria-label",o.respirar.durationLabel);const b=[{min:1,label:o.respirar.minute1},{min:2,label:o.respirar.minute2},{min:3,label:o.respirar.minute3}],y=[];b.forEach(j=>{const G=document.createElement("button");G.className=`option-btn ${j.min===c?"active":""}`,G.setAttribute("role","radio"),G.setAttribute("aria-checked",j.min===c?"true":"false"),G.textContent=j.label,G.addEventListener("click",()=>{c=j.min,y.forEach(O=>{O.classList.remove("active"),O.setAttribute("aria-checked","false")}),G.classList.add("active"),G.setAttribute("aria-checked","true")}),y.push(G),f.appendChild(G)});const k=document.createElement("label");k.className="sala-switch-row";const E=document.createElement("div");E.className="sala-label-wrap";const H=document.createElement("span");H.className="sala-label-title",H.textContent=o.respirar.salaModeTitle;const A=document.createElement("span");A.className="sala-label-desc",A.textContent=o.respirar.salaModeDesc,E.appendChild(H),E.appendChild(A);const L=document.createElement("input");L.type="checkbox",L.className="sala-checkbox",L.checked=T,L.addEventListener("change",()=>{T=L.checked}),k.appendChild(E),k.appendChild(L);const z=document.createElement("p");z.className="respirar-warning",z.textContent=o.respirar.warning;const w=document.createElement("button");w.className="btn-start-breathing",w.appendChild(ee("play",{size:12})),w.appendChild(document.createTextNode(` ${o.respirar.startBtn}`)),m.appendChild(v),m.appendChild(l),m.appendChild(d),m.appendChild(C),m.appendChild(f),m.appendChild(k),m.appendChild(z),m.appendChild(w);let _=null;function U(){n(),e.innerHTML="";const j=document.createElement("div");j.className="breathing-active-wrap";const G=document.createElement("div");G.className="respirar-nav";const O=document.createElement("button");O.className="respirar-back-btn",O.textContent=o.respirar.quitBtn,G.appendChild(O);const ae=document.createElement("div");ae.className="breathing-circle-container";const u=document.createElement("div");u.className="breathing-orb";const q=3,{canvas:ne,ctx:fe}=Oe(32*q,32*q),se=le(Da),be=le(Va),Ne=le(_t);u.appendChild(ne),ae.appendChild(u);const Q=document.createElement("p");Q.className=`breathing-phase-text ${T?"sala-mode":""}`,Q.setAttribute("aria-live","polite");const re=document.createElement("div");re.className="breathing-controls";const F=document.createElement("button");F.className="btn-b-control secondary",F.appendChild(ee("pause",{size:10})),F.appendChild(document.createTextNode(` ${o.respirar.pauseBtn}`)),re.appendChild(F),j.appendChild(G),j.appendChild(Q),j.appendChild(ae),j.appendChild(re),e.appendChild(j);const ie=zt[S],Me=c*60,ue=Date.now();let de=0,tt=0,$e=!1,Qe="";function Ke(Be,pe){_&&cancelAnimationFrame(_),i(),Mt();const Ge=Math.round((Date.now()-ue-de)/1e3);Sa("respiracion",{pattern:ie.id,durationSeconds:Ge,salaMode:T,completed:Be}),e.innerHTML="";const Ce=document.createElement("div");Ce.className="respirar-setup",Ce.style.textAlign="center";const Ee=document.createElement("h2");Ee.className="setup-title",Ee.textContent=o.respirar.doneTitle;const Re=document.createElement("p");Re.className="setup-subtitle",Re.textContent=pe;const ke=document.createElement("button");ke.className="btn-start-breathing",ke.textContent=o.respirar.backToGarden,ke.addEventListener("click",()=>{window.location.hash="#/jardin"}),Ce.appendChild(Ee),Ce.appendChild(Re),Ce.appendChild(ke),e.appendChild(Ce),ke.focus()}F.addEventListener("click",()=>{$e=!$e,F.innerHTML="",$e?(tt=Date.now(),F.appendChild(ee("play",{size:10})),F.appendChild(document.createTextNode(` ${o.respirar.resumeBtn}`))):(de+=Date.now()-tt,F.appendChild(ee("pause",{size:10})),F.appendChild(document.createTextNode(` ${o.respirar.pauseBtn}`)))}),O.addEventListener("click",()=>{Ke(!1,o.respirar.quitWarmth)});function je(){if(!$e){const Be=(Date.now()-ue-de)/1e3,pe=En(ie,Be,Me,T);if(pe.isFinished){Ke(!0,T?o.respirar.doneMessageSala:o.respirar.doneMessage);return}pe.currentPhase.type!==Qe&&(Qe=pe.currentPhase.type,Mt()),Q.textContent=pe.displayText;let Ge=.85;pe.currentPhase.type==="inhalar"?Ge=.85+.35*pe.phaseProgress:pe.currentPhase.type==="pausa"?Ge=1.2:pe.currentPhase.type==="exhalar"&&(Ge=1.2-.35*pe.phaseProgress),u.style.transform=`scale(${Ge})`,fe.clearRect(0,0,32*q,32*q),pe.currentPhase.type==="inhalar"?te(fe,se,0,0,q):pe.currentPhase.type==="exhalar"?te(fe,be,0,0,q):te(fe,Ne,0,0,q)}_=requestAnimationFrame(je)}Mt(),_=requestAnimationFrame(je)}return w.addEventListener("click",()=>{U()}),e.appendChild(p),e.appendChild(m),t.appendChild(e),()=>{i(),_&&cancelAnimationFrame(_),a.remove()}}function Nn(t){t.innerHTML="";const e=document.createElement("section");e.className="coleccion-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.coleccion.title);const a=document.createElement("style");a.textContent=`
    .coleccion-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
      gap: var(--space-md);
    }

    .coleccion-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .coleccion-title {
      font-family: var(--font-pixel);
      font-size: 0.8125rem;
      color: var(--color-bosque);
      line-height: 1.6;
      margin: 0;
      text-align: center;
      flex: 1;
    }

    .btn-acomodar-top {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      white-space: nowrap;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .btn-acomodar-top:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .empty-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-lg);
      text-align: center;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--space-sm);
    }

    .empty-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      color: var(--color-agua-profunda);
      line-height: 1.5;
      margin: 0;
    }

    .category-section {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .category-title {
      font-family: var(--font-pixel);
      font-size: 0.6875rem;
      color: var(--color-bosque);
      margin: var(--space-xs) 0 0;
      line-height: 1.6;
    }

    .items-grid {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .item-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm);
      display: flex;
      align-items: center;
      gap: var(--space-md);
      box-shadow: 2px 2px 0 var(--color-bosque);
    }

    .item-sprite-wrap {
      width: 52px;
      height: 52px;
      background-color: var(--color-salvia);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .item-info {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .item-name {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.4;
    }

    .item-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0;
      line-height: 1.35;
    }

    .item-badge {
      display: inline-block;
      align-self: flex-start;
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      background-color: var(--color-turquesa);
      color: var(--color-tinta);
      padding: 2px 6px;
      border-radius: 4px;
      border: 1px solid var(--color-bosque);
      margin-top: 4px;
    }

    .item-action-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      cursor: pointer;
      flex-shrink: 0;
      transition: transform var(--transition-fast);
    }

    .item-action-btn:hover {
      transform: translateY(-1px);
    }
  `,document.head.appendChild(a);const r=Le(),n=new Set(r.obtainedItemIds),i=new Map(r.placedDecorations.map(m=>[m.catalogId,m])),p=Wt.filter(m=>n.has(m.id)),s=document.createElement("div");s.className="coleccion-top";const S=document.createElement("button");S.className="back-btn",S.textContent=o.coleccion.back,S.setAttribute("aria-label","Volver al jardín"),S.addEventListener("click",()=>{window.location.hash="#/jardin"});const c=document.createElement("h1");c.className="coleccion-title",c.textContent=o.coleccion.title;const T=document.createElement("button");if(T.className="btn-acomodar-top",T.textContent=o.jardin.decorarBtn,T.setAttribute("aria-label","Acomodar elementos en el jardín"),T.addEventListener("click",()=>{window.location.hash="#/jardin?modo=acomodar"}),s.appendChild(S),s.appendChild(c),s.appendChild(T),e.appendChild(s),p.length===0){const m=document.createElement("div");m.className="empty-card";const v=document.createElement("p");v.className="empty-text",v.textContent=o.coleccion.emptyHint,m.appendChild(v),e.appendChild(m)}else{const m=["visitantes","hongos","plantas","agua","cielo","cositas"];for(const v of m){const M=p.filter(g=>g.category===v);if(M.length===0)continue;const x=document.createElement("div");x.className="category-section";const l=document.createElement("h2");l.className="category-title",l.textContent=lo[v],x.appendChild(l);const d=document.createElement("div");d.className="items-grid";for(const g of M){const C=kn(g,i.has(g.id));d.appendChild(C)}x.appendChild(d),e.appendChild(x)}}return t.appendChild(e),()=>{a.remove()}}function kn(t,e){const a=document.createElement("div");a.className="item-card";const r=document.createElement("div");r.className="item-sprite-wrap";const{canvas:n,ctx:i}=Oe(48,48),p=le(t.sprite);te(i,p,0,0,3),r.appendChild(n);const s=document.createElement("div");s.className="item-info";const S=document.createElement("h3");S.className="item-name",S.textContent=t.name;const c=document.createElement("p");if(c.className="item-desc",c.textContent=t.description,s.appendChild(S),s.appendChild(c),e){const m=document.createElement("span");m.className="item-badge",m.textContent=o.coleccion.placedBadge,s.appendChild(m)}const T=document.createElement("button");return T.className="item-action-btn",T.textContent=o.jardin.decorarBtn,T.setAttribute("aria-label",`Acomodar ${t.name} en el jardín`),T.addEventListener("click",()=>{window.location.hash=`#/jardin?modo=acomodar&item=${t.id}`}),a.appendChild(r),a.appendChild(s),a.appendChild(T),a}const ta={1:"Lunes",2:"Martes",3:"Miércoles",4:"Jueves",5:"Viernes",6:"Sábado",7:"Domingo"},Hn={voz:"Voz",cuerpo:"Cuerpo",silencio:"Silencio",respiracion:"Respiración",animo:"Ánimo"},aa=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function Gt(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${r}`}function An(t){const[e,a,r]=t.split("-").map(Number);return new Date(e,a-1,r)}function zn(t){const e=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=e.getDay(),r=a===0?-6:1-a;return e.setDate(e.getDate()+r),e}function Gn(t,e){const a=t.getDate(),r=e.getDate(),n=aa[t.getMonth()],i=aa[e.getMonth()],p=t.getFullYear(),s=e.getFullYear();return n===i&&p===s?`Semana del ${a} al ${r} de ${n}`:p===s?`Semana del ${a} de ${n} al ${r} de ${i}`:`Semana del ${a} de ${n} (${p}) al ${r} de ${i} (${s})`}function Ln({entries:t,referenceDate:e=new Date,weekOffset:a=0,includeWeekend:r=!1}){const n=Math.min(0,a),i=zn(e),p=new Date(i);p.setDate(p.getDate()+n*7);const s=r?7:5,S=new Date(p);S.setDate(S.getDate()+(s-1));const c=n===0,T=n<0,m=[],v=[];for(let f=0;f<s;f++){const b=new Date(p);b.setDate(b.getDate()+f);const y=Gt(b);v.push(y);const k=f+1,E=ta[k],H=t.filter(z=>z.date===y&&(z.type==="checkin"||z.type==="diario")).sort((z,w)=>w.createdAt.localeCompare(z.createdAt));let A=null;for(const z of H)if("mood"in z.data&&z.data.mood){A=z.data.mood;break}const L=A?`${E}: ${A}`:E;m.push({date:y,dayNumber:k,dayName:E,mood:A,accessibleLabel:L})}const M=[],x=new Set(v),l=t.filter(f=>f.type==="diario"&&x.has(f.date)).sort((f,b)=>f.date!==b.date?b.date.localeCompare(f.date):b.createdAt.localeCompare(f.createdAt));for(const f of l){const b=f.data;if(b.lindo&&b.lindo.trim().length>0){const k=An(f.date).getDay(),E=k===0?7:k;if(M.push({dayName:ta[E],text:b.lindo.trim(),date:f.date}),M.length>=3)break}}const d=new Set,g=t.filter(f=>(f.type==="desafio"||f.type==="respiracion")&&x.has(f.date));for(const f of g)if(f.type==="respiracion")d.add("Respiración");else if(f.type==="desafio"&&"category"in f.data){const b=f.data.category,y=Hn[b]??b;d.add(y)}const C=Array.from(d).sort();return{startDate:Gt(p),endDate:Gt(S),label:Gn(p,S),isCurrentWeek:c,canGoNext:T,days:m,niceMoments:M,caredCategories:C}}const Lt={MIN_DAY_RECORDS:5,THRESHOLD_RATIO:.7},jn={1:"los lunes",2:"los martes",3:"los miércoles",4:"los jueves",5:"los viernes",6:"los sábados",7:"los domingos"},Bn=new Set(["contenta","tranquila"]),Rn=new Set(["cansada","tensa","triste"]);function Pn(t){const[e,a,r]=t.split("-").map(Number),i=new Date(e,a-1,r).getDay();return i===0?7:i}function qn(t,e=[]){var S;const a=new Set(e),r=new Map,n=[...t].filter(c=>(c.type==="checkin"||c.type==="diario")&&"mood"in c.data&&c.data.mood).sort((c,T)=>c.createdAt.localeCompare(T.createdAt));for(const c of n)"mood"in c.data&&c.data.mood&&r.set(c.date,c.data.mood);const i=new Map;for(let c=1;c<=7;c++)i.set(c,[]);for(const[c,T]of r.entries()){const m=Pn(c);(S=i.get(m))==null||S.push(T)}const p=[],s=[];for(let c=1;c<=7;c++){const T=i.get(c)??[];if(T.length<Lt.MIN_DAY_RECORDS)continue;const m=T.length,v=T.filter(g=>Bn.has(g)).length,M=T.filter(g=>Rn.has(g)).length,x=v/m,l=M/m,d=jn[c];if(x>=Lt.THRESHOLD_RATIO){const g=`pattern-pos-${c}`;a.has(g)||p.push({id:g,kind:"positiva",dayOfWeek:c,dayName:d,text:`Parece que ${d} se sienten más tranquilos. Es solo lo que fuiste anotando.`})}if(l>=Lt.THRESHOLD_RATIO){const g=`pattern-dif-${c}`;a.has(g)||s.push({id:g,kind:"dificil",dayOfWeek:c,dayName:d,text:`Parece que ${d} el día se siente más cargado. Es solo lo que fuiste anotando.`,actionLabel:"¿Querés ponerte una pausa ese día?",actionRoute:`#/recordatorios?dia=${c}`})}}return p.length>0?p[0]:s.length>0?s[0]:null}function In(t){t.innerHTML="";let e=0,a=Le();const r=document.createElement("section");r.className="semana-screen",r.setAttribute("role","main"),r.setAttribute("aria-label",o.semana.title);const n=document.createElement("style");n.textContent=`
    .semana-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
      gap: var(--space-md);
    }

    .semana-top-bar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .semana-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
      text-align: center;
      flex: 1;
    }

    .week-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) var(--space-sm);
    }

    .week-nav-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-salvia);
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 6px 10px;
      min-height: 36px;
      cursor: pointer;
      box-sizing: border-box;
      white-space: nowrap;
      transition: opacity var(--transition-fast);
    }

    .week-nav-btn:disabled {
      opacity: 0.35;
      cursor: default;
    }

    .week-nav-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-bosque);
      text-align: center;
      margin: 0;
    }

    /* Tira de días */
    .days-strip {
      display: flex;
      gap: 6px;
      justify-content: space-between;
      list-style: none;
      padding: 0;
      margin: 0;
      overflow-x: auto;
    }

    .day-strip-item {
      flex: 1;
      min-width: 44px;
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: 6px 2px;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      text-align: center;
      box-shadow: 1px 1px 0 var(--color-bosque);
    }

    .day-strip-name {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 700;
      color: var(--color-bosque);
      margin: 0;
    }

    .day-strip-canvas {
      width: 28px;
      height: 28px;
      display: block;
      image-rendering: pixelated;
    }

    .content-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-shadow: 2px 2px 0 var(--color-bosque);
    }

    .card-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.6;
    }

    .card-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0 0 4px;
    }

    .nice-quote-item {
      background-color: var(--color-overlay-crema);
      border-left: 3px solid var(--color-salvia);
      padding: var(--space-xs) var(--space-sm);
      border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .nice-quote-day {
      font-family: var(--font-pixel);
      font-size: 0.5rem;
      color: var(--color-bosque);
    }

    .nice-quote-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      font-style: italic;
      margin: 0;
      line-height: 1.4;
    }

    .cared-pills {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    }

    .cared-pill {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      background-color: var(--color-salvia);
      color: var(--color-tinta);
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 3px 8px;
    }

    .pattern-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .pattern-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.45;
      margin: 0;
    }

    .pattern-action-btn {
      align-self: flex-start;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 1px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: 38px;
      cursor: pointer;
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      line-height: 1.35;
      white-space: normal;
      box-sizing: border-box;
    }

    .pattern-dismiss-btn {
      align-self: flex-start;
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      background: none;
      border: none;
      padding: 0;
      cursor: pointer;
      text-decoration: underline;
    }

    .closing-quote-card {
      background-color: transparent;
      text-align: center;
      padding: var(--space-xs) var(--space-md);
      margin-top: auto;
    }

    .closing-quote-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-bosque);
      font-style: italic;
      margin: 0;
      line-height: 1.4;
    }

    .help-link-wrap {
      text-align: center;
      padding: var(--space-xs) 0;
    }

    .help-link {
      font-family: var(--font-pixel);
      font-size: 0.5625rem;
      color: var(--color-bosque);
      text-decoration: none;
      border-bottom: 1px solid var(--color-bosque);
      padding-bottom: 2px;
    }
  `,document.head.appendChild(n);const i=document.createElement("div");i.className="semana-top-bar";const p=document.createElement("button");p.className="back-btn",p.textContent=o.app.back,p.setAttribute("aria-label","Volver al jardín"),p.addEventListener("click",()=>{window.location.hash="#/jardin"});const s=document.createElement("h1");s.className="semana-title",s.textContent=o.semana.title,i.appendChild(p),i.appendChild(s),r.appendChild(i);const S=document.createElement("div");S.style.cssText="display: flex; flex-direction: column; gap: var(--space-md); width: 100%;",r.appendChild(S);const c=()=>{S.innerHTML="";const T=Nt().data??[],m=Ln({entries:T,weekOffset:e,includeWeekend:a.weekShowWeekend}),v=document.createElement("div");v.className="week-nav",v.setAttribute("aria-label","Navegación de semanas");const M=document.createElement("button");M.className="week-nav-btn",M.textContent="← Anterior",M.setAttribute("aria-label","Ver semana anterior"),M.addEventListener("click",()=>{e--,c()});const x=document.createElement("p");x.className="week-nav-label",x.textContent=m.label;const l=document.createElement("button");l.className="week-nav-btn",l.textContent="Siguiente →",l.setAttribute("aria-label","Ver semana siguiente"),l.disabled=!m.canGoNext,l.addEventListener("click",()=>{m.canGoNext&&(e++,c())}),v.appendChild(M),v.appendChild(x),v.appendChild(l),S.appendChild(v);const d=document.createElement("ul");d.className="days-strip",d.setAttribute("role","list"),d.setAttribute("aria-label","Días de la semana");for(const E of m.days){const H=document.createElement("li");H.className="day-strip-item",H.setAttribute("role","listitem"),H.setAttribute("aria-label",E.accessibleLabel);const A=document.createElement("span");A.className="day-strip-name",A.textContent=E.dayName.slice(0,3);const{canvas:L,ctx:z}=Oe(28,28);if(L.className="day-strip-canvas",L.setAttribute("aria-hidden","true"),E.mood){const w=Tt[E.mood],_=le(w);te(z,_,4,5,1)}else{const w=le(Wa);te(z,w,6,6,1)}H.appendChild(A),H.appendChild(L),d.appendChild(H)}if(S.appendChild(d),m.niceMoments.length>0){const E=document.createElement("div");E.className="content-card";const H=document.createElement("h2");H.className="card-title",H.textContent=o.semana.niceTitle,E.appendChild(H);for(const A of m.niceMoments){const L=document.createElement("div");L.className="nice-quote-item";const z=document.createElement("span");z.className="nice-quote-day",z.textContent=A.dayName;const w=document.createElement("p");w.className="nice-quote-text",w.textContent=`“${A.text}”`,L.appendChild(z),L.appendChild(w),E.appendChild(L)}S.appendChild(E)}if(m.caredCategories.length>0){const E=document.createElement("div");E.className="content-card";const H=document.createElement("h2");H.className="card-title",H.textContent=o.semana.caredTitle;const A=document.createElement("p");A.className="card-subtitle",A.textContent=o.semana.caredSubtitle;const L=document.createElement("div");L.className="cared-pills";for(const z of m.caredCategories){const w=document.createElement("span");w.className="cared-pill",w.textContent=z,L.appendChild(w)}E.appendChild(H),E.appendChild(A),E.appendChild(L),S.appendChild(E)}if(a.showPatterns){const E=qn(T,a.dismissedPatternIds);if(E){const H=document.createElement("div");H.className="pattern-card";const A=document.createElement("h2");A.className="card-title",A.textContent=o.semana.patternsTitle;const L=document.createElement("p");if(L.className="pattern-text",L.textContent=E.text,H.appendChild(A),H.appendChild(L),E.actionLabel&&E.actionRoute){const w=document.createElement("a");w.className="pattern-action-btn",w.href=E.actionRoute,w.textContent=E.actionLabel,H.appendChild(w)}const z=document.createElement("button");z.type="button",z.className="pattern-dismiss-btn",z.textContent=o.semana.dismissPatternBtn,z.addEventListener("click",()=>{a={...a,dismissedPatternIds:[...a.dismissedPatternIds,E.id]},K(a),H.remove()}),H.appendChild(z),S.appendChild(H)}}const g=o.semana.closingQuotes,C=Math.abs(e)%g.length,f=document.createElement("div");f.className="closing-quote-card";const b=document.createElement("p");b.className="closing-quote-text",b.textContent=g[C],f.appendChild(b),S.appendChild(f);const y=document.createElement("div");y.className="help-link-wrap";const k=document.createElement("a");k.className="help-link",k.href="#/ayuda",k.textContent=o.semana.helpLink,y.appendChild(k),S.appendChild(y)};return c(),t.appendChild(r),()=>{n.remove()}}function Dn(t){t.innerHTML="";let e=Le();const a=[...e.reminders],n=window.location.hash.match(/dia=(\d)/);if(n&&n[1]){const w=parseInt(n[1],10);if(w>=1&&w<=7){const _=a.find(U=>U.id==="media-jornada");_&&!_.days.includes(w)&&(_.enabled=!0,_.days.push(w),e={...e,reminders:a},K(e))}}const i=document.createElement("section");i.className="recordatorios-screen",i.setAttribute("role","main"),i.setAttribute("aria-label",o.recordatorios.title);const p=document.createElement("style");p.textContent=`
    .recordatorios-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
      gap: var(--space-md);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .rec-header {
      text-align: center;
    }

    .rec-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
    }

    .rec-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: var(--space-xs) 0 0;
      line-height: 1.4;
    }

    .vacation-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .toggle-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
      cursor: pointer;
      min-height: var(--touch-target-min);
    }

    .toggle-title {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-bosque);
      margin: 0;
    }

    .toggle-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0;
      line-height: 1.35;
    }

    .reminders-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-md);
    }

    .reminder-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
      box-shadow: 2px 2px 0 var(--color-bosque);
    }

    .reminder-top {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-sm);
    }

    .reminder-name {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.4;
    }

    .reminder-body {
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .field-row {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .field-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-tinta);
      margin: 0;
    }

    .time-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-md);
      padding: var(--space-xs) var(--space-sm);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      background-color: var(--color-menta);
      color: var(--color-tinta);
      max-width: 130px;
    }

    .days-row {
      display: flex;
      gap: 6px;
      flex-wrap: wrap;
    }

    .day-pill-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 700;
      color: var(--color-tinta);
      background-color: var(--color-salvia);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      min-width: 38px;
      min-height: 38px;
      padding: 2px 6px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: background-color var(--transition-fast), transform var(--transition-fast);
    }

    .day-pill-btn.selected {
      background-color: var(--color-bosque);
      color: var(--color-crema);
      border-color: var(--color-tinta);
    }

    .text-input {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      padding: var(--space-xs) var(--space-sm);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      background-color: var(--color-menta);
      color: var(--color-tinta);
      width: 100%;
      box-sizing: border-box;
    }

    .text-input:focus, .time-input:focus {
      outline: 3px solid var(--color-acento);
    }

    .export-section {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .export-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-sm) var(--space-md);
      min-height: var(--touch-target-min);
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-sm);
      text-align: center;
      line-height: 1.35;
      white-space: normal;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .export-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .export-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .instructions-card {
      background-color: var(--color-overlay-crema);
      border: 1px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-sm);
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .inst-title {
      font-family: var(--font-pixel);
      font-size: 0.5625rem;
      color: var(--color-bosque);
      margin: 0;
    }

    .inst-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.4;
    }

    .toast-label {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      font-weight: 600;
      color: var(--color-bosque);
      text-align: center;
      min-height: 18px;
    }
  `,document.head.appendChild(p);const s=document.createElement("button");s.className="back-btn",s.textContent=o.recordatorios.backToSettings,s.setAttribute("aria-label","Volver a ajustes"),s.addEventListener("click",()=>{window.location.hash="#/ajustes"});const S=document.createElement("header");S.className="rec-header";const c=document.createElement("h1");c.className="rec-title",c.textContent=o.recordatorios.title;const T=document.createElement("p");T.className="rec-subtitle",T.textContent=o.recordatorios.subtitle,S.appendChild(c),S.appendChild(T);const m=document.createElement("p");m.className="toast-label";const v=w=>{m.textContent=w,setTimeout(()=>{m.textContent=""},2500)},M=document.createElement("div");M.className="vacation-card";const x=document.createElement("label");x.className="toggle-row";const l=document.createElement("div"),d=document.createElement("h2");d.className="toggle-title",d.textContent=o.recordatorios.vacationLabel;const g=document.createElement("p");g.className="toggle-desc",g.textContent=o.recordatorios.vacationDesc,l.appendChild(d),l.appendChild(g);const C=document.createElement("input");C.type="checkbox",C.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",C.checked=e.vacationMode,C.addEventListener("change",()=>{e={...e,vacationMode:C.checked},K(e),v(o.recordatorios.saveSuccess)}),x.appendChild(l),x.appendChild(C),M.appendChild(x);const f=document.createElement("div");f.className="reminders-list";const b=["L","M","M","J","V","S","D"];a.forEach(w=>{const _=document.createElement("div");_.className="reminder-card";const U=document.createElement("div");U.className="reminder-top";const j=document.createElement("h2");j.className="reminder-name",j.textContent=w.name;const G=document.createElement("input");G.type="checkbox",G.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",G.checked=w.enabled,G.setAttribute("aria-label",`Activar ${w.name}`),U.appendChild(j),U.appendChild(G),_.appendChild(U);const O=document.createElement("div");O.className="reminder-body",O.style.display=w.enabled?"flex":"none";const ae=document.createElement("div");ae.className="field-row";const u=document.createElement("label");u.className="field-label",u.textContent=o.recordatorios.timeLabel;const q=document.createElement("input");q.type="time",q.className="time-input",q.value=w.time,q.addEventListener("change",()=>{q.value&&(w.time=q.value,pa(w)&&(e={...e,reminders:a},K(e),v(o.recordatorios.saveSuccess)))}),ae.appendChild(u),ae.appendChild(q),O.appendChild(ae);const ne=document.createElement("div");ne.className="field-row";const fe=document.createElement("label");fe.className="field-label",fe.textContent=o.recordatorios.daysLabel;const se=document.createElement("div");se.className="days-row";for(let re=1;re<=7;re++){const F=re,ie=document.createElement("button");ie.type="button",ie.className=`day-pill-btn ${w.days.includes(F)?"selected":""}`,ie.textContent=b[re-1],ie.setAttribute("aria-label",`Día ${b[re-1]}`),ie.addEventListener("click",()=>{w.days.includes(F)?w.days.length>1&&(w.days=w.days.filter(Me=>Me!==F)):w.days=[...w.days,F].sort((Me,ue)=>Me-ue),ie.classList.toggle("selected",w.days.includes(F)),e={...e,reminders:a},K(e),v(o.recordatorios.saveSuccess)}),se.appendChild(ie)}ne.appendChild(fe),ne.appendChild(se),O.appendChild(ne);const be=document.createElement("div");be.className="field-row";const Ne=document.createElement("label");Ne.className="field-label",Ne.textContent=o.recordatorios.textLabel;const Q=document.createElement("input");Q.type="text",Q.maxLength=40,Q.className="text-input",Q.value=w.eventText,Q.addEventListener("change",()=>{const re=Q.value.trim();w.eventText=re.length>0?re.slice(0,40):"Una pausa para mí",e={...e,reminders:a},K(e),v(o.recordatorios.saveSuccess)}),be.appendChild(Ne),be.appendChild(Q),O.appendChild(be),G.addEventListener("change",()=>{w.enabled=G.checked,O.style.display=w.enabled?"flex":"none",e={...e,reminders:a},K(e),v(o.recordatorios.saveSuccess)}),_.appendChild(O),f.appendChild(_)});const y=document.createElement("div");y.className="export-section";const k=document.createElement("button");k.type="button",k.className="export-btn",k.appendChild(ee("bell",{size:16})),k.appendChild(document.createTextNode(o.recordatorios.exportIcsBtn)),k.addEventListener("click",()=>{if(!a.some(O=>O.enabled)){alert("Activá al menos un recordatorio arriba antes de descargar el calendario.");return}const _=Qa(a),U=new Blob([_],{type:"text/calendar;charset=utf-8"}),j=URL.createObjectURL(U),G=document.createElement("a");G.href=j,G.download="rorogarden_recordatorios.ics",document.body.appendChild(G),G.click(),document.body.removeChild(G),URL.revokeObjectURL(j),v("Archivo .ics descargado.")});const E=document.createElement("p");E.className="toggle-desc",E.textContent=o.recordatorios.exportIcsDesc;const H=document.createElement("div");H.className="instructions-card";const A=document.createElement("h3");A.className="inst-title",A.textContent=o.recordatorios.instructionsTitle;const L=document.createElement("p");L.className="inst-text",L.textContent=o.recordatorios.instructionsAndroid;const z=document.createElement("p");return z.className="inst-text",z.textContent=o.recordatorios.instructionsIos,H.appendChild(A),H.appendChild(L),H.appendChild(z),y.appendChild(k),y.appendChild(E),y.appendChild(H),i.appendChild(s),i.appendChild(S),i.appendChild(M),i.appendChild(f),i.appendChild(y),i.appendChild(m),t.appendChild(i),()=>{p.remove()}}const Vn=[{id:"emergencias-911",name:"Emergencias 911",description:"Atención inmediata ante situaciones de riesgo o peligro.",phone:"911",phoneDisplay:"911",scope:"Nacional (Argentina)"},{id:"linea-135",name:"Línea 135 (Centro de Asistencia al Suicida)",description:"Acompañamiento y escucha para momentos de crisis.",phone:"135",phoneDisplay:"135",scope:"Gratuita desde CABA y Gran Buenos Aires",note:"Línea directa para el área metropolitana."},{id:"cas-resto-pais-1",name:"Centro de Asistencia al Suicida (resto del país)",description:"Acompañamiento telefónico nacional.",phone:"+541152751135",phoneDisplay:"(011) 5275-1135",scope:"Todo el país"},{id:"cas-resto-pais-0800",name:"Centro de Asistencia al Suicida (0800 nacional)",description:"Acompañamiento telefónico gratuito para todo el país.",phone:"08003451435",phoneDisplay:"0800 345 1435",scope:"Todo el país"}],_n=[];function On(t){t.innerHTML="";const e=document.createElement("section");e.className="ayuda-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.ayuda.title);const a=document.createElement("style");a.textContent=`
    .ayuda-screen {
      flex: 1;
      width: 100%;
      height: 100%;
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      padding: var(--space-md);
      background: linear-gradient(
        180deg,
        var(--color-celeste-agua) 0%,
        var(--color-menta) 60%,
        var(--color-salvia) 100%
      );
      overflow-y: auto;
      gap: var(--space-md);
    }

    .back-btn {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-sm);
      min-height: var(--touch-target-min);
      min-width: var(--touch-target-min);
      cursor: pointer;
      align-self: flex-start;
      line-height: 1.3;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .back-btn:hover {
      opacity: 0.9;
      transform: translateY(-1px);
    }

    .back-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .ayuda-header {
      text-align: center;
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .ayuda-title {
      font-family: var(--font-pixel);
      font-size: 0.75rem;
      color: var(--color-bosque);
      line-height: 1.8;
      margin: 0;
    }

    .ayuda-subtitle {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-agua-profunda);
      margin: 0;
      line-height: 1.4;
    }

    .warmth-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
    }

    .warmth-text {
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      color: var(--color-tinta);
      line-height: 1.5;
      margin: 0;
    }

    .emergency-title {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: var(--space-xs) 0 0;
      line-height: 1.6;
    }

    .resources-list {
      display: flex;
      flex-direction: column;
      gap: var(--space-sm);
    }

    .resource-card {
      background-color: var(--color-crema);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: var(--space-xs);
      box-shadow: 2px 2px 0 var(--color-bosque);
    }

    .resource-name {
      font-family: var(--font-pixel);
      font-size: 0.625rem;
      color: var(--color-bosque);
      margin: 0;
      line-height: 1.4;
    }

    .resource-desc {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-tinta);
      margin: 0;
      line-height: 1.4;
    }

    .resource-scope {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0;
      font-style: italic;
    }

    .resource-call-btn {
      align-self: flex-start;
      margin-top: var(--space-xs);
      font-family: var(--font-ui);
      font-size: var(--font-size-sm);
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-sm);
      padding: var(--space-xs) var(--space-md);
      min-height: var(--touch-target-min);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: var(--space-xs);
      transition: transform var(--transition-fast), opacity var(--transition-fast);
    }

    .resource-call-btn:hover {
      opacity: 0.92;
      transform: translateY(-1px);
    }

    .resource-call-btn:focus-visible {
      outline: 3px solid var(--color-acento);
      outline-offset: 3px;
    }

    .local-section {
      background-color: var(--color-overlay-crema);
      border: 1px dashed var(--color-bosque);
      border-radius: var(--border-radius-md);
      padding: var(--space-sm) var(--space-md);
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .local-title {
      font-family: var(--font-pixel);
      font-size: 0.5625rem;
      color: var(--color-bosque);
      margin: 0;
    }

    .local-empty {
      font-family: var(--font-ui);
      font-size: var(--font-size-xs);
      color: var(--color-agua-profunda);
      margin: 0;
      line-height: 1.4;
    }
  `,document.head.appendChild(a);const r=document.createElement("button");r.className="back-btn",r.textContent=o.app.back,r.setAttribute("aria-label","Volver a la pantalla anterior"),r.addEventListener("click",()=>{window.history.length>1?window.history.back():window.location.hash="#/ajustes"});const n=document.createElement("header");n.className="ayuda-header";const i=document.createElement("h1");i.className="ayuda-title",i.textContent=o.ayuda.title;const p=document.createElement("p");p.className="ayuda-subtitle",p.textContent=o.ayuda.subtitle,n.appendChild(i),n.appendChild(p);const s=document.createElement("div");s.className="warmth-card";const S=document.createElement("p");S.className="warmth-text",S.textContent=o.ayuda.talkWarmth;const c=document.createElement("p");c.className="warmth-text",c.style.fontWeight="600",c.textContent=o.ayuda.emergencyNote,s.appendChild(S),s.appendChild(c);const T=document.createElement("div");T.className="resources-list",T.setAttribute("role","region"),T.setAttribute("aria-label","Líneas oficiales de ayuda");for(const x of Vn){const l=document.createElement("article");l.className="resource-card";const d=document.createElement("h2");d.className="resource-name",d.textContent=x.name;const g=document.createElement("p");g.className="resource-desc",g.textContent=x.description;const C=document.createElement("p");C.className="resource-scope",C.textContent=`Alcance: ${x.scope}`;const f=document.createElement("a");f.className="resource-call-btn",f.href=`tel:${x.phone}`,f.setAttribute("aria-label",`Llamar a ${x.name} al ${x.phoneDisplay}`);const b=ee("bell",{size:14});if(f.appendChild(b),f.appendChild(document.createTextNode(`Llamar: ${x.phoneDisplay}`)),l.appendChild(d),l.appendChild(g),l.appendChild(C),x.note){const y=document.createElement("p");y.className="resource-scope",y.textContent=x.note,l.appendChild(y)}l.appendChild(f),T.appendChild(l)}const m=document.createElement("div");m.className="local-section";const v=document.createElement("h3");v.className="local-title",v.textContent=o.ayuda.localResourcesTitle;const M=document.createElement("p");return M.className="local-empty",M.textContent=_n.length>0?"Recursos configurados para tu área.":o.ayuda.localResourcesEmpty,m.appendChild(v),m.appendChild(M),e.appendChild(r),e.appendChild(n),e.appendChild(s),e.appendChild(T),e.appendChild(m),t.appendChild(e),()=>{a.remove()}}const wa="roro_bienvenida_done";function $n(){try{return localStorage.getItem(wa)==="true"}catch{return!1}}function Wn(){try{localStorage.setItem(wa,"true")}catch{}}function Un(t){var p;const e=o.bienvenida;let a=0;const r=3;(p=navigator.storage)!=null&&p.persist&&navigator.storage.persist().catch(()=>{});function n(){Wn(),window.location.hash="#/jardin"}function i(){t.innerHTML="";const s=document.createElement("div");s.className="bienvenida-wrap",s.setAttribute("role","main"),s.setAttribute("aria-label",`Bienvenida, paso ${a+1} de ${r}`);const S=document.createElement("div");S.className="bienvenida-frog",S.setAttribute("aria-hidden","true"),S.textContent="🐸",s.appendChild(S);const c=document.createElement("div");c.className="bienvenida-dots",c.setAttribute("aria-label",`Paso ${a+1} de ${r}`);for(let l=0;l<r;l++){const d=document.createElement("span");d.className=`bienvenida-dot${l===a?" active":""}`,c.appendChild(d)}s.appendChild(c);const T=document.createElement("div");if(T.className="bienvenida-content",a===0){const l=document.createElement("h1");l.className="bienvenida-title",l.textContent=e.step1Title,T.appendChild(l);const d=document.createElement("p");d.className="bienvenida-text",d.textContent=e.step1Text,T.appendChild(d)}else if(a===1){const l=document.createElement("h1");l.className="bienvenida-title",l.textContent=e.step2Title,T.appendChild(l);const d=document.createElement("p");d.className="bienvenida-text",d.textContent=e.step2Text,T.appendChild(d);const g=document.createElement("p");g.className="bienvenida-note",g.textContent=e.step2Note,T.appendChild(g)}else{const l=document.createElement("h1");l.className="bienvenida-title",l.textContent=e.step3Title,T.appendChild(l);const d=document.createElement("p");d.className="bienvenida-text",d.textContent=e.step3Text,T.appendChild(d);const g=document.createElement("div");g.className="bienvenida-name-group";const C=document.createElement("label");C.className="bienvenida-name-label",C.htmlFor="bienvenida-frog-name",C.textContent=e.step3NameLabel,g.appendChild(C);const f=document.createElement("input");f.type="text",f.id="bienvenida-frog-name",f.className="bienvenida-name-input",f.placeholder=e.step3NamePlaceholder,f.maxLength=20,f.setAttribute("autocomplete","off"),g.appendChild(f),T.appendChild(g);const b=document.createElement("p");b.className="bienvenida-disclaimer",b.textContent=e.step3Disclaimer,T.appendChild(b),s.dataset.isLastStep="true",s.dataset.inputId="bienvenida-frog-name"}s.appendChild(T);const m=document.createElement("div");m.className="bienvenida-btn-row";const v=a===r-1,M=document.createElement("button");if(M.className="btn-ghost bienvenida-skip",M.textContent=v?e.finishBtn:e.skipBtn,M.type="button",M.addEventListener("click",async()=>{if(v){const l=t.querySelector("#bienvenida-frog-name"),d=(l==null?void 0:l.value.trim())||"";if(d){const g=await Le();g.frogName=d.slice(0,20),g.frogNameAnswered=!0,await K(g)}}n()}),m.appendChild(M),v){const l=document.createElement("button");l.className="btn-primary bienvenida-next",l.textContent=e.enterBtn,l.type="button",l.addEventListener("click",async()=>{const d=t.querySelector("#bienvenida-frog-name"),g=(d==null?void 0:d.value.trim())||"";if(g){const C=await Le();C.frogName=g.slice(0,20),C.frogNameAnswered=!0,await K(C)}n()}),m.appendChild(l)}else{const l=document.createElement("button");l.className="btn-primary bienvenida-next",l.textContent=e.nextBtn,l.type="button",l.addEventListener("click",()=>{a++,i();const d=t.querySelector(".bienvenida-title");d==null||d.focus()}),m.appendChild(l)}if(s.appendChild(m),t.appendChild(s),!document.getElementById("bienvenida-styles")){const l=document.createElement("style");l.id="bienvenida-styles",l.textContent=`
        .bienvenida-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100%;
          padding: var(--space-xl) var(--space-lg);
          gap: var(--space-lg);
          text-align: center;
        }
        .bienvenida-frog {
          font-size: 64px;
          line-height: 1;
          animation: frog-bounce 2s ease-in-out infinite;
        }
        @keyframes frog-bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @media (prefers-reduced-motion: reduce) {
          .bienvenida-frog { animation: none; }
        }
        .bienvenida-dots {
          display: flex;
          gap: var(--space-sm);
          align-items: center;
        }
        .bienvenida-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--color-salvia);
          transition: background 0.2s, transform 0.2s;
        }
        .bienvenida-dot.active {
          background: var(--color-musgo);
          transform: scale(1.3);
        }
        @media (prefers-reduced-motion: reduce) {
          .bienvenida-dot { transition: none; }
        }
        .bienvenida-content {
          display: flex;
          flex-direction: column;
          gap: var(--space-md);
          max-width: 360px;
          width: 100%;
        }
        .bienvenida-title {
          font-family: var(--font-pixel);
          font-size: var(--font-size-md);
          color: var(--color-bosque);
          line-height: 1.6;
          margin: 0;
        }
        .bienvenida-title:focus {
          outline: 2px solid var(--color-musgo);
          outline-offset: 4px;
          border-radius: 4px;
        }
        .bienvenida-text {
          font-family: var(--font-ui);
          font-size: var(--font-size-base);
          color: var(--color-tinta);
          line-height: 1.6;
          margin: 0;
        }
        .bienvenida-note {
          font-family: var(--font-ui);
          font-size: var(--font-size-sm);
          color: var(--color-musgo);
          line-height: 1.5;
          margin: 0;
          padding: var(--space-sm) var(--space-md);
          background: var(--color-menta);
          border-radius: var(--border-radius-sm);
          border-left: 3px solid var(--color-musgo);
        }
        .bienvenida-disclaimer {
          font-family: var(--font-ui);
          font-size: var(--font-size-xs);
          color: var(--color-musgo);
          line-height: 1.5;
          margin: 0;
          padding: var(--space-sm);
          background: var(--color-crema);
          border-radius: var(--border-radius-sm);
        }
        .bienvenida-name-group {
          display: flex;
          flex-direction: column;
          gap: var(--space-xs);
          text-align: left;
        }
        .bienvenida-name-label {
          font-family: var(--font-ui);
          font-size: var(--font-size-sm);
          color: var(--color-tinta);
          font-weight: 600;
        }
        .bienvenida-name-input {
          font-family: var(--font-ui);
          font-size: var(--font-size-base);
          color: var(--color-tinta);
          background: var(--color-crema);
          border: 2px solid var(--color-salvia);
          border-radius: var(--border-radius-sm);
          padding: var(--space-sm) var(--space-md);
          min-height: 48px;
          width: 100%;
          box-sizing: border-box;
          outline: none;
        }
        .bienvenida-name-input:focus {
          border-color: var(--color-musgo);
          box-shadow: 0 0 0 2px var(--color-celeste-agua);
        }
        .bienvenida-btn-row {
          display: flex;
          flex-direction: column;
          gap: var(--space-sm);
          width: 100%;
          max-width: 360px;
        }
        .bienvenida-next {
          width: 100%;
          min-height: 48px;
        }
        .bienvenida-skip {
          width: 100%;
          min-height: 48px;
        }
      `,document.head.appendChild(l)}document.title=`RoRoGarden — Bienvenida (${a+1}/${r})`;const x=t.querySelector(".bienvenida-title");x&&(x.tabIndex=-1,setTimeout(()=>x.focus(),50))}return i(),()=>{}}const Fn="1.0.0";function Yn(t){const e=o.acerca;t.innerHTML="",document.title="RoRoGarden — Acerca de";const a=document.createElement("div");a.className="acerca-wrap";const r=document.createElement("div");r.className="acerca-header";const n=document.createElement("button");n.className="back-btn",n.type="button",n.textContent=e.back,n.setAttribute("aria-label","Volver"),n.addEventListener("click",()=>history.back()),r.appendChild(n);const i=document.createElement("h1");i.className="section-title",i.textContent=e.title,i.tabIndex=-1,r.appendChild(i),a.appendChild(r);const p=document.createElement("div");p.className="acerca-card";const s=document.createElement("span");s.className="acerca-label",s.textContent=e.versionLabel+": ";const S=document.createElement("span");S.className="acerca-value",S.textContent=Fn,p.appendChild(s),p.appendChild(S),a.appendChild(p);const c=oa(e.privacyTitle),T=document.createElement("p");T.className="acerca-text",T.textContent=e.privacyText,c.appendChild(T);const m=document.createElement("p");m.className="acerca-note",m.textContent=e.hostingNote,c.appendChild(m);const v=document.createElement("p");v.className="acerca-disclaimer",v.textContent=e.notTherapy,c.appendChild(v),a.appendChild(c);const M=oa(e.creditsTitle),x=document.createElement("p");x.className="acerca-text",x.textContent=e.creditsText,M.appendChild(x);const l=document.createElement("p");l.className="acerca-text",l.textContent=e.fontCredit,M.appendChild(l);const d=document.createElement("p");if(d.className="acerca-note",d.textContent=e.licenseNote,M.appendChild(d),a.appendChild(M),t.appendChild(a),!document.getElementById("acerca-styles")){const g=document.createElement("style");g.id="acerca-styles",g.textContent=`
      .acerca-wrap {
        display: flex;
        flex-direction: column;
        gap: var(--space-lg);
        padding: var(--space-lg) var(--space-md);
        padding-bottom: max(var(--space-xl), env(safe-area-inset-bottom, 0px));
      }
      .acerca-header {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
      }
      .acerca-card {
        background: var(--color-menta);
        border-radius: var(--border-radius-sm);
        padding: var(--space-md);
        font-family: var(--font-ui);
        font-size: var(--font-size-sm);
      }
      .acerca-label {
        color: var(--color-musgo);
        font-weight: 600;
      }
      .acerca-value {
        color: var(--color-tinta);
        font-family: var(--font-pixel);
        font-size: var(--font-size-xs);
      }
      .acerca-section {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
      }
      .acerca-section-title {
        font-family: var(--font-pixel);
        font-size: var(--font-size-sm);
        color: var(--color-bosque);
        margin: 0;
      }
      .acerca-text {
        font-family: var(--font-ui);
        font-size: var(--font-size-sm);
        color: var(--color-tinta);
        line-height: 1.6;
        margin: 0;
      }
      .acerca-note {
        font-family: var(--font-ui);
        font-size: var(--font-size-xs);
        color: var(--color-musgo);
        line-height: 1.5;
        margin: 0;
        padding: var(--space-sm);
        background: var(--color-crema);
        border-radius: var(--border-radius-sm);
      }
      .acerca-disclaimer {
        font-family: var(--font-ui);
        font-size: var(--font-size-xs);
        color: var(--color-musgo);
        line-height: 1.5;
        margin: 0;
        padding: var(--space-sm);
        background: var(--color-celeste-agua);
        border-radius: var(--border-radius-sm);
        border-left: 3px solid var(--color-musgo);
      }
      .acerca-link {
        font-family: var(--font-ui);
        font-size: var(--font-size-sm);
        color: var(--color-bosque);
        text-decoration: underline;
      }
    `,document.head.appendChild(g)}return setTimeout(()=>i.focus(),50),()=>{}}function oa(t){const e=document.createElement("section");e.className="acerca-section";const a=document.createElement("h2");return a.className="acerca-section-title",a.textContent=t,e.appendChild(a),e}function Jn(t){const e=o.instalar;t.innerHTML="",document.title="RoRoGarden — Instalá la app";const a=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,r=document.createElement("div");r.className="instalar-wrap";const n=document.createElement("div");n.className="instalar-header";const i=document.createElement("button");i.className="back-btn",i.type="button",i.textContent=e.back,i.setAttribute("aria-label","Volver"),i.addEventListener("click",()=>history.back()),n.appendChild(i);const p=document.createElement("h1");if(p.className="section-title",p.textContent=e.title,p.tabIndex=-1,n.appendChild(p),r.appendChild(n),a){const s=document.createElement("div");s.className="instalar-already",s.textContent=e.alreadyInstalled,s.setAttribute("role","status"),r.appendChild(s)}else{const s=document.createElement("div");s.className="instalar-why-card";const S=document.createElement("p");S.className="instalar-text",S.textContent=e.whyText,s.appendChild(S),r.appendChild(s);const c=window.__deferredInstallPrompt;if(c){const v=document.createElement("button");v.className="btn-primary instalar-native-btn",v.textContent=e.installBtnLabel,v.type="button",v.addEventListener("click",async()=>{c.prompt();const{outcome:M}=await c.userChoice;if(M==="accepted"){window.__deferredInstallPrompt=null,r.innerHTML="";const x=document.createElement("p");x.className="instalar-already",x.textContent=e.alreadyInstalled,x.setAttribute("role","status"),r.appendChild(x)}}),r.appendChild(v)}const T=na(e.androidTitle,e.androidSteps);r.appendChild(T);const m=na(e.iosTitle,e.iosSteps);r.appendChild(m)}if(t.appendChild(r),!document.getElementById("instalar-styles")){const s=document.createElement("style");s.id="instalar-styles",s.textContent=`
      .instalar-wrap {
        display: flex;
        flex-direction: column;
        gap: var(--space-lg);
        padding: var(--space-lg) var(--space-md);
        padding-bottom: max(var(--space-xl), env(safe-area-inset-bottom, 0px));
      }
      .instalar-header {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
      }
      .instalar-already {
        background: var(--color-menta);
        border-radius: var(--border-radius-sm);
        padding: var(--space-md);
        font-family: var(--font-ui);
        font-size: var(--font-size-base);
        color: var(--color-bosque);
        font-weight: 600;
        text-align: center;
      }
      .instalar-why-card {
        background: var(--color-celeste-agua);
        border-radius: var(--border-radius-sm);
        padding: var(--space-md);
      }
      .instalar-text {
        font-family: var(--font-ui);
        font-size: var(--font-size-sm);
        color: var(--color-tinta);
        line-height: 1.6;
        margin: 0;
      }
      .instalar-native-btn {
        width: 100%;
        min-height: 48px;
      }
      .instalar-section {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
      }
      .instalar-section-title {
        font-family: var(--font-pixel);
        font-size: var(--font-size-sm);
        color: var(--color-bosque);
        margin: 0;
      }
      .instalar-steps {
        list-style: none;
        padding: 0;
        margin: 0;
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
        counter-reset: steps;
      }
      .instalar-step {
        display: flex;
        gap: var(--space-sm);
        align-items: flex-start;
        font-family: var(--font-ui);
        font-size: var(--font-size-sm);
        color: var(--color-tinta);
        line-height: 1.5;
      }
      .instalar-step::before {
        counter-increment: steps;
        content: counter(steps);
        display: flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        height: 24px;
        border-radius: 50%;
        background: var(--color-musgo);
        color: var(--color-crema);
        font-size: var(--font-size-xs);
        font-weight: 700;
        flex-shrink: 0;
        margin-top: 2px;
      }
    `,document.head.appendChild(s)}return setTimeout(()=>p.focus(),50),()=>{}}function na(t,e){const a=document.createElement("section");a.className="instalar-section";const r=document.createElement("h2");r.className="instalar-section-title",r.textContent=t,a.appendChild(r);const n=document.createElement("ol");return n.className="instalar-steps",e.forEach(i=>{const p=document.createElement("li");p.className="instalar-step",p.textContent=i,n.appendChild(p)}),a.appendChild(n),a}function Xn(t){const e=o.error;t.innerHTML="",document.title="RoRoGarden — Algo no salió bien";const a=document.createElement("div");a.className="error-wrap",a.setAttribute("role","main");const r=document.createElement("div");r.className="error-frog",r.setAttribute("aria-hidden","true"),r.textContent="🐸",a.appendChild(r);const n=document.createElement("h1");n.className="error-title",n.textContent=e.title,a.appendChild(n);const i=document.createElement("p");i.className="error-text",i.textContent=e.text,a.appendChild(i);const p=document.createElement("div");p.className="error-btn-row";const s=document.createElement("button");s.className="btn-primary",s.type="button",s.textContent=e.gardenBtn,s.addEventListener("click",()=>{window.location.hash="#/jardin"}),p.appendChild(s);const S=document.createElement("button");if(S.className="btn-ghost",S.type="button",S.textContent=e.reloadBtn,S.addEventListener("click",()=>{window.location.reload()}),p.appendChild(S),a.appendChild(p),t.appendChild(a),!document.getElementById("error-styles")){const c=document.createElement("style");c.id="error-styles",c.textContent=`
      .error-wrap {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        min-height: 100%;
        padding: var(--space-xl) var(--space-lg);
        gap: var(--space-lg);
        text-align: center;
      }
      .error-frog {
        font-size: 56px;
        line-height: 1;
      }
      .error-title {
        font-family: var(--font-pixel);
        font-size: var(--font-size-md);
        color: var(--color-bosque);
        line-height: 1.6;
        margin: 0;
      }
      .error-text {
        font-family: var(--font-ui);
        font-size: var(--font-size-base);
        color: var(--color-tinta);
        line-height: 1.6;
        margin: 0;
        max-width: 320px;
      }
      .error-btn-row {
        display: flex;
        flex-direction: column;
        gap: var(--space-sm);
        width: 100%;
        max-width: 300px;
      }
      .error-btn-row .btn-primary,
      .error-btn-row .btn-ghost {
        min-height: 48px;
        width: 100%;
      }
    `,document.head.appendChild(c)}n.tabIndex=-1,setTimeout(()=>n.focus(),50)}const ce=document.getElementById("app");ce.className="container";let Se=null;window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),window.__deferredInstallPrompt=t});window.addEventListener("error",t=>{console.error("[RoRoGarden] Error no capturado:",t.error),Ft()});window.addEventListener("unhandledrejection",t=>{console.error("[RoRoGarden] Promesa rechazada sin manejar:",t.reason),Ft()});function Ft(){if(Se){try{Se()}catch{}Se=null}ce.classList.remove("container-wide"),ce.innerHTML="",Xn(ce)}function Qn(){return(window.location.hash||"#/").split("?")[0]}function Kn(){requestAnimationFrame(()=>{const t=ce.querySelector('h1, [role="main"] h1, .section-title');t&&((!t.tabIndex||t.tabIndex<0)&&(t.tabIndex=-1),t.focus({preventScroll:!1}))})}function Yt(){const t=Qn();if(Se){try{Se()}catch{}Se=null}if(ce.innerHTML="",ce.classList.remove("container-wide"),(t==="#/"||t==="")&&!$n()){window.location.replace("#/bienvenida");return}try{if(t.startsWith("#/desafio")){const a=t.split("/")[2]||"";Se=Mn(ce,a)}else switch(t){case"#/bienvenida":Se=Un(ce);break;case"#/jardin":Se=pn(ce);break;case"#/micoleccion":Se=Nn(ce);break;case"#/semana":Se=In(ce);break;case"#/recordatorios":Se=Dn(ce);break;case"#/ayuda":Se=On(ce);break;case"#/pausa":Se=yn(ce);break;case"#/respirar":Se=wn(ce);break;case"#/checkin":Se=mn(ce);break;case"#/diario":Se=Sn(ce);break;case"#/historial":Se=un(ce);break;case"#/ajustes":Se=bn(ce);break;case"#/acerca":Se=Yn(ce);break;case"#/instalar":Se=Jn(ce);break;case"#/":Se=Ua(ce);break;default:window.location.replace("#/jardin");return}}catch(e){console.error("[RoRoGarden] Error renderizando ruta:",t,e),Ft();return}Kn()}"serviceWorker"in navigator&&(navigator.serviceWorker.addEventListener("controllerchange",()=>{document.dispatchEvent(new CustomEvent("swUpdated"))}),document.addEventListener("visibilitychange",()=>{document.hidden||navigator.serviceWorker.ready.then(t=>{t.update().catch(()=>{})}).catch(()=>{})}),window.__swCheckUpdate=async()=>{try{const t=await navigator.serviceWorker.ready;return await t.update(),new Promise(e=>{setTimeout(()=>{const a=!!t.waiting;e(a?"available":"up-to-date")},2e3)})}catch{return"error"}},window.__swApplyUpdate=()=>{navigator.serviceWorker.ready.then(t=>{t.waiting?(t.waiting.postMessage({type:"SKIP_WAITING"}),navigator.serviceWorker.addEventListener("controllerchange",()=>{window.location.reload()},{once:!0})):window.location.reload()}).catch(()=>window.location.reload())});window.addEventListener("hashchange",Yt);window.addEventListener("popstate",Yt);Yt();window.addEventListener("storage",()=>{});document.addEventListener("storageQuotaExceeded",()=>{const t=o.storageFullWarning,e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText=`
    position: fixed; bottom: 0; left: 0; right: 0;
    background: var(--color-acento);
    color: var(--color-tinta);
    font-family: var(--font-ui);
    font-size: 14px;
    padding: 12px 16px;
    text-align: center;
    z-index: 999;
  `,e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.remove(),8e3)});
