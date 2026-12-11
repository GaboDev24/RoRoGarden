var Na=Object.defineProperty;var ka=(t,e,a)=>e in t?Na(t,e,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[e]=a;var bt=(t,e,a)=>ka(t,typeof e!="symbol"?e+"":e,a);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))r(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&r(d)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const U={tinta:"#2B3A42",aguaProfunda:"#3E5C7A",azulNiebla:"#A9C8E8",celesteAgua:"#BFE6EE",turquesa:"#8ED1CF",menta:"#D9F2E6",salvia:"#A8D5BA",sapo:"#8CC9A1",musgo:"#6FA98A",bosque:"#3F6F5E",crema:"#F6EFC9",acento:"#E8A987",rojoHongo:"#D85A5A",sol:"#F2C94C",transparent:"transparent"},Aa={".":"transparent",T:"tinta","#":"tinta",P:"aguaProfunda",N:"azulNiebla",A:"celesteAgua",U:"turquesa",M:"menta",V:"salvia",S:"sapo",G:"musgo",B:"bosque",C:"crema",H:"acento",R:"rojoHongo",Y:"sol"},o={app:{name:"RoRoGarden",tagline:"Tu rincón para aflojar un ratito",back:"← Volver",skip:"Saltar",save:"Guardar",next:"Siguiente",cancel:"Cancelar",delete:"Borrar",edit:"Editar",close:"Cerrar"},home:{title:"RoRoGarden",subtitle:"Tu rincón para aflojar un ratito",enterBtn:"Entrar al jardín",loading:"Ya viene...",peaceNote:"Solo vos, sin presiones",desktopHint:"Presioná Enter o Espacio para interactuar"},jardin:{title:"Tu Jardín",subtitle:"Tomate este ratito para vos.",pausaBtn:"Una pausa",checkinBtn:"¿Cómo llegás hoy?",diarioBtn:"Cerrar el día",historialBtn:"Mis días",semanaBtn:"Semana",ajustesBtn:"Ajustes",decorarBtn:"Acomodar",vestirBtn:"Vestir",coleccionBtn:"Colección",wardrobeHint:"Elegí qué le querés poner a tu sapo:",wardrobeEmptySlot:"Sin prenda",wardrobeDoneBtn:"Listo",frogNamePrompt:"¿Le querés poner un nombre a tu sapo?",frogNamePlaceholder:"Hasta 20 letras...",frogNameSkip:"Dejarlo sin nombre",frogNameSave:"Guardarlo",frogTap:["¡Hola!","Un salto chiquito.","¿Buen día?","¡Croac!"],whatsNewDismiss:"¡Qué bueno!",giftTitle:"Alguien pasó a visitarte.",giftMessage:"Un nuevo compañero para tu jardín.",giftDismiss:"¡Qué lindo!",welcomeBack:"El jardín te estaba esperando.",gridDoneBtn:"Listo",gridHint:"Tocá un casillero para colocar o mover."},coleccion:{title:"Mi colección",emptyHint:"Acá van a aparecer los visitantes y objetos que conseguís.",back:"← Volver",categoryVisitantes:"Visitantes",categoryHongos:"Hongos",categoryPlantas:"Plantas",categoryAgua:"Agua",categoryCielo:"Cielo",categoryCositas:"Cositas",placeBtn:"Acomodar en el jardín",placedBadge:"En el jardín",removeBtn:"Guardar en la colección",doneBtn:"Listo"},moods:{contenta:{id:"contenta",label:"Contenta",description:"Con energía linda y el corazón liviano"},tranquila:{id:"tranquila",label:"Tranquila",description:"En paz, con calma en el cuerpo"},cansada:{id:"cansada",label:"Cansada",description:"El cuerpo pide aflojar y descansar"},tensa:{id:"tensa",label:"Tensa",description:"Con la cabeza a mil o el cuello cargado"},triste:{id:"triste",label:"Triste",description:"Con ganas de un abrazo y silencio"}},checkin:{title:"¿Cómo llegás hoy?",subtitle:"Elegí el sapito que mejor te acompañe ahora.",promptText:"¿Querés dejar algo escrito? (opcional)",placeholder:"Escribí lo que sientas, o dejalo vacío...",savedWarmth:"Gracias por registrar cómo estás. Tu jardín te acompaña.",skippedWarmth:"No pasa nada, está perfecto pasar de largo."},diario:{title:"Cerrar el día",stepMoodTitle:"¿Cómo terminás este día?",stepMoodSubtitle:"No hace falta que hoy tengas ganas de mucho.",step1Title:"Algo lindo de hoy",step1Subtitle:"Un detalle chiquito, una risa, un rayito de sol.",step1Placeholder:"Lo que se te venga a la mente...",step2Title:"Algo que me pesó",step2Subtitle:"Eso que te dejó cansada o te dio vueltas.",step2Placeholder:"Dejalo acá un momento...",step3Title:"Algo que suelto",step3Subtitle:"Lo que ya pasó y hoy no te tenés que llevar a la cama.",step3Placeholder:"Lo suelto para descansar...",finishBtn:"Cerrar la noche",ritualTitle:"El día ya terminó",ritualMessage:"Dejalo acá, el jardín lo guarda.",ritualGoodnight:"Que descanses lindo."},historial:{title:"Mis días",subtitle:"Tus registros guardados, a tu ritmo.",empty:"Todavía no hay nada acá. Cuando quieras, este espacio te espera.",checkinBadge:"Check-in",diarioBadge:"Diario",confirmDelete:"¿Querés borrar este registro? Esta acción no se puede deshacer.",editNoteTitle:"Editar anotación",editedSuccess:"Registro actualizado.",deletedSuccess:"Registro borrado."},pausa:{title:"Una pausa",subtitle:"Elegí algo chiquito para este momento.",otherIdeasBtn:"Otras ideas",respirarCardTitle:"Respirar un rato",respirarCardDesc:"Guía visual con ritmo calmo para vos o con la sala.",respirarBtn:"Ir a respirar",nowNotBtn:"Ahora no",startBtn:"Empezar",filterAll:"Todas"},desafio:{stepLabel:"Paso",stepOf:"de",nextBtn:"Siguiente paso",finishBtn:"Terminar",pauseBtn:"Pausar",resumeBtn:"Reanudar",quitBtn:"Terminar antes",quitWarmth:"Está perfecto. Hasta acá estuvo bien.",doneTitle:"Pausa completada",doneMessage:"Hiciste un ratito para vos. Tu cuerpo y tu voz lo agradecen.",backToGarden:"Volver al jardín"},respirar:{title:"Respirar",subtitle:"Seguí el ritmo del sapito para aflojar.",patternLabel:"Elegí el ritmo:",durationLabel:"Duración:",minute1:"1 minuto",minute2:"2 minutos",minute3:"3 minutos",salaModeTitle:"Con mi sala",salaModeDesc:"Visualización más simple para mostrar con el celu a los chicos.",warning:"Si sentís mareo o incomodidad, volvé a respirar normal.",startBtn:"Empezar a respirar",pauseBtn:"Pausar",resumeBtn:"Reanudar",quitBtn:"Terminar antes",quitWarmth:"Muy bien. Respirar a tu ritmo siempre es lo mejor.",doneTitle:"Hermoso momento",doneMessage:"Volvé a tu ritmo cuando quieras. El jardín te acompaña.",doneMessageSala:"¡Qué lindo respiramos juntos! Ya estamos listos.",backToGarden:"Volver al jardín"},semana:{title:"Mi semana",subtitle:"Un vistazo calmo a lo que fuiste anotando.",prevWeekBtn:"← Semana anterior",nextWeekBtn:"Semana siguiente →",emptyWeekHint:"Esta semana no tuvo registros anotados. Tu jardín te espera siempre.",niceTitle:"Lo lindo de la semana",caredTitle:"Lo que cuidaste",caredSubtitle:"Pausas que te regalaste esta semana:",patternsTitle:"Cosas que noté",dismissPatternBtn:"No mostrar más esta observación",helpLink:"Ayuda y contactos de escucha",closingQuotes:["Cada día tiene su propio ritmo. Gracias por acompañarte.","Un ratito a la vez es más que suficiente.","El jardín te espera siempre con la misma calma.","Hacer una pausa también es parte de avanzar.","A tu tiempo, a tu manera.","Lo que pudiste hoy estuvo bien.","Respirar y soltar un ratito cambia el día.","Tu bienestar vale la pena."]},recordatorios:{title:"Recordatorios suaves",subtitle:"Elegí momentos del día para aflojar. Vos tenés el control total.",backToSettings:"← Volver",vacationLabel:"Descansar de los avisos",vacationDesc:"Silencia los avisos en vacaciones o recesos sin borrar tu configuración.",exportIcsBtn:"Descargar para mi calendario (.ics)",exportIcsDesc:"Agrega estos momentos al calendario de tu celular para que te avise con la app cerrada.",instructionsTitle:"Cómo agregarlo al calendario",instructionsAndroid:'En Android: abrí el archivo .ics descargado con Google Calendar u otra app de calendario y tocá "Agregar todo".',instructionsIos:'En iPhone: tocá el archivo .ics descargado y elegí "Agregar todos los eventos" a tu Calendario de Apple.',timeLabel:"Hora:",daysLabel:"Días:",textLabel:"Mensaje en tu calendario (máx. 40 letras):",saveSuccess:"Configuración guardada."},ayuda:{title:"Ayuda y contactos",subtitle:"RoRoGarden es solo un rincón de bienestar y no reemplaza a un profesional de la salud.",talkWarmth:"Si estás pasando un momento difícil, hablar con alguien de confianza o con un profesional puede ayudar mucho.",emergencyNote:"Si estás en peligro o necesitás ayuda urgente, podés comunicarte ahora con estas líneas gratuitas y oficiales:",callBtn:"Llamar",localResourcesTitle:"Recursos de mi zona",localResourcesEmpty:"Por ahora no hay recursos locales agregados. Podés consultar en tu centro de salud más cercano."},apoyo:{cardTitle:"Un momento para vos",cardMessage:"Estuvieron pesados estos días. No tenés que poder sola. Si querés, hay gente que puede acompañarte.",cardHelpBtn:"Ver opciones",cardDismissBtn:"Ahora no",cardNeverBtn:"No mostrar más este aviso"},ajustes:{title:"Ajustes y Respaldo",privacyNote:"Tus datos viven solo en este celular. Nadie más los ve.",audioTitle:"Sonido y vibración",soundLabel:"Campana suave al cambiar de fase",vibrationLabel:"Vibración suave (si el celular la soporta)",gardenTitle:"Jardín",gardenAnimationsLabel:"Animaciones del jardín",hemisphereLabel:"Hemisferio",hemisphereSur:"Sur (Argentina)",hemisphereNorte:"Norte",weekTitle:"Mi semana y recordatorios",showWeekLabel:'Mostrar "Mi semana" en el jardín',weekDaysLabel:"Días a mostrar en Mi semana:",weekDaysWork:"Lunes a viernes",weekDaysAll:"Toda la semana",showPatternsLabel:'Mostrar "Cosas que noté" (observaciones suaves)',remindersBtn:"Configurar recordatorios y calendario",vacationLabel:"Descansar de los avisos (receso/vacaciones)",supportSuggestionsLabel:"Sugerencias de apoyo cuando los días vengan pesados",helpBtn:"Ayuda y contactos de escucha",exportTitle:"Exportar mis datos",exportDesc:"Descarga un archivo con todos tus registros para guardarlos de respaldo.",exportBtn:"Descargar respaldo (JSON)",importTitle:"Importar respaldo",importDesc:"Si cambiaste de celular o querés recuperar un archivo anterior.",importBtn:"Seleccionar archivo JSON",importConfirm:"Se importarán los registros encontrados. ¿Deseás continuar?",importSuccess:"Se importaron los registros correctamente.",importError:"El archivo seleccionado no tiene un formato válido de RoRoGarden.",resetGardenTitle:"Reiniciar solo el jardín",resetGardenDesc:"Elimina las decoraciones, la colección y el nombre del sapo. No borra los registros de bienestar.",resetGardenBtn:"Reiniciar jardín",resetGardenConfirm1:"¿Seguro que querés reiniciar el jardín? Se pierden los objetos y las decoraciones.",resetGardenConfirm2:"Última confirmación. ¿Continuar?",resetGardenSuccess:"El jardín se reinició.",clearTitle:"Borrar todo",clearDesc:"Elimina permanentemente todos los registros guardados en este dispositivo.",clearBtn:"Borrar todos mis datos",clearFirstConfirm:"¿Seguro que querés borrar todos tus registros? No se podrán recuperar.",clearSecondConfirm:"Última confirmación: se borrará todo definitivamente. ¿Continuar?",clearSuccess:"Se han eliminado todos los datos locales.",storageWarning:"Atención: el almacenamiento local no está disponible o está bloqueado en este navegador. Tus datos no podrán guardarse entre sesiones.",welcomeBtn:"Ver la bienvenida",installBtn:"Instalar la app",aboutBtn:"Acerca de y privacidad"},bienvenida:{step1Title:"Hola, bienvenida 🐸",step1Text:"RoRoGarden es tu rincón personal para aflojar un ratito entre clase y clase. Un jardín tranquilo solo para vos, sin presiones ni obligaciones.",step2Title:"Tus datos son tuyos",step2Text:"Tus datos viven solo en este celular. La app no los envía a ningún lado ni los comparte con nadie.",step2Note:"El servicio que aloja la página puede registrar que alguien la visitó, como cualquier sitio web, pero sin ver lo que escribís adentro.",step3Title:"Todo es opcional",step3Text:"Podés usar lo que quieras y saltear lo que no. Esta app no es terapia ni reemplaza a un profesional de la salud: si necesitás ayuda, siempre podés buscar a alguien de confianza.",step3NameLabel:"¿Le querés poner un nombre a tu sapo? (opcional)",step3NamePlaceholder:"Hasta 20 letras...",step3Disclaimer:"RoRoGarden no es terapia ni consejo médico. Ante cualquier dificultad, hablar con un profesional es la mejor opción.",skipBtn:"Saltar",nextBtn:"Siguiente →",enterBtn:"Entrar al jardín",finishBtn:"Ir al jardín"},instalar:{title:"Instalá la app",subtitle:"¿Por qué conviene instalarla?",whyText:"Cuando instalás RoRoGarden, funciona como una app del celular: se abre a pantalla completa, carga más rápido y tus datos quedan mejor guardados incluso sin conexión.",androidTitle:"En Android (Chrome)",androidSteps:["Abrí esta página en Chrome.","Tocá los tres puntos arriba a la derecha.",'Elegí "Agregar a pantalla de inicio".','Confirmá con "Agregar".'],iosTitle:"En iPhone (Safari)",iosSteps:["Abrí esta página en Safari.","Tocá el ícono de Compartir (el cuadrado con la flecha).",'Elegí "Agregar a pantalla de inicio".','Confirmá con "Agregar".'],installBtnLabel:"Instalar",alreadyInstalled:"✓ Ya está instalada. Podés cerrar esta pantalla.",back:"← Volver"},acerca:{title:"Acerca de y privacidad",versionLabel:"Versión",privacyTitle:"Qué se guarda y dónde",privacyText:"RoRoGarden guarda tus check-ins, diario, decoraciones y preferencias solo en este dispositivo, en el almacenamiento del navegador (localStorage). La app no tiene servidor propio ni envía tus registros a ningún lado.",hostingNote:"El servicio que aloja la página (como GitHub Pages o Cloudflare) puede registrar las visitas al sitio como cualquier sitio web, pero sin recibir el contenido de tus registros.",notTherapy:"Esta app no es terapia ni consejo médico. Ante cualquier dificultad, hablar con un profesional de la salud es siempre la mejor opción.",creditsTitle:"Créditos",creditsText:"Arte y sprites: pixel art original creado para RoRoGarden.",fontCredit:"Tipografía: Press Start 2P, diseñada por CodeMan38, bajo licencia SIL Open Font License 1.1.",licenseNote:"El código fuente no tiene licencia asignada todavía. Ver NOTAS.md.",feedbackTitle:"Comentarios",feedbackEmpty:"",back:"← Volver"},error:{title:"Algo no salió bien",text:"Tus datos están a salvo. Podés volver al jardín o recargar la página.",gardenBtn:"Volver al jardín",reloadBtn:"Recargar"},updateReady:{title:"Hay una versión nueva",text:"Actualizá cuando quieras.",updateBtn:"Actualizar",dismissBtn:"Ahora no"},checkUpdate:{btn:"Comprobar actualizaciones",checking:"Revisando...",upToDate:"Ya tenés la última versión. 🌿",available:"¡Hay una versión nueva!",restartBtn:"Reiniciar y actualizar",errorMsg:"No se pudo verificar. Intentá más tarde."},storageFullWarning:"El almacenamiento de este dispositivo está lleno o no disponible. Te recomendamos exportar una copia de tus datos desde Ajustes."},ra={frog:{viewBox:"0 0 576 512",path:"M368 32c41.7 0 75.9 31.8 79.7 72.5l85.6 26.3c25.4 7.8 42.8 31.3 42.8 57.9 0 21.8-11.7 41.9-30.7 52.7l-144.5 82.1 92.5 92.5 50.7 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-64 0c-8.5 0-16.6-3.4-22.6-9.4L346.9 360.2c11.7-36 3.2-77.1-25.4-105.7-40.6-40.6-106.3-40.6-146.9-.1L101 324.4c-6.4 6.1-6.7 16.2-.6 22.6s16.2 6.6 22.6 .6l73.8-70.2 .1-.1 .1-.1c3.5-3.5 7.3-6.6 11.3-9.2 27.9-18.5 65.9-15.4 90.5 9.2 24.7 24.7 27.7 62.9 9 90.9-2.6 3.8-5.6 7.5-9 10.9L261.8 416 352 416c17.7 0 32 14.3 32 32s-14.3 32-32 32L64 480C28.7 480 0 451.3 0 416 0 249.6 127 112.9 289.3 97.5 296.2 60.2 328.8 32 368 32zm0 104a24 24 0 1 0 0-48 24 24 0 1 0 0 48z"},heart:{viewBox:"0 0 512 512",path:"M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z"},moon:{viewBox:"0 0 512 512",path:"M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 0z"},bookOpen:{viewBox:"0 0 512 512",path:"M256 141.3l0 309.3 .5-.2C311.1 427.7 369.7 416 428.8 416l19.2 0 0-320-19.2 0c-42.2 0-84.1 8.4-123.1 24.6-16.8 7-33.4 13.9-49.7 20.7zM230.9 61.5L256 72 281.1 61.5C327.9 42 378.1 32 428.8 32L464 32c26.5 0 48 21.5 48 48l0 352c0 26.5-21.5 48-48 48l-35.2 0c-50.7 0-100.9 10-147.7 29.5l-12.8 5.3c-7.9 3.3-16.7 3.3-24.6 0l-12.8-5.3C184.1 490 133.9 480 83.2 480L48 480c-26.5 0-48-21.5-48-48L0 80C0 53.5 21.5 32 48 32l35.2 0c50.7 0 100.9 10 147.7 29.5z"},gear:{viewBox:"0 0 512 512",path:"M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z"},pen:{viewBox:"0 0 512 512",path:"M471.6 21.7c-21.9-21.9-57.3-21.9-79.2 0L368 46.1 465.9 144 490.3 119.6c21.9-21.9 21.9-57.3 0-79.2L471.6 21.7zm-299.2 220c-6.1 6.1-10.8 13.6-13.5 21.9l-29.6 88.8c-2.9 8.6-.6 18.1 5.8 24.6s15.9 8.7 24.6 5.8l88.8-29.6c8.2-2.7 15.7-7.4 21.9-13.5L432 177.9 334.1 80 172.4 241.7zM96 64C43 64 0 107 0 160L0 416c0 53 43 96 96 96l256 0c53 0 96-43 96-96l0-96c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 96c0 17.7-14.3 32-32 32L96 448c-17.7 0-32-14.3-32-32l0-256c0-17.7 14.3-32 32-32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L96 64z"},trash:{viewBox:"0 0 448 512",path:"M136.7 5.9C141.1-7.2 153.3-16 167.1-16l113.9 0c13.8 0 26 8.8 30.4 21.9L320 32 416 32c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 96C14.3 96 0 81.7 0 64S14.3 32 32 32l96 0 8.7-26.1zM32 144l384 0 0 304c0 35.3-28.7 64-64 64L96 512c-35.3 0-64-28.7-64-64l0-304zm88 64c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24zm104 0c-13.3 0-24 10.7-24 24l0 192c0 13.3 10.7 24 24 24s24-10.7 24-24l0-192c0-13.3-10.7-24-24-24z"},lock:{viewBox:"0 0 384 512",path:"M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z"},flask:{viewBox:"0 0 448 512",path:"M288 0L128 0C110.3 0 96 14.3 96 32s14.3 32 32 32L128 215.5 7.5 426.3C2.6 435 0 444.7 0 454.7 0 486.4 25.6 512 57.3 512l333.4 0c31.6 0 57.3-25.6 57.3-57.3 0-10-2.6-19.8-7.5-28.4L320 215.5 320 64c17.7 0 32-14.3 32-32S337.7 0 320 0L288 0zM192 215.5l0-151.5 64 0 0 151.5c0 11.1 2.9 22.1 8.4 31.8l41.6 72.7-164 0 41.6-72.7c5.5-9.7 8.4-20.6 8.4-31.8z"},wind:{viewBox:"0 0 512 512",path:"M288 32c0 17.7 14.3 32 32 32l40 0c13.3 0 24 10.7 24 24s-10.7 24-24 24L32 112c-17.7 0-32 14.3-32 32s14.3 32 32 32l328 0c48.6 0 88-39.4 88-88S408.6 0 360 0L320 0c-17.7 0-32 14.3-32 32zm64 352c0 17.7 14.3 32 32 32l32 0c53 0 96-43 96-96s-43-96-96-96L32 224c-17.7 0-32 14.3-32 32s14.3 32 32 32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-32 0c-17.7 0-32 14.3-32 32zM128 512l40 0c48.6 0 88-39.4 88-88s-39.4-88-88-88L32 336c-17.7 0-32 14.3-32 32s14.3 32 32 32l136 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-40 0c-17.7 0-32 14.3-32 32s14.3 32 32 32z"},rotate:{viewBox:"0 0 512 512",path:"M480.1 192l7.9 0c13.3 0 24-10.7 24-24l0-144c0-9.7-5.8-18.5-14.8-22.2S477.9 .2 471 7L419.3 58.8C375 22.1 318 0 256 0 127 0 20.3 95.4 2.6 219.5 .1 237 12.2 253.2 29.7 255.7s33.7-9.7 36.2-27.1C79.2 135.5 159.3 64 256 64 300.4 64 341.2 79 373.7 104.3L327 151c-6.9 6.9-8.9 17.2-5.2 26.2S334.3 192 344 192l136.1 0zm29.4 100.5c2.5-17.5-9.7-33.7-27.1-36.2s-33.7 9.7-36.2 27.1c-13.3 93-93.4 164.5-190.1 164.5-44.4 0-85.2-15-117.7-40.3L185 361c6.9-6.9 8.9-17.2 5.2-26.2S177.7 320 168 320L24 320c-13.3 0-24 10.7-24 24L0 488c0 9.7 5.8 18.5 14.8 22.2S34.1 511.8 41 505l51.8-51.8C137 489.9 194 512 256 512 385 512 491.7 416.6 509.4 292.5z"},play:{viewBox:"0 0 448 512",path:"M91.2 36.9c-12.4-6.8-27.4-6.5-39.6 .7S32 57.9 32 72l0 368c0 14.1 7.5 27.2 19.6 34.4s27.2 7.5 39.6 .7l336-184c12.8-7 20.8-20.5 20.8-35.1s-8-28.1-20.8-35.1l-336-184z"},pause:{viewBox:"0 0 384 512",path:"M48 32C21.5 32 0 53.5 0 80L0 432c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48L48 32zm224 0c-26.5 0-48 21.5-48 48l0 352c0 26.5 21.5 48 48 48l64 0c26.5 0 48-21.5 48-48l0-352c0-26.5-21.5-48-48-48l-64 0z"},stop:{viewBox:"0 0 448 512",path:"M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z"},bell:{viewBox:"0 0 448 512",path:"M224 0c-17.7 0-32 14.3-32 32l0 3.2C119 50 64 114.6 64 192l0 21.7c0 48.1-16.4 94.8-46.4 132.4L7.8 358.3C2.7 364.6 0 372.4 0 380.5 0 400.1 15.9 416 35.5 416l376.9 0c19.6 0 35.5-15.9 35.5-35.5 0-8.1-2.7-15.9-7.8-22.2l-9.8-12.2C400.4 308.5 384 261.8 384 213.7l0-21.7c0-77.4-55-142-128-156.8l0-3.2c0-17.7-14.3-32-32-32zM162 464c7.1 27.6 32.2 48 62 48s54.9-20.4 62-48l-124 0z"},child:{viewBox:"0 0 320 512",path:"M96 64A64 64 0 1 1 224 64 64 64 0 1 1 96 64zm48 320l0 96c0 17.7-14.3 32-32 32s-32-14.3-32-32L80 287.8 59.1 321c-9.4 15-29.2 19.4-44.1 10S-4.5 301.9 4.9 287l39.9-63.3C69.7 184 113.2 160 160 160s90.3 24 115.2 63.6L315.1 287c9.4 15 4.9 34.7-10 44.1s-34.7 4.9-44.1-10L240 287.8 240 480c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-96-32 0z"},spa:{viewBox:"0 0 576 512",path:"M169.7 227.5c34.3 18.7 64.5 44.1 88.8 74.5 11.1 13.9 21 28.9 29.4 44.8 8.5-15.9 18.3-30.8 29.4-44.8 24.3-30.5 54.5-55.9 88.8-74.5 41.7-22.7 89.4-35.5 139.7-35.5l9.9 0c11.1 0 20.1 9 20.1 20.1 0 148-119.9 267.9-267.9 267.9l-40.2 0C119.9 480 0 360.1 0 212.1 0 201 9 192 20.1 192l9.9 0c50.4 0 98.1 12.8 139.7 35.5zM303.9 38c16.9 15.9 61.4 63.4 89 142.3-40.1 20.2-75.8 48.2-104.9 82.1-29.2-33.9-64.8-61.8-104.9-82.1 27.6-78.9 72.2-126.4 89-142.3 4.3-4.1 10-6 15.9-6s11.6 2 15.9 6z"},desktop:{viewBox:"0 0 576 512",path:"M64 64C28.7 64 0 92.7 0 128L0 384c0 35.3 28.7 64 64 64l176 0 0 32-48 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l192 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-48 0 0-32 176 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64L64 64zM512 384L64 384 64 128l448 0 0 256z"},mobile:{viewBox:"0 0 384 512",path:"M80 0C44.7 0 16 28.7 16 64l0 384c0 35.3 28.7 64 64 64l224 0c35.3 0 64-28.7 64-64l0-384c0-35.3-28.7-64-64-64L80 0zm112 432a24 24 0 1 1 0 48 24 24 0 1 1 0-48zM64 64l256 0 0 320L64 384 64 64z"},expand:{viewBox:"0 0 448 512",path:"M32 32C14.3 32 0 46.3 0 64l0 96c0 17.7 14.3 32 32 32s32-14.3 32-32l0-64 64 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zM416 32l-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l64 0 0 64c0 17.7 14.3 32 32 32s32-14.3 32-32l0-96c0-17.7-14.3-32-32-32zM32 352c-17.7 0-32 14.3-32 32l0 96c0 17.7 14.3 32 32 32l96 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-64 0 0-64c0-17.7-14.3-32-32-32zm416 0c-17.7 0-32 14.3-32 32l0 64-64 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l96 0c17.7 0 32-14.3 32-32l0-96c0-17.7-14.3-32-32-32z"},shirt:{viewBox:"0 0 640 512",path:"M211.8 0c7.8 0 14.3 5.7 16.7 13.2C240.8 51.9 277.1 80 320 80s79.2-28.1 91.5-66.8C413.9 5.7 420.4 0 428.2 0l12.6 0c22.5 0 44.2 7.9 61.5 22.3L628.5 127.4c6.6 5.5 10.7 13.5 11.4 22.1s-2.1 17.1-7.8 23.6l-56 64c-11.4 13.1-31.2 14.6-44.6 3.5L480 197.7 480 448c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-250.3-51.5 42.9c-13.3 11.1-33.1 9.6-44.6-3.5l-56-64c-5.7-6.5-8.5-15-7.8-23.6s4.8-16.6 11.4-22.1L137.7 22.3C155 7.9 176.7 0 199.2 0l12.6 0z"},arrowLeft:{viewBox:"0 0 448 512",path:"M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.2 288 416 288c17.7 0 32-14.3 32-32s-14.3-32-32-32l-306.7 0L214.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160z"}};function ne(t,e={}){const a=ra[t],r=document.createElementNS("http://www.w3.org/2000/svg","svg"),n=e.size??"1em";r.setAttribute("viewBox",a.viewBox),r.setAttribute("width",typeof n=="number"?`${n}px`:n),r.setAttribute("height",typeof n=="number"?`${n}px`:n),r.setAttribute("fill","currentColor"),e.className?r.setAttribute("class",`fa-icon ${e.className}`):r.setAttribute("class","fa-icon"),e.ariaLabel?(r.setAttribute("role","img"),r.setAttribute("aria-label",e.ariaLabel)):r.setAttribute("aria-hidden","true");const i=document.createElementNS("http://www.w3.org/2000/svg","path");return i.setAttribute("d",a.path),r.appendChild(i),r}function Ha(t,e={}){const a=ra[t],r=e.size??"1em",n=typeof r=="number"?`${r}px`:r,i=e.className?`fa-icon ${e.className}`:"fa-icon",d=e.ariaLabel?`role="img" aria-label="${e.ariaLabel}"`:'aria-hidden="true"';return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${a.viewBox}" width="${n}" height="${n}" fill="currentColor" class="${i}" ${d}><path d="${a.path}"/></svg>`}const Ra=[".......TTTTTT.......",".....TTSSSSSSTT.....","....TSSSSSSSSSST....","...TSSSSSSSSSSSST...","..TSTCCTSSSSTCCTST..","..TSCTTCSSSSCTTCST..",".TSSCTTCSSSSCTTCSST.",".TSSTCCTSSSSTCCTSST.",".TSSHHSSSSSSSSHHSST.",".TSSSSSSSTSSTSSSSST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSMMMMMMSSGSST.",".TSSSMMMMMMMMMMSSST.","TSSSSMMMMMMMMMMSSSST","TSGSSMMMMMMMMMMSSGST",".TSSSTTMMMMMMTTSSST.","..TTSSSTSSSSTSSSTT..","...TTTT.TTTT.TTTT..."],Ga=[".......TTTTTT.......",".....TTSSSSSSTT.....","....TSSSSSSSSSST....","...TSSSSSSSSSSSST...","..TSSSSSSSSSSSSSST..","..TSSTTSSSSSSTTSST..",".TSSTSSTSSSSTSSTSST.",".TSSSSSSSSSSSSSSSST.",".TSSHHSSSSSSSSHHSST.",".TSSSSSSSTSSTSSSSST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSMMMMMMSSGSST.",".TSSSMMMMMMMMMMSSST.","TSSSSMMMMMMMMMMSSSST","TSGSSMMMMMMMMMMSSGST",".TSSSTTMMMMMMTTSSST.","..TTSSSTSSSSTSSSTT..","...TTTT.TTTT.TTTT..."],ia={id:"frog-idle",frames:[Ra,Ga],frameMs:1200},za={id:"frog-sleeping",frames:[["......TTTTTTTT......","....TTSSSSSSSSTT....","...TSSSSSSSSSSSST...","..TSSSSSSSSSSSSSST..",".TSSTTTSSSSSSTTTSST.",".TSHHSSSSSSSSSSHHST.",".TSSSSSSSTTSSSSSSST.",".TSSGSSSSSSSSSSGSST.","..TSSSSSSSSSSSSSST..","...TSSSSSSSSSSSST...","....TTSSSSSSSSTT....","......TTTTTTTT......"]]},sa={id:"lilypad",frames:[["........TTTTTTTTTTTT........",".....TTTSSSSSSSSSSSSSTT.....","...TTSSSSVVVVVSSSSSSSSSTT...","..TSSSSVVVVSSSSSSSSSSSSSST..",".TSSSSSVVSSSSSSSSSSSSSSSSST.","TSSSSSSSSSSSSSSSSSTTTTT.....","TSSGGGGGGGGGGGGSTT..........","TSSSSSSSSSSSSSSSSSTTTTT.....",".TSSSSSSSSGSSSSSSSSSSSSSSST.","..TTSSSSSSSGSSSSSSSSSSSSSTT.","....TTTBBBBBBBBBBBBBBTTT....",".......TTTTTTTTTTTTTT......."]]},La=["........TTTTTT..........","......TTCCCCTTTT.....H..","....TTCCCCTT............","...TCCCCCT..............","...TCCCCT..........H....","..TCCCCT................","..TCHCCT................",".TCCCCT.................",".TCHCCT.......H.........",".TCHCCT......HHH........",".TCCCCT.......H.........",".TCCCCT.................",".THCCCT.................","..TCCCCT................","..TCCCCT..........H.....","...TCCCCT........HHH....","...TCCCCCT........H.....","....TTCCCCTT............","......TTCCCCTTTT........","........TTTTTT.........."],ja=["........TTTTTT..........","......TTCCCCTTTT.....H..","....TTCCCCTT............","...TCCCCCT.........H....","...TCCCCT.........HHH...","..TCCCCT...........H....","..TCHCCT................",".TCCCCT.................",".TCHCCT.................",".TCHCCT.......H.........",".TCCCCT.................",".TCCCCT.................",".THCCCT.................","..TCCCCT................","..TCCCCT................","...TCCCCT.........H.....","...TCCCCCT..............","....TTCCCCTT............","......TTCCCCTTTT........","........TTTTTT.........."],ca={id:"moon-crescent",frames:[La,ja],frameMs:900},Ba={id:"frog-contenta",frames:[["................................","................................","................................","...H.......TTTTTTTTTT.......H...","..HHH....TTSSGSSSSGSSTT....HHH..","...H...TTSGSSSSSSSSSSGSTT...H...","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCTCTSSSSSSTCCTCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSTTTTTTTTSSSSSSSSST..","..TSSSSSSSSSSTHHHHTSSSSSSSSSST..","..TSGSSSSSSSSSTTTTSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},_t={id:"frog-tranquila",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSSSSSSSSSSSSSSSSSSSST....","...TSSSSSSSSSSSSSSSSSSSSSSSST...","...TSSSTSSSSTSSSSSSTSSSSTSSST...","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSTSSSSTSSSSSSSSSST..","..TSSSSSSSSSSSTTTTSSSSSSSSSSST..","..TSGSSSSSSSSSSSSSSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},Pa={id:"frog-cansada",frames:[["................................","..........................PPPP..","............................P...","...........TTTTTTTTTT......P....",".........TTSSGSSSSGSSTT...PPPP..",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSSSSSSSSSSSSSSSSSSSST....","...TSSSTTTTTTSSSSSSTTTTTTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSGGGGSSSSSSSSGGGGSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSSSTTSSSSSSSSSSSST..","..TSSSSSSSSSSSTHHTSSSSSSSSSSST..","..TSGSSSSSSSSSSTTSSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},qa={id:"frog-tensa",frames:[["................................","................................","................................","...........TTTTTTTTTT.......T...",".........TTSSGSSSSGSSTT....TAT..",".......TTSGSSSSSSSSSSGSTT..TAT..","......TTTSSSSSSSSSSSSSSTTT..T...",".....TSSSTTTTSSSSSSTTTTSSST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCCCTSSSSSSTCCCCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTCCCCTSSSSSSTCCCCTSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSHHHSSSSSSSSSSSSSSHHHSSST..","..TSSSSSSSSSSSSSSSSSSSSSSSSSST..","..TSSSSSSSSSTSTSTSTSSSSSSSSSST..","..TSGSSSSSSSSTSTSTSTSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},Ia={id:"frog-triste",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSTTTTSSSSSSTTTTSST......",".....TSTTSSSSSSSSSSSSSSTTST.....","....TSSSTTTTSSSSSSSSTTTTSSST....","....TSSTCCCCTSSSSSSTCCCCTSST....","...TSSSTCCTCTSSSSSSTCCTCTSSST...","...TSSSTCTTCTSSSSSSTCTTCTSSST...","..TSSSSTAAAATSSSSSSTAAAATSSSST..","..TSSSSSTTTTSSSSSSSSTTTTSSSSST..","..TSSSSSSASSSSSSSSSSSSASSSSSST..","..TSSSHHHASSSSSSSSSSSSAHHHSSST..","..TSSSSSSASSSSSSSSSSSSASSSSSST..","..TSSSSSSSSSSSTTTTSSSSSSSSSSST..","..TSGSSSSSSSSTSSSSTSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................"]]},ft={contenta:Ba,tranquila:_t,cansada:Pa,tensa:qa,triste:Ia},la=["................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSTTTTTTTTSSSSSSSSSST.","..TSSSSSSSSSSSTTTTSSSSSSSSSSSST.",".TSGSSSSSSSSSSSSSSSSSSSSSSSSGST.",".TSSSSSSSSMMMMMMMMMMSSSSSSSSST..","TSSSSSSSMMMMMMMMMMMMMMSSSSSSSST.","TSSSSSSMMMMMMMMMMMMMMMMSSSSSSST.","TSSGSSMMMMMMMMMMMMMMMMMMSSGSSST.","TSSSSMMMMMMMMMMMMMMMMMMMMSSSSST.","TSSSSMMMMMMMMMMMMMMMMMMMMSSSSST.","TSSGSSMMMMMMMMMMMMMMMMMMSSGSSST.",".TSSSSMMMMMMMMMMMMMMMMMMSSSSST..",".TSSSSSSMMMMMMMMMMMMMMSSSSSSST..","..TSSSSSSMMMMMMMMMMMMSSSSSSST...","...TGSSSSSSMMMMMMMMSSSSSSGT.....","...TSSSSSSSSSTTTTSSSSSSSSST.....","....TSSSSSSGT....TGSSSSSSST.....",".....TTTTTT........TTTTTT.......","................................","................................","................................"],da=["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSSSTTTTSSSSSSSSSSSST.","..TSSSSSSSSSSTACASTSSSSSSSSSSST.","..TSGSSSSSSSSSTTTTSSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................","................................","................................","................................"],Da={id:"frog-inhaling",frames:[la]},Ya={id:"frog-exhaling",frames:[da]},Va={id:"frog-breathing",frames:[la,da],frameMs:4e3},_a={id:"frog-stretching",frames:[["....TTTT..............TTTT......","...TSSSSST..........TSSSSST.....","...TSGSSST..........TSGSSST.....","....TSSSSST........TSSSSST......",".....TSSSSSTTTTTTTTSSSSST.......","......TTSGSSGSSSSGSSTTST........","......TSSSSSSSSSSSSSSSSSST......",".....TSSSSSSSSSSSSSSSSSSSST.....","....TSSSSSSSSSSSSSSSSSSSSSST....","....TSSSTSSSSTSSSSSSTSSSSTSSST..","...TSSSSSTTTTSSSSSSSSTTTTSSSSST.","..TSSSSSSSSSSSSSSSSSSSSSSSSSSST.","..TSSSHHHSSSSSSSSSSSSSSHHHSSSST.","..TSSSSSSSSSTTTTTTTTSSSSSSSSSST.","..TSSSSSSSSSTHHHHHHTSSSSSSSSSST.","..TSGSSSSSSSSTTTTTTSSSSSSSSGST..","...TSSSSSSSSMMMMMMMMSSSSSSSST...","...TSSSSSSMMMMMMMMMMMMSSSSSST...","....TGSSSMMMMMMMMMMMMMMSSSGT....","....TSSSSMMMMMMMMMMMMMMSSSST....",".....TSSSMMMMMMMMMMMMMMSSST.....","......TSSMMMMMMMMMMMMMMSST......",".....TSSSSMMMMMMMMMMMMSSST......","....TSSSSSSSMMMMMMMMSSSSSST.....","....TSSSSSSSSTTTTTSSSSSSSST.....",".....TGSSSSGT.....TSGSSSST......","......TTTTTT.......TTTTTT.......","................................","................................","................................","................................","................................"]]},Oa={id:"frog-ears",frames:[["................................","................................","................................","...........TTTTTTTTTT...........",".........TTSSGSSSSGSSTT.........",".......TTSGSSSSSSSSSSGSTT.......","......TSSSSSSSSSSSSSSSSSST......","..TTTTSSSSSSSSSSSSSSSSSSSSTTTT..",".TSSSSTSSSSSSSSSSSSSSSSSSSTSSSST",".TSGSSTTSSSSTSSSSSSTSSSSTTTSGSST",".TSSSSSTTTTTSSSSSSSSTTTTTSSSSST.","..TSSSTSSSSSSSSSSSSSSSSSSSTSSST.","...TTTSSHHHSSSSSSSSSSSSHHHSSTTT.","....TSSSSSSSSTTTTTTSSSSSSSSST...","....TSSSSSSSSTSSSSTSSSSSSSSST...","....TSGSSSSSSSTTTTSSSSSSSSGST...",".....TSSSSSSMMMMMMMMSSSSSSST....",".....TSSSSSMMMMMMMMMMSSSSST.....",".....TGSSSMMMMMMMMMMMMSSSGT.....",".....TSSSSMMMMMMMMMMMMSSSST.....","......TSSSMMMMMMMMMMMMSSST......",".......TSSMMMMMMMMMMMMSST.......","......TSSSSMMMMMMMMMMMSSST......",".....TSSSSSSSMMMMMMMMSSSSSST....",".....TSSSSSSSSTTTTTSSSSSSSST....","......TGSSSSGT.....TSGSSSST.....",".......TTTTTT.......TTTTTT......","................................","................................","................................","................................","................................"]]},Ua={id:"neutral-leaf",frames:[[".......TT.......","......TVVT......",".....TVVVVT.....","....TVVMMVVT....","...TVVMMMMVVT...","..TVVMMTTMMVVT..","..TVVMMTTMMVVT..",".TVVVMMTTMMVVVT.",".TVVVMMTTMMVVVT.","..TVVMMTTMMVVT..","..TVVMMTTMMVVT..","...TVVMMMMVVT...","....TVVMMVVT....",".....TVTTT......","......TT........","................"]]};function ce(t){var r;const e=t.frames[0].length,a=((r=t.frames[0][0])==null?void 0:r.length)??0;return{def:t,currentFrame:0,lastFrameTime:0,width:a,height:e}}function jt(t,e){if(t.def.frames.length<=1)return;const a=t.def.frameMs??600;e-t.lastFrameTime>=a&&(t.currentFrame=(t.currentFrame+1)%t.def.frames.length,t.lastFrameTime=e)}function re(t,e,a,r,n=1){const i=e.def.frames[e.currentFrame],d=Math.max(1,Math.floor(n));for(let c=0;c<i.length;c++){const T=i[c];for(let l=0;l<T.length;l++){const S=T[l],m=Aa[S]??"transparent";m!=="transparent"&&(t.fillStyle=U[m],t.fillRect(a+l*d,r+c*d,d,d))}}}function Oe(t,e){const a=document.createElement("canvas"),r=window.devicePixelRatio??1;a.width=Math.round(t*r),a.height=Math.round(e*r),a.style.width=`${t}px`,a.style.height=`${e}px`,a.style.imageRendering="pixelated";const n=a.getContext("2d");return n.scale(r,r),{canvas:a,ctx:n}}class Ot{constructor(e){bt(this,"instances",new Set);bt(this,"rafId",null);bt(this,"onTick");bt(this,"reducedMotion");this.onTick=e,this.reducedMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches}add(e){this.instances.add(e)}remove(e){this.instances.delete(e)}start(){if(this.rafId!==null)return;const e=a=>{var r;if(!this.reducedMotion)for(const n of this.instances)jt(n,a);(r=this.onTick)==null||r.call(this,a),this.rafId=requestAnimationFrame(e)};this.rafId=requestAnimationFrame(e)}stop(){this.rafId!==null&&(cancelAnimationFrame(this.rafId),this.rafId=null)}}function Wa(t){t.innerHTML="";const e=document.createElement("section");e.className="home-screen",e.setAttribute("role","main"),e.setAttribute("aria-label","Pantalla de inicio de RoRoGarden");const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("header");r.className="home-header";const n=document.createElement("h1");n.className="home-title",n.textContent="RoRoGarden";const i=document.createElement("p");i.className="home-subtitle",i.textContent="Tu rincón para aflojar un ratito",r.appendChild(n),r.appendChild(i);const d=document.createElement("div");d.className="home-scene",d.setAttribute("aria-hidden","true");const c=5,T=28,l=24,{canvas:S,ctx:m}=Oe(T*c,l*c),h=ce(ia),E=ce(sa),M=0,u=11,p=4,v=2,g=new Ot(()=>{m.clearRect(0,0,T*c,l*c),re(m,E,M*c,u*c,c),re(m,h,p*c,v*c,c)});g.add(h),g.add(E),g.start(),d.appendChild(S);const f=document.createElement("footer");f.className="home-footer";const C=document.createElement("button");C.className="btn-enter",C.textContent="Entrar al jardín",C.setAttribute("aria-label","Entrar al jardín — próximamente"),C.addEventListener("click",()=>{C.innerHTML="";const H=ne("frog",{size:14});H.style.marginRight="var(--space-xs)",C.appendChild(H),C.appendChild(document.createTextNode(` ${o.home.loading}`)),setTimeout(()=>{window.location.hash="#/jardin"},350)});const y=document.createElement("p");y.className="home-note";const k=ne("heart",{size:12});k.style.marginRight="var(--space-xs)",y.appendChild(k),y.appendChild(document.createTextNode(o.home.peaceNote));const w=document.createElement("p");w.className="desktop-hint",w.textContent="Presioná Enter o Espacio para interactuar",f.appendChild(C),f.appendChild(y),f.appendChild(w),e.appendChild(r),e.appendChild(d),e.appendChild(f),t.appendChild(e),m.clearRect(0,0,T*c,l*c),re(m,E,M*c,u*c,c),re(m,h,p*c,v*c,c);const A=H=>{(H.key==="Enter"||H.key===" ")&&document.activeElement!==C&&(H.preventDefault(),C.click())};return window.addEventListener("keydown",A),()=>{window.removeEventListener("keydown",A),g.stop(),a.remove()}}const $a=[{id:"antes-de-entrar",name:"Antes de entrar",enabled:!1,time:"07:45",days:[1,2,3,4,5],eventText:"Una pausa para mí"},{id:"media-jornada",name:"Pausa de media jornada",enabled:!1,time:"12:30",days:[1,2,3,4,5],eventText:"Una pausa para mí"},{id:"cierre-dia",name:"Cierre del día",enabled:!1,time:"18:00",days:[1,2,3,4,5],eventText:"Una pausa para mí"}],Fa={1:"MO",2:"TU",3:"WE",4:"TH",5:"FR",6:"SA",7:"SU"};function Ja(t){return typeof t!="string"?!1:t.match(/^([01]\d|2[0-3]):([0-5]\d)$/)!==null}function pa(t){return!(!t||typeof t!="object"||!["antes-de-entrar","media-jornada","cierre-dia"].includes(t.id)||typeof t.enabled!="boolean"||!Ja(t.time)||!Array.isArray(t.days)||t.days.length===0||!t.days.every(e=>typeof e=="number"&&e>=1&&e<=7)||typeof t.eventText!="string"||t.eventText.length===0||t.eventText.length>40)}function Xt(t){return t.replace(/\\/g,"\\\\").replace(/;/g,"\\;").replace(/,/g,"\\,").replace(/\r?\n/g,"\\n")}function Xa(t){const e=new TextEncoder;if(e.encode(t).length<=75)return t;const r=[];let n=[],i=!0;const d=75;for(const c of t){const T=Array.from(e.encode(c)),l=i?d:d-1;if(n.length+T.length>l){const m=new TextDecoder().decode(new Uint8Array(n));r.push(i?m:" "+m),n=[...T],i=!1}else n.push(...T)}if(n.length>0){const T=new TextDecoder().decode(new Uint8Array(n));r.push(i?T:" "+T)}return r.join(`\r
`)}function Qa(t){const e=t.filter(i=>i.enabled),a=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RoRoGarden//NONSGML RoRoGarden PWA//ES","CALSCALE:GREGORIAN","METHOD:PUBLISH"],r={1:"20260105",2:"20260106",3:"20260107",4:"20260108",5:"20260109",6:"20260110",7:"20260111"};for(const i of e){const[d,c]=i.time.split(":"),T=parseInt(d,10),l=parseInt(c,10);let S=l+10,m=T;S>=60&&(S-=60,m=(m+1)%24);const h=String(T).padStart(2,"0"),E=String(l).padStart(2,"0"),M=String(m).padStart(2,"0"),u=String(S).padStart(2,"0"),p=[...i.days].sort((H,G)=>H-G),v=p[0]??1,g=r[v],f=`${g}T${h}${E}00`,C=`${g}T${M}${u}00`,y=p.map(H=>Fa[H]).join(","),k=Xt(i.eventText),w=Xt("Un ratito para aflojar. RoRoGarden te acompaña."),A=`roro-reminder-${i.id}@rorogarden.app`;a.push("BEGIN:VEVENT"),a.push(`UID:${A}`),a.push("DTSTAMP:20261102T000000Z"),a.push(`DTSTART:${f}`),a.push(`DTEND:${C}`),a.push(`RRULE:FREQ=WEEKLY;BYDAY=${y}`),a.push(`SUMMARY:${k}`),a.push(`DESCRIPTION:${w}`),a.push("TRANSP:TRANSPARENT"),a.push("BEGIN:VALARM"),a.push("ACTION:DISPLAY"),a.push(`DESCRIPTION:${k}`),a.push("TRIGGER:PT0S"),a.push("END:VALARM"),a.push("END:VEVENT")}return a.push("END:VCALENDAR"),a.map(i=>Xa(i)).join(`\r
`)+`\r
`}function Ka(t,e,a,r,n){if(r)return null;const i=e.getDay(),d=i===0?7:i,c=e.getHours()*60+e.getMinutes();for(const T of t){if(!T.enabled||!T.days.includes(d)||a[T.id]===n)continue;const[l,S]=T.time.split(":").map(h=>parseInt(h,10)),m=l*60+S;if(c>=m&&c<m+15)return T}return null}const Ct={WINDOW_DAYS:10,MIN_DIFFICULT_DAYS_IN_WINDOW:6,CONSECUTIVE_DIFFICULT_RECENT:3,COOLDOWN_DAYS:21};function Qt(t){return t==="triste"||t==="tensa"}function Kt(t,e){const a=t.filter(r=>r.date===e&&(r.type==="checkin"||r.type==="diario")).sort((r,n)=>n.createdAt.localeCompare(r.createdAt));for(const r of a)if("mood"in r.data&&r.data.mood)return r.data.mood;return null}function Za(t,e){const a=new Date(`${t}T00:00:00`),r=new Date(`${e}T00:00:00`),n=Math.abs(a.getTime()-r.getTime());return Math.round(n/(1e3*60*60*24))}function eo({entries:t,currentDateStr:e,lastNoticeDateStr:a,supportSuggestionsEnabled:r,vacationMode:n}){if(!r||n||a&&Za(e,a)<Ct.COOLDOWN_DAYS)return!1;const i=Array.from(new Set(t.filter(l=>(l.type==="checkin"||l.type==="diario")&&l.date<=e).map(l=>l.date))).sort((l,S)=>S.localeCompare(l));if(i.length<Ct.CONSECUTIVE_DIFFICULT_RECENT)return!1;const d=i.slice(0,Ct.CONSECUTIVE_DIFFICULT_RECENT);for(const l of d){const S=Kt(t,l);if(!S||!Qt(S))return!1}let c=0;const T=new Date(`${e}T00:00:00`);for(let l=0;l<Ct.WINDOW_DAYS;l++){const S=new Date(T);S.setDate(S.getDate()-l);const m=S.getFullYear(),h=String(S.getMonth()+1).padStart(2,"0"),E=String(S.getDate()).padStart(2,"0"),M=`${m}-${h}-${E}`,u=Kt(t,M);u&&Qt(u)&&c++}return c>=Ct.MIN_DIFFICULT_DAYS_IN_WINDOW}const dt=4,Et="roro_entry_",ht="roro_garden_state",ma="RoRoGarden",to={1:t=>({...t,version:2}),2:t=>({...t,version:3}),3:t=>({...t,version:4})},kt={version:4,obtainedItemIds:[],placedDecorations:[],frogName:null,lastGiftDate:null,gardenAnimationsEnabled:!0,hemisphere:"sur",frogNameAnswered:!1,frogOutfit:{},showWeekInGarden:!0,weekShowWeekend:!1,showPatterns:!1,dismissedPatternIds:[],reminders:$a,vacationMode:!1,lastSupportNoticeDate:null,supportSuggestionsEnabled:!0,dismissedInAppReminders:{}},pt=new Map;function rt(){try{if(typeof window>"u"||!window.localStorage)return!1;const t="__roro_test__";return window.localStorage.setItem(t,"1"),window.localStorage.removeItem(t),!0}catch{return!1}}function wt(t=new Date){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${r}`}function Ut(t,e,a){return a?`${t}_${e}_${a}`:`${t}_${e}`}function Ta(t,e,a=wt()){const r=Date.now().toString(),n=new Date().toISOString(),i={id:Ut(t,a,r),version:dt,type:t,date:a,createdAt:n,updatedAt:n,data:e};return vt(i)}function Bt(t){let e={...t},a=Number(e.version??1);for(;a<dt;){const r=to[a];typeof r=="function"&&(e=r(e)),a+=1,e.version=a}return e}function vt(t){try{const e={...t,version:dt,updatedAt:new Date().toISOString()},a=`${Et}${e.id}`,r=JSON.stringify(e);if(rt()?window.localStorage.setItem(a,r):pt.set(a,r),typeof document<"u")try{document.dispatchEvent(new CustomEvent("roro:dataChanged"))}catch{}return{success:!0,data:e}}catch{return{success:!1,error:"No se pudo guardar el registro localmente. El jardín seguirá funcionando."}}}function Nt(){try{const t=[];if(rt())for(let e=0;e<window.localStorage.length;e++){const a=window.localStorage.key(e);if(a&&a.startsWith(Et)){const r=window.localStorage.getItem(a);if(r)try{const n=JSON.parse(r);t.push(Bt(n))}catch{}}}else for(const[e,a]of pt.entries())if(e.startsWith(Et))try{t.push(Bt(JSON.parse(a)))}catch{}return t.sort((e,a)=>e.date!==a.date?a.date.localeCompare(e.date):a.createdAt.localeCompare(e.createdAt)),{success:!0,data:t}}catch{return{success:!1,data:[],error:"No se pudieron recuperar los registros guardados."}}}function ao(t){try{const e=`${Et}${t}`;return rt()?window.localStorage.removeItem(e):pt.delete(e),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudo eliminar el registro."}}}function oo(){try{if(rt()){const t=[];for(let e=0;e<window.localStorage.length;e++){const a=window.localStorage.key(e);a&&a.startsWith(Et)&&t.push(a)}for(const e of t)window.localStorage.removeItem(e)}return pt.clear(),ua(),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudieron borrar todos los registros."}}}function Le(){try{let t=null;if(rt()?t=window.localStorage.getItem(ht):t=pt.get(ht)??null,!t)return{...kt};const e=JSON.parse(t);return{...kt,...e,version:dt}}catch{return{...kt}}}function Z(t){try{const e={...t,version:dt},a=JSON.stringify(e);if(rt()?window.localStorage.setItem(ht,a):pt.set(ht,a),typeof document<"u")try{document.dispatchEvent(new CustomEvent("roro:dataChanged"))}catch{}return{success:!0,data:e}}catch{return{success:!1,error:"No se pudo guardar el jardín."}}}function ua(){try{return rt()?window.localStorage.removeItem(ht):pt.delete(ht),{success:!0,data:!0}}catch{return{success:!1,data:!1,error:"No se pudo reiniciar el jardín."}}}function no(){try{const t=Nt();if(!t.success||!t.data)return{success:!1,error:"Error al reunir los registros para exportar."};const e=Le(),a={app:ma,version:dt,exportedAt:new Date().toISOString(),entries:t.data,gardenState:e};return{success:!0,data:JSON.stringify(a,null,2)}}catch{return{success:!1,error:"No se pudo generar el archivo de respaldo."}}}function ro(t){try{let e;try{e=JSON.parse(t)}catch{return{success:!1,error:"El archivo no contiene un JSON válido."}}if(!e||e.app!==ma||!Array.isArray(e.entries))return{success:!1,error:"El archivo no corresponde a un respaldo válido de RoRoGarden."};for(const n of e.entries)if(!n||typeof n!="object"||!n.id||!n.type||!n.date||!n.data)return{success:!1,error:"El archivo contiene registros incompletos o corruptos. No se modificaron tus datos."};let a=null;if(e.gardenState&&typeof e.gardenState=="object"){const n=e.gardenState,i=!Array.isArray(n.placedDecorations)||n.placedDecorations.every(m=>typeof m.id=="string"&&typeof m.catalogId=="string"&&typeof m.x=="number"&&m.x>=0&&m.x<=4&&typeof m.y=="number"&&m.y>=0&&m.y<=4),d=n.frogName===null||typeof n.frogName=="string"&&n.frogName.length<=20,c=!("reminders"in n)||Array.isArray(n.reminders)&&n.reminders.every(m=>pa(m)),T=(n.weekShowWeekend===void 0||typeof n.weekShowWeekend=="boolean")&&(n.showWeekInGarden===void 0||typeof n.showWeekInGarden=="boolean")&&(n.showPatterns===void 0||typeof n.showPatterns=="boolean")&&(n.vacationMode===void 0||typeof n.vacationMode=="boolean")&&(n.supportSuggestionsEnabled===void 0||typeof n.supportSuggestionsEnabled=="boolean"),l=n.dismissedPatternIds===void 0||Array.isArray(n.dismissedPatternIds)&&n.dismissedPatternIds.every(m=>typeof m=="string"),S=n.frogOutfit===void 0||typeof n.frogOutfit=="object"&&n.frogOutfit!==null&&!Array.isArray(n.frogOutfit)&&["cabeza","ojos","cuerpo","patitas"].every(m=>n.frogOutfit[m]===void 0||n.frogOutfit[m]===null||typeof n.frogOutfit[m]=="string");if(!i||!d||!c||!T||!l||!S)return{success:!1,error:"La configuración del jardín en el archivo no es válida. No se modificaron tus datos."};a={...kt,...n,version:dt}}let r=0;for(const n of e.entries){const i=Bt(n);vt(i).success&&r++}return a&&Z(a),{success:!0,data:{imported:r}}}catch{return{success:!1,error:"Ocurrió un error inesperado al importar el respaldo."}}}function io(t=new Date){const e=t.getHours();return e>=6&&e<9?"amanecer":e>=9&&e<19?"dia":e>=19&&e<21?"atardecer":"noche"}function so(t=new Date,e="sur"){const a=t.getMonth()+1,r=t.getDate(),n=a*100+r;let i;return n>=321&&n<=620?i="otono":n>=621&&n<=920?i="invierno":n>=921&&n<=1220?i="primavera":i="verano",e==="sur"?i:{verano:"invierno",otono:"primavera",invierno:"verano",primavera:"otono"}[i]}function co(t=new Date,e="sur"){const a=io(t),r=so(t,e),n=a==="noche";let i,d,c,T;switch(a){case"amanecer":i="menta",d="crema",c="turquesa";break;case"dia":i="azulNiebla",d="celesteAgua",c="celesteAgua";break;case"atardecer":i="acento",d="salvia",c="aguaProfunda";break;case"noche":default:i="tinta",d="aguaProfunda",c="aguaProfunda";break}switch(r){case"primavera":T="sapo";break;case"verano":T="bosque";break;case"otono":T="acento";break;case"invierno":T="musgo";break}const l={primavera:"Primavera",verano:"Verano",otono:"Otoño",invierno:"Invierno"},S={amanecer:"Amanecer",dia:"Día",atardecer:"Atardecer",noche:"Noche"};return{timeOfDay:a,season:r,hemisphere:e,skyColors:{top:U[i],bottom:U[d]},waterColor:U[c],foliageColor:U[T],isNight:n,label:`${l[r]} · ${S[a]}`}}const lo={visitantes:"Visitantes",hongos:"Hongos",plantas:"Plantas",agua:"Agua",cielo:"Cielo",cositas:"Cositas"},po={id:"vis-sapito-menta",frames:[["................","................","................","......TTTT......","....TTMGGMTT....","...TTTMMMMTTT...","..TTCTTMMTCTTT..","..TTTTTMMTTTTT..",".TMMTTMMMMTTMMT.",".THHMMMMMMMMHHT.","..TMMMTMMTMMMT..","..TMMMMTTMMMMT..","...TMCCCCCCMT...","..TMCCCCCCCCMT..","...TTTTTTTTTT...","................"],["................","................","................","......TTTT......","....TTMGGMTT....","...TMMMMMMMMT...","..TMTTMMMMTTMT..","..TTMMTMMTMMTT..",".TMMMMMMMMMMMMT.",".THHMMMMMMMMHHT.","..TMMMTMMTMMMT..","..TMMMMTTMMMMT..","...TMCCCCCCMT...","..TMCCCCCCCCMT..","...TTTTTTTTTT...","................"]],frameMs:1400},mo={id:"vis-sapito-dorado",frames:[["................","................","................","......TTTT......","....TTHCCHTT....","...TTTHHHHTTT...","..TTCTTHHTCTTT..","..TTTTTHHTTTTT..",".THHTTHHHHTTHHT.",".THHHHHHHHHHHHT.","..THHHTHHTHHHT..","..THHHHTTHHHHT..","...THCCCCCCHT...","..THCCCCCCCCHT..","...TTTTTTTTTT...","................"]]},To={id:"vis-rana-lunita",frames:[["................","..........H.....",".............H..","......TTTT......","....TTNPPNTT....","...TTTNNNNTTT...","..TTTCTNNTTCTT..","..TTTTTNNTTTTT..",".TNNTTNNNNTTNNT.",".THHNNNNNNNNHHT.","..TNNNTNNTNNNT..","..TNNNNTTNNNNT..","...TNMMMMMMNT...","..TNMMMMMMMMNT..","...TTTTTTTTTT...","................"]]},uo={id:"vis-sapo-abuelo",frames:[["............PPP.",".............P..","............PPP.","......TTTT......","...CCCCGGCCCC...","..TGGGGGGGGGGT..","..TGTTGGGGTTGT..",".TGTGGTGGTGGTGT.",".TGGGGGGGGGGGGT.",".THHGGGGGGGGHHT.",".TGGGGTGGTGGGGT.","..TGGGGTTGGGGT..","..TGGSSSSSSGGT..","..TGSSSSSSSSGT..","...TTTTTTTTTT...","................"]]},So={id:"vis-sapito-bebe",frames:[["................","................","................","...TTT....TTT...","..TSCCT..TCCST..","..TSCTSTTSCTST..","...TSSSSSSSST...","...TSSSSSSSST...","...HSSSSSSSSH...","...TSSTSSTSST...","...TSSSTTSSST...",".AAAAAAAAAAAAAA.",".AAUUAAUUAAUUAA.","..AUAAUAAUAAUA..","................","................"]]},fo={id:"hongo-calido",frames:[["................",".....TTTTTT.....","...TTHHHHHHTT...","..THCCHHHHHHHT..","..TCHHHHHHHHHT..",".THHHHHHHHHHHHT.",".TTTTTTTTTTTTTT.","..CCTCCTCCTCCT..","...TTTTTTTTTT...","....TTMMMMTT....","....TMTMMTMT....","...TMHMTTMHMT...","...TMMMMMMMMT...","....TTMMMMTT....","......TTTT......","................"]]},ho={id:"hongo-doble",frames:[["................","...TTTT.........",".TTHHHHTT.......",".THCCHHHT.......","THCHHHHHHT......","TTTTTTTTTT......",".CCTCCTCC..TTT..","..TTTTTT..TCCCT.","...TMMT..TTTTTTT","..TTMMTT..HHTHH.","..TTMMTT...TTT..","..HMTTMH..TTMMT.","..TMMMMT..TMMMT.","..TTTTTTTTTTTT..","TTGGGGGGGGGGGGTT","..TTTTTTTTTTTT.."]]},vo={id:"hongo-crema",frames:[["................","................",".....TTTTTT.....","...TTCCCCHCTT...","..TCCHCCCCCCCT..","..THCCCCCCCHCT..","..TTTTTTTTTTTT..","...HHTHHTHHTH...","....TTTTTTTT....","....TTMMMMTT....","....TMTMMTMT....","...TMHMTTMHMT...","....TMMMMMMT....","....TTMMMMTT....","......TTTT......","................"]]},go={id:"hongo-musgoso",frames:[["................",".....TTTTTT.....","...TTGGGGGGTT...","..TGVVGGGGGGGT..","..TGGGGGGGVGGT..",".TGGGGVGGGGGGGT.",".TTTTTTTTTTTTTT.","..VVTVVTVVTVVT..","...TTTTTTTTTT...","....TSTSSTST....","...TSHSTTSHST...","...TSSSSSSSST...","....TSSSSSST....","..TTTTTTTTTTTT..",".TTGGGGGGGGGGTT.","...TTTTTTTTTT..."]]},bo={id:"planta-juncos",frames:[["....TT....TT....","...THHT..THHT...","...TCHT..TCHT...","...TCHT..TCHT...","...THHT..THHT...","...TTTT..TTTT...","....TG....TG....","....TG....TG....","....TG....TG....","....TGT..TTG....","....TGTTTTTG....","....TGTSSTTG....","....TGTTTTTG....","..TTTTSSSSTTTT..",".TTSGSSSSGSSGTT.","...TTTTTTTTTT..."],[".....TT....TT...","....THHT..THHT..","....TCHT..TCHT..","....TCHT..TCHT..","....THHT..THHT..","....TTTT..TTTT..",".....TG....TG...","....TG....TG....","....TG....TG....","....TGT..TTG....","....TGTTTTTG....","....TGTSSTTG....","....TGTTTTTG....","..TTTTSSSSTTTT..",".TTSGSSSSGSSGTT.","...TTTTTTTTTT..."]],frameMs:1200},Co={id:"planta-helecho",frames:[["................","................","................","................",".......TT.......","......TSGT......","...T..TSGT..T...","..TGTTTSGTTTGT..","..TGGSTSGTVGGT..","..TVGSTSGTSGST..","TTTTTGTSGTGTTTTT","TGSSSTTSGTTVVSGT","TSGGGSTSGTSGGGST","TTVVSGTSGTGSSSTT","..TTTTTTTTTTTT..",".....TTTTTT....."]]},xo={id:"planta-flor-loto",frames:[["................","................","................","................",".......TT.......",".......TT.......","...TTTTCCTTTT...","...THHTHCTHHT...","..TTHHTCHTHHTT..","TTHTTHTHCTHTTHTT",".THHTHTCCTHTHHT.","..THHTTCCTTHHT..","...TTTTTTTTTT...",".TTVVSTTTTSSSTT.",".TTTTSSSSSSTTTT.",".....TTTTTT....."]]},yo={id:"planta-trebol",frames:[["................",".......TT.......","......TVVT......",".....TMMVVT.....",".....TVVVST.....","....TTVVSVTT....","...TVVTTTTVVT...","..TMMVVTTVVMMT..","..TVVVVTSVVVVT..","..TVVSVTTVSVVT..","...TTTT..TTTT...",".......TG.......",".......TG.......",".......TG.......",".......TG.......","................"]]},Mo={id:"planta-brote",frames:[["................","................","................","..TTTTT..TTTTT..",".TVMMVVTTVVMMVT.","..TVVVSTTSVVVT..","...TTTTTGTTTT...",".......TG.......",".......TG.......",".......TG.......",".......TG.......",".......TG.......",".......TG.......","..TTTTTTTTTTTT..",".TGGBGGGBGGBGGT.","..TTTTTTTTTTTT.."]]},Eo={id:"agua-nenufar-rosa",frames:[["................","................","................","................","......TTTT......",".....THHHHT.....",".....THCCHT.....",".....THCCHT.....","....TTTTTTTT....","..TTSVSSSSTT....",".TSVVSSSST......",".TSSSSSSSSTT....",".TGGGGGGGSSSTTT.","..TTTTSSSSTTTT..","..A...TTTT...A..","................"]]},wo={id:"agua-hojita-barco",frames:[["................","................","................","................","................","................","................","...TTTTTTTTTT...",".TTSVVVSSSSSSTT.","..TGGGSSSSGGGT..","...TSSGGGGSST...","....TSSSSSST....",".....TTTTTT.....",".AAAAAAAAAAAAAA.","..UU....UU..UU..","................"]]},No={id:"agua-ondas",frames:[["................","................","................","................","................","......TTTT......","....TTAAAATT....","...TA..UU..AT...","..TA..U.CU..AT..","...TA..UU..AT...","....TTAAAATT....","......TTTT......","................","................","................","................"],["................","................","................","................",".....TTTTTT.....","...TTAAAAAATT...",".TTA........ATT.",".T...UUUUUU...T.","TA...U....U...AT",".T...UUUUUU...T.",".TTA........ATT.","...TTAAAAAATT...",".....TTTTTT.....","................","................","................"]],frameMs:1e3},ko={id:"agua-piedra-rio",frames:[["................","................","................","................","................","......TTTT......","...TMMNNNNTTT...","..TMNNNNNNNNNT..","..TNNTNNNNTNNT..",".TNNNTNNNNTNNNT.","..TNHNNTTNNHNT..","..TNNNNNNNNPPT..","...TTNNNPPPTT...",".....TTTTTT.....","................","................"]]},Ao={id:"cielo-estrella",frames:[["................","................",".......TT.......",".......TT.......","......TCCT......","......TCCT......",".TTTTTCCCCTTTTT.","..TCCCTCCTCCCT..","...TCCTCCTCCT...","....THCCCCHT....","....TMMTTMMT....","....TMMMMMMT....","....TMTTTTMT....","....TT....TT....","................","................"],["................","................",".......TT.......",".......TT.......","......TCCT......","......TCCT......",".TTTTTCCCCTTTTT.","..TCCCCCCCCCCT..","...TCCTCCTCCT...","....THCCCCHT....","....TMMTTMMT....","....TMMMMMMT....","....TMTTTTMT....","....TT....TT....","................","................"]],frameMs:800},Ho={id:"cielo-nubecita",frames:[["................","................","................","................","......TTTTTT....",".....TCCCCCCT...",".....TCCCCCCT...","..TTTCTCCTCCCT..",".TCCCCTCCTCCCCT.",".TCCHCCTTCCHCCT.",".TCCCCCCCCCCCCT.","..TTTTTTTTTTTT..","................","................","................","................"]]},Ro={id:"cielo-trio-estrellas",frames:[["................","............H...","...H............","..HCH...........","...H............","................","................","...........H....","................","................","................",".....H..........","....HCH.........",".....H..........",".............H..","................"],["................","............H...","................","...H............","................","................","...........H....","..........HCH...","...........H....","................","................","................",".....H..........","................",".............H..","................"]],frameMs:900},Go={id:"cielo-halo-luna",frames:[["....A.A.A.......","...A.......A....","....TTTT....A...","...TCCT.....HA..","A.TCCT..........",".TCCT...........",".TCCT.........A.",".TTTT...........",".TCHT.........A.",".THCT...........",".TCCCT........A.","..TCCCT......A..","A..TCCCTT...H...",".A..TTTTTT......","..A.......A.....",".....A.A.A......"]]},zo={id:"cosa-farol",frames:[["......TTTT......",".....T....T.....","....TTTTTTTT....","...TTTTTTTTTT...","......TTTT......","....TTCCCCTT.H..","...TCCCCCHCCT...","...TCCHCCCCCT...","...TCCHCCCHCT...","...TCCCCCCCCT...","...TCCCCHCCCT...","..H.TTCCCCTT....","...TTTTTTTTTT...","....TTTTTTTT....",".....T....T.....","................"],["......TTTT......",".....T....T.....","....TTTTTTTT....","...TTTTTTTTTT...",".H....TTTT......","....TTCCCCTT....","...TCCCHCCCCT...","...TCCCHCCCCT...","...TCCCCCHCCT...","...TCHCCCCCCT...","...TCCCCCCHCT.H.","....TTCCCCTT....","...TTTTTTTTTT...","....TTTTTTTT....",".....T....T.....","................"]],frameMs:700},Lo={id:"cosa-tronquito",frames:[["................","................","................","................","................","..TTTTTTTTTTTT..",".TTVVVVVVBTHHCT.",".TBBBBBGGTCHCHT.",".TBGGBBBBTHCHHT.",".TBBBBBBBTCHHHT.",".TBBBGGBBBTHHCT.",".TTGGBBBBBTTTT..","...TTTTTTTTTT...","................","................","................"]]},jo={id:"cosa-cartelito",frames:[["................","................","...TTTTTTTTTT...","..TCCHHHHHHHHT..","..TCHTHHHHTHHT..","..THHTHHHHTHHT..","..THHHTHHTHHHT..","..THHHHTTHHHHT..","...TTTTTTTTTT...","......THHT......","......THHT......","......THHT......","......THHT......","....TTTTTTTT....","...TGGGGGGGGT...","....TTTTTTTT...."]]},Bo={id:"cosa-piedras-apiladas",frames:[["................","....H...........","............H...",".......TT.......",".....TTMNTT.....",".....TNMNNT.....",".....TTTTTT.....","....TNNNNNNT....","....TMMNNNNT....","....TTNNNNTT....","...TTNTTTTNTT...","..TMMNNNNNNNNT..","..TNNTNNNNTNNT..","...THNNTTNNHT...",".....TTTTTT.....","................"]]},At=[{id:"vis-sapito-menta",category:"visitantes",name:"Sapito Menta",description:"Un compañero sereno que visita la orilla.",sprite:po,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"vis-sapito-dorado",category:"visitantes",name:"Sapito Cálido",description:"Trae un tono suave de sol a tu rincón.",sprite:mo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"vis-rana-lunita",category:"visitantes",name:"Rana Lunita",description:"Le gusta sentarse a mirar la luna en silencio.",sprite:To,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"mirar-luna"},{id:"vis-sapo-abuelo",category:"visitantes",name:"Sapo Mayor",description:"Duerme plácidamente sin apuro alguno.",sprite:uo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"dormir"},{id:"vis-sapito-bebe",category:"visitantes",name:"Sapito Pequeño",description:"Apenas chapotea cerca de las hojas.",sprite:So,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"nadar"},{id:"hongo-calido",category:"hongos",name:"Hongo Cálido",description:"Sombrero redondeado con tono de solcito.",sprite:fo,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"hongo-doble",category:"hongos",name:"Hongo Doble",description:"Dos compañeros creciendo pegaditos.",sprite:ho,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"hongo-crema",category:"hongos",name:"Honguito Crema",description:"Suave y claro como la luna llena.",sprite:vo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"hongo-musgoso",category:"hongos",name:"Hongo del Musgo",description:"Creció sobre una alfombra verde tierna.",sprite:go,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-juncos",category:"plantas",name:"Juncos del Estanque",description:"Se mecen suavemente con la brisa.",sprite:bo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"planta-helecho",category:"plantas",name:"Helecho Suave",description:"Hojas arqueadas que abrazan la tierra.",sprite:Co,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-flor-loto",category:"plantas",name:"Flor de Loto",description:"Se abre en el agua con calma absoluta.",sprite:xo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"planta-trebol",category:"plantas",name:"Trébol del Bosque",description:"Tres hojitas verdes para dar buena sombra.",sprite:yo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"planta-brote",category:"plantas",name:"Brotecito Tierno",description:"Recién asoma de la tierra húmeda.",sprite:Mo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"agua-nenufar-rosa",category:"agua",name:"Nenúfar Florecido",description:"Una florcita descansando sobre la hoja verde.",sprite:Eo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"agua-hojita-barco",category:"agua",name:"Hojita Barco",description:"Flota suave como un barquito de papel.",sprite:wo,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"quieto"},{id:"agua-ondas",category:"agua",name:"Ondas en el Agua",description:"Un círculo que se expande en silencio.",sprite:No,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"parpadear"},{id:"agua-piedra-rio",category:"agua",name:"Piedra de Arroyo",description:"Redondeada y suave por el agua fresca.",sprite:ko,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cielo-estrella",category:"cielo",name:"Estrella Mansa",description:"Titila despacio cuidando la noche.",sprite:Ao,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"parpadear"},{id:"cielo-nubecita",category:"cielo",name:"Nubecita Baja",description:"Pasa despacio como un algodón.",sprite:Ho,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"quieto"},{id:"cielo-trio-estrellas",category:"cielo",name:"Trío de Estrellas",description:"Tres luces que se acompañan en lo alto.",sprite:Ro,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"parpadear"},{id:"cielo-halo-luna",category:"cielo",name:"Halo de Luna",description:"Luz tenue que ilumina el estanque.",sprite:Go,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"quieto"},{id:"cosa-farol",category:"cositas",name:"Farol de Luciérnagas",description:"Luz cálida y mansa para la noche.",sprite:zo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"parpadear"},{id:"cosa-tronquito",category:"cositas",name:"Tronco Caído",description:"Un puente de madera tapizado de musgo.",sprite:Lo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cosa-cartelito",category:"cositas",name:"Cartelito de Madera",description:"Un rincón señalado con cariño.",sprite:jo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"},{id:"cosa-piedras-apiladas",category:"cositas",name:"Piedritas en Equilibrio",description:"Un pequeño monumento a la paciencia.",sprite:Bo,gridWidth:1,gridHeight:1,terrain:"ambos",behavior:"quieto"}],Po={id:"hongo-rojo-manchas",frames:[["................",".....TTTTTT.....","...TTRRCCRRTT...","..TRRCRRRRCRRT..",".TRRRRRCRRRRRRT.",".TRRCRRRRRRCRRT.",".TRRRRRRRRRRRRT.","..TTTTTTTTTTTT..",".....TCCCCT.....",".....TCCCCT.....",".....TCCCTT.....","....TTCCCCTT....","....TCCCCCCCT...","...GTTTTTTTTG...","..GGGGGGGGGGGG..","................"]]},qo={id:"planta-girasol",frames:[["....TT....TT....","...TYYT..TYYT...","..TYYYTYYTYYYT..","..TYYTTTTTTYYT..",".TYYTTTHHTTTYYT.","..YYTTHHHHTTYY..","..TYYTTTTTTYYT..","...TYYTYYTYYT...","....TT.TT.TT....",".......TB.......",".....TTBB.......","....TSSBBTT.....",".....TTBBSST....",".......BBTT.....","......GBBG......","................"]]},Io={id:"vis-patito",frames:[["................","................","......TTTT......",".....TYYYYT.....","....TYYTYYYT....","...THHYYYYYT....","....TTTYYYYT....",".....TYYYYYYTT..","....TYYYYYYYYYT.","...TYYYYYYCYYYT.","...TYYYYYYYYYT..","..AATTTTTTTTTAA.",".AAAAUUUUUUAAAA.","................","................","................"]]},Do={id:"planta-lavanda",frames:[[".......TT.......","......TPPT......","....TTNPPNTT....","...TPPTPPPTPT...","...TNNTPPTNNT...","....TTNPPNTT....",".....TPPPPT.....","......TPPT......",".......TB.......",".....TTBBTT.....","....TSSBBSTT....",".....TTBBTT.....","......GBBG......",".....GGBBGG.....","................","................"]]},Yo={id:"cielo-arcoiris",frames:[["................","................","....RRRRRRRR....","..RRRYYYYYYRRR..",".RRYYYYSSSSYYRR.",".RYYSSAAAAAASSR.","RYYSAAA..AAASYYR","RYSAA......AASRR","CCCA........ACCC","CCCC........CCCC",".CC..........CC.","................","................","................","................","................"]]},Vo={id:"cosa-regadera",frames:[["................","................",".......TTTT.....","......TAAAAT....",".TT...TA..AT....","TAAT..TTTTTTT...",".TAAT.TAAAAAT...","..TAATTAAAATUT..","...TAAAUUUUUTUT.","....TAAUUUUUTUT.","....TAAUUUUUTT..","....TAAUUUUUT...","....TTTTTTTTT...","................","................","................"]]};At.push({id:"hongo-rojo-manchas",category:"hongos",name:"Hongo Rojito",description:"Sombrero rojo con lunares crema, clásico del bosque.",sprite:Po,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"planta-girasol",category:"plantas",name:"Girasol Alegre",description:"Mira hacia la luz y regala un poquito de sol.",sprite:qo,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"vis-patito",category:"visitantes",name:"Patito de Estanque",description:"Flota tranquilo haciendo compañía en el agua.",sprite:Io,gridWidth:1,gridHeight:1,terrain:"agua",behavior:"parpadear"},{id:"planta-lavanda",category:"plantas",name:"Lavanda Dulce",description:"Espigas suaves con aroma de calma.",sprite:Do,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"},{id:"cielo-arcoiris",category:"cielo",name:"Arcoíris Suave",description:"Un arco de colores tranquilos después de la lluvia.",sprite:Yo,gridWidth:1,gridHeight:1,terrain:"cielo",behavior:"quieto"},{id:"cosa-regadera",category:"cositas",name:"Regadera Menta",description:"Lista para cuidar cada brote sin apuro.",sprite:Vo,gridWidth:1,gridHeight:1,terrain:"tierra",behavior:"quieto"});const xt=new Map(At.map(t=>[t.id,t]));function _o(t,e,a,r=Math.random){if(t.lastGiftDate===e)return{gift:null,newObtainedIds:[...t.obtainedIds],giftedToday:!0};const n=a.filter(c=>!t.obtainedIds.includes(c.id));if(n.length===0)return{gift:null,newObtainedIds:[...t.obtainedIds],giftedToday:!1};const i=Math.floor(r()*n.length),d=n[i];return{gift:d,newObtainedIds:[...t.obtainedIds,d.id],giftedToday:!1}}const Pt=8,qt=7;function Sa(t,e){return e===0?"cielo":e===1||e===5||e===6?"tierra":"agua"}function It(t,e){return t==="cielo"?e==="cielo":t==="ambos"?e==="tierra"||e==="agua":t===e}function Oo(t,e,a=1,r=1){return!(t<0||e<0||t+a>Pt||e+r>qt)}function Uo(t,e,a,r,n){if(!Oo(a,r,e.gridWidth,e.gridHeight))return!1;for(let i=0;i<e.gridHeight;i++)for(let d=0;d<e.gridWidth;d++){const c=Sa(a+d,r+i);if(!It(e.terrain,c))return!1}for(const i of t)if(i.x===a&&i.y===r)return!1;return!0}function Wo(t,e,a,r){if(!Uo(t,e,a,r))return t;const n={id:`placed_${e.id}_${Date.now()}_${Math.floor(Math.random()*1e3)}`,catalogId:e.id,x:a,y:r};return[...t,n]}function $o(t,e){return t.filter(a=>a.id!==e)}const fa="roro_setting_sound",ha="roro_setting_vibration";let Ht=null;function Fo(){if(typeof window>"u")return null;try{if(!Ht){const t=window.AudioContext||window.webkitAudioContext;t&&(Ht=new t)}return Ht}catch{return null}}function va(){try{return typeof window>"u"||!window.localStorage?!1:window.localStorage.getItem(fa)==="true"}catch{return!1}}function Jo(t){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(fa,t?"true":"false")}catch{}}function ga(){try{return typeof window>"u"||!window.localStorage?!1:window.localStorage.getItem(ha)==="true"}catch{return!1}}function Xo(t){try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(ha,t?"true":"false")}catch{}}function Dt(){if(va())try{const t=Fo();if(!t)return;t.state==="suspended"&&t.resume().catch(()=>{});const e=t.currentTime,a=1.4,r=t.createGain();r.gain.setValueAtTime(.001,e),r.gain.linearRampToValueAtTime(.12,e+.04),r.gain.exponentialRampToValueAtTime(1e-4,e+a),r.connect(t.destination);const n=t.createOscillator();n.type="sine",n.frequency.setValueAtTime(528,e),n.connect(r);const i=t.createOscillator();i.type="sine",i.frequency.setValueAtTime(1056,e);const d=t.createGain();d.gain.setValueAtTime(.03,e),d.gain.exponentialRampToValueAtTime(1e-4,e+a*.8),i.connect(d),d.connect(r),n.start(e),i.start(e),n.stop(e+a),i.stop(e+a)}catch{}}function Qo(t=40){if(ga())try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(t)}catch{}}function Mt(){Dt(),Qo(40)}const Ko={id:"outfit-jardinera-girasol",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".........TPP........PPT.........",".........TPPT......TPPT.........","........TPCTTTTTTTTTTCPT........",".......TPPPPPCHHHHCPPPPPT.......",".......TPPPPCHTTTTHCPPPPT.......",".......TPPPPPCHTTHCPPPPPT.......",".......TPPPPPPCHHCPPPPPPT.......","......TPPPPPPPPBBPPPPPPPPT......","......TTPPPPPPPBBPPPPPPPTT......","......TNNNNNNTTTTTTNNNNNNT......","................................","................................","................................","................................"]]},Zo={id:"outfit-hongo-rojo-cabeza",frames:[["..........TTTTTTTTTTTT..........","........TTRRRCCRRRRCCRTT........",".......TRRCCRRRRRRCCRRRRT.......","......TRRRRRRRRRCCRRRRRRRT......","......TTTTTTTTTTTTTTTTTTTT......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},en={id:"outfit-vincha-girasol",frames:[["..................TTTT..........",".................TYYYYT.........",".........TTTTTTTTYYTTYYT........",".......TTBBBBBBBBYYTTYYT........","......TBGGGGGGGGGTYYYYT.........","......TTTTTTTTTTTT.TTT..........","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},tn={id:"outfit-remera-hongo",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","........TTTT........TTTT........",".......TCCCCTTTTTTTTCCCCT.......","......TCCCCCCCCCCCCCCCCCCT......",".....TCCCCCCCTTTTTTCCCCCCCT.....",".....TCCCCCCTRCRRCRTCCCCCCT.....",".....TCCCCCCTRRRRRRTCCCCCCT.....","......TCCCCCCTTTTTTCCCCCCT......","......TCCCCCCTCHHCTCCCCCCT......",".....TCCCCCCCTTTTTTCCCCCCCT.....","......TTTTTTTTTTTTTTTTTTTT......","................................","................................","................................","................................"]]},an={id:"outfit-piloto-lluvia",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".......TTTTTTTTTTTTTTTTTT.......","......TYYYYYYTTTTTTYYYYYYT......",".....TYYYYYYYYTYYYYYYYYYYYT.....",".....TYYYYYYYCTYYYYYYYYYYYT.....","......TTYYYYYYTYYYYYYYYYTT......",".......TYYYYYCTYYYYYYYYYT.......",".......TYYYYYYTYYYYYYYYYT.......","......TYYYYYYCTYYYYYYYYYYT......",".....TYYYYYYYYTYYYYYYYYYYYT.....","......TTTTTTTTTTTTTTTTTTTT......","................................","................................","................................","................................"]]},on={id:"outfit-lentes-corazon",frames:[["................................","................................","................................","................................","................................","................................","................................","................................",".....RRR..RRR......RRR..RRR.....","....RCRRRRCRRR....RCRRRRCRRR....","....RRRRRRRRRRTTTTTRRRRRRRRR....",".....RRRRRRRR......RRRRRRRR.....","......RRRRRR........RRRRRR......",".......RRRR..........RRRR.......","........RR............RR........","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},nn={id:"outfit-medias-rayas",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","......TTTTTT........TTTTTT......",".....TRRRRRRT......TRRRRRRT.....",".....TCCCCCCCT....TCCCCCCCT.....","......TTTTTTT......TTTTTTT......","................................"]]},rn={id:"outfit-bufanda",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTTTTTTTTTTTTTTTT.....","....THHHCCCHHHHCCCHHHHCCCHHT....","....THHCCCCHHHHCCCCHHHCCCCHT....",".....TTTTTTTTTTTTHHCCTTTTTT.....",".................THHCT..........",".................TCHHT..........",".................THHCT..........",".................TCTCT..........","..................T.T...........","................................","................................","................................","................................","................................","................................"]]},sn={id:"outfit-delantal-jardin",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","..........TAA......AAT..........","..........TANT....TNAT..........",".........TTNNTTTTTTNNTT.........",".........TAAAAAAAAAAAAT.........",".........TAAATTTTTTAAAT.........",".........TAAAT.CH.TAAAT.........",".........TAAAT.TT.TAAAT.........","........TTNNNNTTTTNNNNTT........",".......TTNNNNNNNNNNNNNNTT.......","........TTTTTTTTTTTTTTTT........","................................","................................","................................","................................"]]},cn={id:"outfit-lentes-redondos",frames:[["................................","................................","................................","................................","................................","................................","................................",".......TTTTT........TTTTT.......","......T.....T......T.....T......",".....T.A.....T....T.A.....T.....","....TT.......TTTTTT.......TT....",".....T.......T....T.......T.....","......T.....T......T.....T......",".......TTTTT........TTTTT.......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},ln={id:"outfit-lentes-cuadrados",frames:[["................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTT......TTTTTTTT.....",".....TB....CT......TB....CT.....","....TTB.....BBBBBBBB.....BTT....",".....TB.....T......T.....BT.....",".....TB.....T......T.....BT.....",".....TTTTTTTT......TTTTTTTT.....","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},dn={id:"outfit-lentes-sol",frames:[["................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTTT......TTTTTTTT.....",".....TPPPAPPT......TPPPAPPT.....","....TTPAPPTTTTTTTTTTTTPAPPTT....",".....TPPPPTTT......TTTPPPPT.....","......TTTTTT........TTTTTT......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},pn={id:"outfit-peinado-cubata",frames:[["...........TTTTTTTTTT...........",".........TTPPTTTTTTPPTT.........","........TPPTTTTTTTTTTPPT........","........TTHHHHHHHHHHHHTT........",".........TTCCHHHHCCHCTT.........","........TTTPTTTTTTTTPTTT........","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},mn={id:"outfit-gorrito-hongo",frames:[["..........TTTTTTTTTTTT..........","........TTHHHCCHHHHCCHTT........",".......THHCCHHHHHHCCHHHHT.......","......THHHHHHHHHHCCHHHHHHT......","......TTTTTTTTTTTTTTTTTTTT......","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Tn={id:"outfit-brote-flor",frames:[[".............TTHHT..............","............THHCCHT.............",".............TTHHT..TTT.........","..........TTTTTBT..TSSBT........",".........TSSBBTTBTTBBTT.........","..........TTTTTTTTTT............","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},un={id:"outfit-sombrero-sol",frames:[["..........TTTTTTTTTTTT..........",".........TCCCCCCCCCCCCT.........",".........THHHHHHHHHHHHT.........","....TTTTTTTTTTTTTTTTTTTTTTTT....","...TCCCCCCCCCCCCCCCCCCCCCCCCT...","....TTTTTTTTTTTTTTTTTTTTTTTT....","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................"]]},Sn={id:"outfit-botas-lluvia",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTT........TTTTTTT.....",".....TCCCCCT........TCCCCCT.....","....TTUUUUUTT......TTUUUUUTT....","....TPPPPPPPTT....TTPPPPPPPT....",".....TTTTTTTT......TTTTTTTT.....","................................"]]},fn={id:"outfit-pantuflas",frames:[["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................",".....TTTTTTT........TTTTTTT.....","....TCCHHHCCT......TCCHHHCCT....","....THHHHHHHT......THHHHHHHT....",".....TTTTTTT........TTTTTTT.....","................................"]]},hn=[{slot:"cabeza",label:"Cabeza"},{slot:"ojos",label:"Lentes"},{slot:"cuerpo",label:"Ropita"},{slot:"patitas",label:"Patitas"}],ba=[{id:"peinado-cubata",name:"Peinado de cubata",slot:"cabeza",description:"Rodete alto bien recogido con colita cálida.",sprite:pn},{id:"gorrito-hongo",name:"Gorrito de hongo",slot:"cabeza",description:"Boina suave de honguito con lunares crema.",sprite:mn},{id:"brote-flor",name:"Brote con flor",slot:"cabeza",description:"Una hojita fresca con florcita arriba.",sprite:Tn},{id:"sombrero-sol",name:"Sombrero de sol",slot:"cabeza",description:"Sombrerito de ala ancha con cinta cálida.",sprite:un},{id:"hongo-rojo-cabeza",name:"Hongo rojo",slot:"cabeza",description:"Sombrerito de hongo rojo con manchas blancas.",sprite:Zo},{id:"vincha-girasol",name:"Vincha de girasol",slot:"cabeza",description:"Vincha verde con un girasol alegre al costado.",sprite:en},{id:"lentes-redondos",name:"Lentes redondos",slot:"ojos",description:"Anteojos redondos con cristal claro.",sprite:cn},{id:"lentes-cuadrados",name:"Lentes de lectura",slot:"ojos",description:"Anteojos rectangulares marco bosque.",sprite:ln},{id:"lentes-sol",name:"Lentes de sol",slot:"ojos",description:"Gafas oscuras con brillito para los días de sol.",sprite:dn},{id:"lentes-corazon",name:"Lentes corazón",slot:"ojos",description:"Anteojos rojos en forma de corazón.",sprite:on},{id:"jardinera-girasol",name:"Jardinera con girasol",slot:"cuerpo",description:"Jardinera azul con un girasol en el pecho.",sprite:Ko},{id:"bufanda-tejida",name:"Bufanda tejida",slot:"cuerpo",description:"Bufanda cálida y suave para los días frescos.",sprite:rn},{id:"delantal-jardin",name:"Delantal de sala",slot:"cuerpo",description:"Delantal celeste con bolsillito y flor.",sprite:sn},{id:"remera-hongo",name:"Remera de hongo",slot:"cuerpo",description:"Remera clara con un honguito rojo estampado.",sprite:tn},{id:"piloto-lluvia",name:"Piloto de lluvia",slot:"cuerpo",description:"Impermeable amarillo para los días nublados.",sprite:an},{id:"botas-lluvia",name:"Botas de lluvia",slot:"patitas",description:"Botitas de goma turquesa para chapotear.",sprite:Sn},{id:"pantuflas-calidas",name:"Pantuflas cálidas",slot:"patitas",description:"Pantuflas suaves y calentitas para descansar.",sprite:fn},{id:"medias-rayas",name:"Medias a rayas",slot:"patitas",description:"Medias rayadas rojas y crema bien abrigadas.",sprite:nn}],Ca=new Map(ba.map(t=>[t.id,t]));function vn(t,e){const a={...t??{}},r=Ca.get(e);return r&&(a[r.slot]===r.id?a[r.slot]=null:a[r.slot]=r.id),a}function gn(t,e){const a={...t??{}};return a[e]=null,a}function bn(t){if(!t)return[];const e=["patitas","cuerpo","ojos","cabeza"],a=[];for(const r of e){const n=t[r];if(n){const i=Ca.get(n);i&&a.push(i)}}return a}const Cn=[{id:"jardin-grande-v3",emoji:"🌿",title:"Un jardín más grande",description:"Ampliamos el jardín con más espacio para decorar, más detalles en el estanque y nuevas cositas y ropita para tu sapito.",dismissLabel:"¡Qué lindo!"},{id:"wardrobe-v2",emoji:"🍄",title:"Más ropita para tu sapito",description:"Sumamos sombrero de hongo rojo, remera de honguito, vincha de girasol, piloto de lluvia, lentes corazón y medias a rayas.",dismissLabel:"¡Qué lindo!",actionLabel:"Ir a vestirlo",actionRoute:"#/jardin"},{id:"jardin-novedades-v2",emoji:"🌻",title:"Más espacio y cosas lindas",description:"Tu jardín ahora tiene más lugares para decorar y sumamos girasol, hongo rojo con manchas blancas, patito, lavanda, arcoíris y regadera.",dismissLabel:"¡Qué lindo!"},{id:"wardrobe-v1",emoji:"👕",title:"Ropita para tu sapito",description:'Tu sapo ahora puede usar jardinera, bufanda, lentes, botas y más. Tocá "Vestir" en el jardín para elegir su look.',dismissLabel:"¡Qué bueno!",actionLabel:"Ir a vestirlo",actionRoute:"#/jardin"}],xa="roro_seen_news_";function xn(){for(const t of Cn)try{if(localStorage.getItem(xa+t.id)!=="true")return t}catch{return null}return null}function Zt(t){try{localStorage.setItem(xa+t,"true")}catch{}}function yn(t){t.innerHTML="";let e=Le();const a=wt();let n=window.location.hash.includes("modo=acomodar"),i=!1,d="cabeza",c=null;if(n){const b=window.location.hash.match(/item=([^&]+)/);b&&b[1]&&(c=b[1])}let T="tranquila";const l=Nt();if(l.success&&l.data&&l.data.length>0){for(const b of l.data)if((b.type==="checkin"||b.type==="diario")&&"mood"in b.data&&b.data.mood){T=b.data.mood;break}}const S=l.success&&l.data?l.data.some(b=>b.date===a):!1;let m=null;if(S&&e.lastGiftDate!==a){const b=_o({obtainedIds:e.obtainedItemIds,lastGiftDate:e.lastGiftDate},a,At);b.gift&&(m=b.gift)}const h=co(new Date,e.hemisphere),E="roro_pc_view_mode",M=typeof window<"u"&&window.innerWidth>=601;let u=!1;try{const b=localStorage.getItem(E);b!==null?u=b==="true":u=M}catch{u=M}const p=document.createElement("section");p.className="jardin-screen",u&&(p.classList.add("jardin-pc-mode"),t.classList.add("container-jardin-pc")),p.setAttribute("role","main"),p.setAttribute("aria-label",o.jardin.title);const v=document.createElement("style");v.textContent=`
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
        ${h.skyColors.top} 0%,
        ${h.skyColors.bottom} 55%,
        ${h.foliageColor} 100%
      );
      overflow-y: auto;
      position: relative;
    }

    @media (max-width: 600px) {
      .jardin-screen {
        height: calc(100dvh - env(safe-area-inset-top, 0px) - env(safe-area-inset-bottom, 0px));
        max-height: 100dvh;
        overflow: hidden;
        padding: var(--space-xs) var(--space-sm) var(--space-sm);
      }

      .jardin-screen .stage-wrapper {
        flex: 1 1 auto;
        min-height: 0;
        justify-content: center;
        margin: 4px 0;
      }

      .jardin-screen .canvas-container {
        width: min(100%, 344px);
        height: auto;
        max-height: 100%;
        aspect-ratio: 160 / 135;
      }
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
      font-size: 9.5px;
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      padding: 4px 2px;
      min-height: 40px;
      cursor: pointer;
      line-height: 1.15;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      text-align: center;
      box-sizing: border-box;
      transition: transform var(--transition-fast), opacity var(--transition-fast);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
      flex: 1 1 0;
      min-width: 0;
    }

    .nav-btn.nav-btn-icon {
      flex: 1 1 0;
      min-width: 40px;
      max-width: 52px;
      min-height: 44px;
      padding: 6px;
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
      max-width: 344px;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin: var(--space-xs) 0;
    }

    .canvas-container {
      position: relative;
      width: 320px;
      height: 270px;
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
      max-width: 680px;
      width: 100%;
      min-height: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      margin: var(--space-xs) 0;
    }

    .jardin-screen.jardin-pc-mode .canvas-container {
      /* Crece para llenar el espacio disponible manteniendo proporción 160:135 */
      width: 100%;
      max-width: 680px;
      height: auto;
      aspect-ratio: 160 / 135;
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
      font-size: 13px;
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
      width: 100%;
      height: 100%;
      display: grid;
      grid-template-columns: repeat(8, minmax(0, 1fr));
      grid-template-rows: repeat(7, minmax(0, 1fr));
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
      min-height: 0;
      min-width: 0;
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
      min-width: 0;
      padding: 4px 4px;
      font-family: var(--font-ui);
      font-size: 11px;
      font-weight: 600;
      color: var(--color-tinta);
      background-color: var(--color-menta);
      border: 1.5px solid var(--color-bosque);
      border-radius: var(--border-radius-sm);
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 3px;
      overflow: hidden;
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
      font-size: 12px;
      font-weight: 600;
      color: var(--color-crema);
      background-color: var(--color-bosque);
      border: 2px solid var(--color-tinta);
      border-radius: var(--border-radius-md);
      padding: var(--space-xs) 6px;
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
  `,document.head.appendChild(v);const g=document.createElement("nav");g.className="jardin-nav",g.setAttribute("aria-label","Navegación del jardín");const f=document.createElement("button");f.className="nav-btn nav-btn-icon",f.appendChild(ne("arrowLeft",{size:15})),f.title="Volver al inicio",f.setAttribute("aria-label","Volver al inicio"),f.addEventListener("click",()=>{window.location.hash="#/"});const C=document.createElement("button");C.className="nav-btn nav-btn-icon",C.appendChild(ne("heart",{size:15})),C.title=o.jardin.coleccionBtn,C.setAttribute("aria-label","Ver mi colección"),C.addEventListener("click",()=>{window.location.hash="#/micoleccion"});const y=document.createElement("button");y.className=`nav-btn nav-btn-icon ${n?"active":""}`,y.appendChild(ne("rotate",{size:15})),y.title=o.jardin.decorarBtn,y.setAttribute("aria-label","Acomodar elementos"),y.addEventListener("click",()=>{n=!n,n&&(i=!1),de()});const k=document.createElement("button");k.className="nav-btn nav-btn-icon",k.appendChild(ne("shirt",{size:15})),k.title=o.jardin.vestirBtn,k.setAttribute("aria-label","Vestir al sapo"),k.addEventListener("click",()=>{i=!i,i&&(n=!1),de()});const w=document.createElement("button");if(w.className="nav-btn nav-btn-icon",w.appendChild(ne("gear",{size:15})),w.title=o.jardin.ajustesBtn,w.setAttribute("aria-label","Ajustes"),w.addEventListener("click",()=>{window.location.hash="#/ajustes"}),g.appendChild(f),g.appendChild(C),g.appendChild(y),g.appendChild(k),e.showWeekInGarden!==!1){const b=document.createElement("button");b.className="nav-btn nav-btn-icon",b.appendChild(ne("bookOpen",{size:15})),b.title=o.jardin.semanaBtn,b.setAttribute("aria-label","Ver resumen de mi semana"),b.addEventListener("click",()=>{window.location.hash="#/semana"}),g.appendChild(b)}g.appendChild(w);const A=document.createElement("header");A.className="jardin-header";const H=document.createElement("h1");if(H.className="jardin-title",H.textContent=o.jardin.title,A.appendChild(H),e.frogName){const b=document.createElement("span");b.className="frog-name-badge",b.textContent=`Sapo: ${e.frogName}`,A.appendChild(b)}const G=document.createElement("p");G.className="jardin-world-hint",G.textContent=h.label,A.appendChild(G);const R=document.createElement("div");R.className="stage-wrapper";const x=document.createElement("div");x.className="canvas-container";const Y=160,F=135,{canvas:P,ctx:s}=Oe(Y*2,F*2);P.className="stage-canvas",P.style.width="",P.style.height="",x.appendChild(P);let L=null,J=null,le=0,W=null,Ae=0;const ve=()=>{const b=performance.now();if(b-Ae<250)return;Ae=b,Dt(),le=-10,W&&clearTimeout(W),W=setTimeout(()=>{le=0},280),J&&(clearTimeout(J),J=null),L&&(L.remove(),L=null);const N=o.jardin.frogTap[Math.floor(Math.random()*o.jardin.frogTap.length)];L=document.createElement("div"),L.className="frog-speech-bubble",L.textContent=N,L.title="Tocá para cerrar";const q=Date.now();L.addEventListener("click",z=>{z.stopPropagation(),!(Date.now()-q<600)&&(J&&(clearTimeout(J),J=null),L==null||L.remove(),L=null)}),x.appendChild(L),J=setTimeout(()=>{L==null||L.remove(),L=null,J=null},6e3)};x.addEventListener("click",b=>{if(n)return;const N=x.getBoundingClientRect(),q=b.clientX-N.left,z=b.clientY-N.top,I=Y*2/N.width,j=F*2/N.height,D=q*I,O=z*j;Math.hypot(D-Y,O-155)<55&&ve()}),x.addEventListener("mousemove",b=>{if(n)return;const N=x.getBoundingClientRect(),q=b.clientX-N.left,z=b.clientY-N.top,I=Y*2/N.width,j=F*2/N.height,D=q*I,O=z*j;Math.hypot(D-Y,O-155)<55?(x.style.cursor="pointer",x.title=e.frogName?`Tu sapo ${e.frogName} (clic o barra espaciadora)`:"Tu sapo (clic o barra espaciadora)"):(x.style.cursor="default",x.title="")}),x.addEventListener("mouseleave",()=>{x.style.cursor="default",x.title=""});const ue=ft[T]??ia,ge=ce(ue),He=ce(sa),ee=ce(ca),ie=new Map,$=()=>{ie.clear();for(const b of e.placedDecorations){const N=xt.get(b.catalogId);N&&ie.set(b.id,ce(N.sprite))}};$();let X=null,xe=0;const Se=1e3/30;let ye=!0;const it=window.matchMedia("(prefers-reduced-motion: reduce)").matches,Re=e.gardenAnimationsEnabled&&!it,De=b=>{const N=Y*2,q=F*2;s.fillStyle=h.skyColors.top,s.fillRect(0,0,N,38),s.fillStyle=h.skyColors.bottom,s.fillRect(0,38,N,18);for(let B=0;B<N;B+=4)s.fillRect(B+(B%8===0?0:2),36,2,2);if(h.isNight){re(s,ee,248,8,2);const B=b*.003,Te=[{x:26,y:12,s:2,phase:0},{x:64,y:22,s:1,phase:1.2},{x:106,y:14,s:2,phase:2.4},{x:148,y:9,s:1,phase:3.6},{x:186,y:24,s:2,phase:.8},{x:222,y:16,s:1,phase:2.1},{x:294,y:18,s:2,phase:4.8}];for(const Q of Te){const Ee=Math.sin(B+Q.phase);s.fillStyle=Ee>.3?U.crema:U.azulNiebla,s.fillRect(Q.x,Q.y,Q.s,Q.s),Q.s>1&&Ee>.7&&(s.fillRect(Q.x-1,Q.y,1,1),s.fillRect(Q.x+Q.s,Q.y,1,1))}Re&&(s.fillStyle=U.sol,s.fillRect(48+Math.sin(B*.7)*6,48+Math.cos(B)*3,2,2),s.fillRect(216+Math.cos(B*.6)*7,50+Math.sin(B*1.1)*3,2,2),s.fillRect(284+Math.sin(B*.8+1)*5,44+Math.cos(B*.9)*3,2,2))}else s.fillStyle=h.skyColors.bottom===U.azulNiebla?U.crema:U.menta,s.fillRect(28,16,22,6),s.fillRect(33,12,12,4),s.fillRect(142,14,18,5),s.fillRect(146,11,10,3),s.fillRect(236,20,26,6),s.fillRect(242,16,14,4),s.fillStyle=U.bosque,s.fillRect(92,18,2,1),s.fillRect(94,19,2,1),s.fillRect(96,18,2,1),s.fillRect(204,12,2,1),s.fillRect(206,13,2,1),s.fillRect(208,12,2,1);s.fillStyle=U.bosque,s.fillRect(0,52,N,4);for(let B=0;B<N;B+=18)s.fillRect(B+2,47,14,7),s.fillRect(B+4,44,10,4);s.fillStyle=U.musgo;for(let B=0;B<N;B+=36)s.fillRect(B+6,46,6,3),s.fillRect(B+24,48,5,2);s.fillStyle=h.foliageColor,s.fillRect(0,54,N,38),s.fillStyle=U.crema,s.fillRect(24,62,2,2),s.fillRect(96,68,2,2),s.fillRect(180,60,2,2),s.fillRect(256,64,2,2),s.fillRect(298,60,2,2),s.fillStyle=U.sol,s.fillRect(58,66,2,2),s.fillRect(138,58,2,2),s.fillRect(220,70,2,2),s.fillStyle=U.acento,s.fillRect(40,70,2,2),s.fillRect(274,68,2,2),s.fillStyle=U.azulNiebla,s.fillRect(42,76,6,3),s.fillRect(44,74,4,2),s.fillRect(164,72,8,4),s.fillRect(166,70,5,2),s.fillRect(284,76,6,3),s.fillStyle=U.musgo,s.fillRect(74,78,4,6),s.fillRect(72,78,8,3),s.fillStyle=U.crema,s.fillRect(74,76,4,2),s.fillRect(204,74,4,6),s.fillRect(202,74,8,3),s.fillStyle=U.acento,s.fillRect(204,72,4,2),s.fillStyle=U.bosque,s.beginPath(),s.ellipse(Y,144,150,54,0,0,Math.PI*2),s.fill(),s.fillStyle=U.musgo,s.beginPath(),s.ellipse(Y,144,147,51,0,0,Math.PI*2),s.fill(),s.fillStyle=h.waterColor,s.beginPath(),s.ellipse(Y,144,143,48,0,0,Math.PI*2),s.fill();const z=b*.002;s.fillStyle=U.turquesa,s.fillRect(42+Math.sin(z)*4,122,24,2),s.fillRect(194+Math.sin(z+1)*5,128,28,2),s.fillRect(62+Math.sin(z+2)*4,156,20,2),s.fillRect(216+Math.sin(z+3)*5,162,26,2),s.fillStyle=U.celesteAgua,s.fillRect(98+Math.cos(z)*3,114,18,1),s.fillRect(160+Math.cos(z+2)*3,170,22,1),s.fillRect(116+Math.sin(z+.5)*3,138,14,1),s.fillRect(242+Math.cos(z+1.5)*3,146,16,1),s.fillStyle=U.crema,s.fillRect(80,126,2,1),s.fillRect(230,136,2,1),s.strokeStyle=U.turquesa,s.lineWidth=1,s.beginPath(),s.ellipse(Y,178,38+Math.sin(z*1.5)*2,10,0,0,Math.PI*2),s.stroke();const I=Math.sin(z*.8)*1;s.fillStyle=U.bosque,s.fillRect(26+I,112,2,24),s.fillRect(38+I,116,2,20),s.fillRect(280-I,114,2,22),s.fillRect(294-I,110,2,26),s.fillStyle=U.acento,s.fillRect(25+I,110,4,5),s.fillRect(293-I,108,4,5),s.fillStyle=U.salvia,s.fillRect(36+I,114,6,4),s.fillRect(278-I,112,6,4),s.fillStyle=h.foliageColor,s.fillRect(0,194,N,q-194),s.fillStyle=U.musgo,s.fillRect(14,214,34,8),s.fillRect(18,212,24,4),s.fillRect(252,224,42,10),s.fillRect(258,222,28,4),s.fillRect(128,244,46,8),s.fillStyle=U.bosque;for(let B=0;B<N;B+=8)s.fillRect(B+2,192,3,4),s.fillRect(B+4,190,2,4);s.fillStyle=U.salvia;for(let B=0;B<N;B+=12)s.fillRect(B+1,193,2,3);const j=[{x:56,y:208},{x:188,y:204},{x:244,y:248},{x:88,y:250}];for(const B of j)s.fillStyle=U.crema,s.fillRect(B.x-1,B.y,3,1),s.fillRect(B.x,B.y-1,1,3),s.fillStyle=U.sol,s.fillRect(B.x,B.y,1,1);s.fillStyle=U.acento,s.fillRect(30,228,2,2),s.fillRect(146,218,2,2),s.fillRect(216,214,2,2),s.fillRect(288,206,2,2),s.fillRect(172,256,2,2),s.fillStyle=U.azulNiebla,s.fillRect(16,248,8,4),s.fillRect(18,246,5,2),s.fillRect(286,250,9,4),s.fillRect(288,248,5,2),s.fillRect(106,232,6,3),s.fillRect(108,230,4,2),s.fillStyle=U.tinta,s.fillRect(16,252,8,1),s.fillRect(286,254,9,1),s.fillRect(106,235,6,1);const D=N/Pt,O=q/qt;for(const B of e.placedDecorations){const Te=ie.get(B.id);if(Te){Re&&jt(Te,b);const Q=Math.round(B.x*D+(D-32)/2),Ee=Math.round(B.y*O+(O-32)/2);re(s,Te,Q,Ee,2)}}const _=Math.round(Y-28),ae=Math.round(4*O+(O-24)/2);re(s,He,_,ae,2),Re&&jt(ge,b);const nt=_-4,_e=ae-44+le;re(s,ge,nt,_e,2);const tt=bn(e.frogOutfit);for(const B of tt)re(s,ce(B.sprite),nt,_e,2)},Ye=b=>{if(!ye)return;const N=b-xe;N>Se&&(xe=b-N%Se,De(b)),Re&&(X=requestAnimationFrame(Ye))};De(performance.now()),Re&&(X=requestAnimationFrame(Ye));const Ue=()=>{ye=!document.hidden,ye&&Re?(xe=performance.now(),X=requestAnimationFrame(Ye)):X&&cancelAnimationFrame(X)};document.addEventListener("visibilitychange",Ue);const Ge=document.createElement("div");Ge.className="decor-grid-overlay",Ge.style.display=n?"grid":"none";const te=document.createElement("div");te.className="acomodar-panel",te.style.display=n?"flex":"none";const Me=()=>{Ge.innerHTML="";const b=c?xt.get(c):null;for(let N=0;N<qt;N++)for(let q=0;q<Pt;q++){const z=document.createElement("button");z.className="grid-cell-btn";const I=Sa(q,N);if(z.title=`Fila ${N+1}, Columna ${q+1} (${I})`,q===3&&N===4){z.classList.add("center-frog"),z.disabled=!0,z.title="Lugar del sapo",z.innerHTML='<span style="font-size: 14px; opacity: 0.85;" aria-hidden="true">🐸</span>',Ge.appendChild(z);continue}const j=e.placedDecorations.find(D=>D.x===q&&D.y===N);if(j){const D=xt.get(j.catalogId);z.title=`${(D==null?void 0:D.name)||"Objeto"} (tocá para guardar en la colección)`,z.innerHTML='<span class="cell-placed-badge" title="Tocá para guardar">✓</span>',z.addEventListener("click",()=>{e={...e,placedDecorations:$o(e.placedDecorations,j.id)},Z(e),$(),Me(),ze(),De(performance.now())})}else b&&(It(b.terrain,I)?(z.classList.add("cell-compatible"),z.title=`Colocar ${b.name} acá (${I})`):z.classList.add("cell-incompatible")),z.addEventListener("click",()=>{if(!c)return;const D=xt.get(c);if(!D)return;if(!It(D.terrain,I)){const _=te.querySelector(".acomodar-hint");_&&(_.textContent=`🌱 ${D.name} prefiere terreno de ${D.terrain}.`,_.style.color="var(--color-acento)",setTimeout(()=>{_.textContent="Tocá un casillero compatible para colocar:",_.style.color="var(--color-bosque)"},2500));return}const O=Wo(e.placedDecorations,D,q,N);e={...e,placedDecorations:O},Z(e),$(),c=null,Me(),ze(),De(performance.now())});Ge.appendChild(z)}},ze=()=>{te.innerHTML="";const b=document.createElement("span");b.className="acomodar-hint",b.style.cssText="font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;",b.textContent=c?"Tocá un casillero iluminado para colocar:":o.jardin.gridHint,te.appendChild(b);const N=document.createElement("div");N.className="acomodar-items-row";const q=new Set(e.placedDecorations.map(j=>j.catalogId)),z=e.obtainedItemIds.map(j=>xt.get(j)).filter(j=>!!j&&!q.has(j.id));if(z.length===0){const j=document.createElement("span");j.style.cssText="font-family: var(--font-ui); font-size: var(--font-size-xs); color: var(--color-tinta);",j.textContent="No tenés más objetos libres. Tocá uno colocado con ✓ para guardarlo.",N.appendChild(j)}else for(const j of z){const D=document.createElement("button");D.className=`acomodar-item-thumb ${c===j.id?"selected":""}`,D.title=`${j.name} (${j.terrain})`;const{canvas:O,ctx:_}=Oe(32,32),ae=ce(j.sprite);re(_,ae,0,0,2),D.appendChild(O),D.addEventListener("click",()=>{c=c===j.id?null:j.id,Me(),ze()}),N.appendChild(D)}te.appendChild(N);const I=document.createElement("button");I.className="action-btn",I.style.cssText="padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);",I.textContent=o.jardin.gridDoneBtn,I.addEventListener("click",()=>{n=!1,de()}),te.appendChild(I)},be=document.createElement("div");be.className="vestir-panel",be.style.display="none";const je=(b=!0)=>{var tt,B;const N=be.querySelector(".vestir-items-row"),q=b&&N?N.scrollLeft:0;be.innerHTML="";const z=document.createElement("span");z.style.cssText="font-family: var(--font-pixel); font-size: 0.5625rem; color: var(--color-bosque); line-height: 1.4;",z.textContent=o.jardin.wardrobeHint,be.appendChild(z);const I=document.createElement("div");I.className="vestir-tabs";for(const{slot:Te,label:Q}of hn){const Ee=document.createElement("button");Ee.type="button",Ee.className=`vestir-tab ${d===Te?"active":""}`;const Qe=!!((tt=e.frogOutfit)!=null&&tt[Te]);Ee.textContent=Qe?`${Q} ✓`:Q,Ee.addEventListener("click",()=>{d=Te,je(!1)}),I.appendChild(Ee)}be.appendChild(I);const j=document.createElement("div");j.className="vestir-items-row";const D=((B=e.frogOutfit)==null?void 0:B[d])??null,O=document.createElement("button");O.type="button",O.className=`vestir-item-btn ${D?"":"selected"}`,O.title="Quitar prenda de esta categoría";const _=document.createElement("span");_.style.cssText="font-size: 16px; line-height: 32px;",_.textContent="✕",_.setAttribute("aria-hidden","true");const ae=document.createElement("span");ae.textContent=o.jardin.wardrobeEmptySlot,O.appendChild(_),O.appendChild(ae),O.addEventListener("click",()=>{e={...e,frogOutfit:gn(e.frogOutfit,d)},Z(e),je(),De(performance.now())}),j.appendChild(O);const nt=ba.filter(Te=>Te.slot===d);for(const Te of nt){const Q=document.createElement("button");Q.type="button";const Ee=D===Te.id;Q.className=`vestir-item-btn ${Ee?"selected":""}`,Q.title=Te.description;const{canvas:Qe,ctx:$e}=Oe(32,32);Qe.style.width="32px",Qe.style.height="32px",re($e,ce(ue),0,0,1),re($e,ce(Te.sprite),0,0,1),Q.appendChild(Qe);const ut=document.createElement("span");ut.textContent=Te.name,Q.appendChild(ut),Q.addEventListener("click",()=>{e={...e,frogOutfit:vn(e.frogOutfit,Te.id)},Z(e),je(),De(performance.now())}),j.appendChild(Q)}be.appendChild(j),q>0&&(j.scrollLeft=q);const _e=document.createElement("button");_e.type="button",_e.className="action-btn",_e.style.cssText="padding: var(--space-xs); min-height: 40px; font-size: var(--font-size-sm);",_e.textContent=o.jardin.wardrobeDoneBtn,_e.addEventListener("click",()=>{i=!1,de()}),be.appendChild(_e)},de=()=>{Ge.style.display=n?"grid":"none",te.style.display=n?"flex":"none",be.style.display=i?"flex":"none",Ve.style.display=n||i?"none":"",y.classList.toggle("active",n),k.classList.toggle("active",i),n&&(Me(),ze()),i&&je()};x.appendChild(Ge),R.appendChild(x),R.appendChild(te),R.appendChild(be);const Ve=document.createElement("div");Ve.className="jardin-actions";const Ze=document.createElement("button");Ze.className="action-btn",Ze.appendChild(ne("spa",{size:15})),Ze.appendChild(document.createTextNode(o.jardin.pausaBtn)),Ze.addEventListener("click",()=>{window.location.hash="#/pausa"});const et=document.createElement("button");et.className="action-btn secondary",et.appendChild(ne("frog",{size:15})),et.appendChild(document.createTextNode(o.jardin.checkinBtn)),et.addEventListener("click",()=>{window.location.hash="#/checkin"});const Ke=document.createElement("button");Ke.className="action-btn secondary",Ke.appendChild(ne("moon",{size:15})),Ke.appendChild(document.createTextNode(o.jardin.diarioBtn)),Ke.addEventListener("click",()=>{window.location.hash="#/diario"});const We=document.createElement("button");We.className="action-btn tertiary",We.appendChild(ne("bookOpen",{size:15})),We.appendChild(document.createTextNode(o.jardin.historialBtn)),We.addEventListener("click",()=>{window.location.hash="#/historial"}),Ve.appendChild(Ze),Ve.appendChild(et),Ve.appendChild(Ke),Ve.appendChild(We);const st=Ka(e.reminders??[],new Date,e.dismissedInAppReminders??{},e.vacationMode,a);let Be=null;if(st){Be=document.createElement("div"),Be.className="reminder-inapp-banner",Be.setAttribute("role","region"),Be.setAttribute("aria-label","Recordatorio de pausa");const b=document.createElement("p");b.className="reminder-banner-text",b.textContent=`⏰ ${st.eventText}`;const N=document.createElement("button");N.type="button",N.className="reminder-banner-btn",N.textContent="Aflojar",N.addEventListener("click",()=>{e={...e,dismissedInAppReminders:{...e.dismissedInAppReminders??{},[st.id]:a}},Z(e),Be==null||Be.remove(),window.location.hash="#/pausa"}),Be.appendChild(b),Be.appendChild(N)}let oe=null;const mt=l.success&&l.data?l.data:[];if(eo({entries:mt,currentDateStr:a,lastNoticeDateStr:e.lastSupportNoticeDate,supportSuggestionsEnabled:e.supportSuggestionsEnabled,vacationMode:e.vacationMode})){oe=document.createElement("article"),oe.className="support-card-section",oe.setAttribute("role","region"),oe.setAttribute("aria-label",o.apoyo.cardTitle);const b=document.createElement("h2");b.className="support-card-title",b.textContent=o.apoyo.cardTitle;const N=document.createElement("p");N.className="support-card-msg",N.textContent=o.apoyo.cardMessage;const q=document.createElement("div");q.className="support-actions-row";const z=document.createElement("a");z.className="support-action-btn primary",z.href="#/ayuda",z.textContent=o.apoyo.cardHelpBtn,z.addEventListener("click",()=>{e={...e,lastSupportNoticeDate:a},Z(e)});const I=document.createElement("button");I.type="button",I.className="support-action-btn secondary",I.textContent=o.apoyo.cardDismissBtn,I.addEventListener("click",()=>{e={...e,lastSupportNoticeDate:a},Z(e),oe==null||oe.remove()});const j=document.createElement("button");j.type="button",j.className="support-never-link",j.textContent=o.apoyo.cardNeverBtn,j.addEventListener("click",()=>{e={...e,supportSuggestionsEnabled:!1,lastSupportNoticeDate:a},Z(e),oe==null||oe.remove()}),q.appendChild(z),q.appendChild(I),oe.appendChild(b),oe.appendChild(N),oe.appendChild(q),oe.appendChild(j)}const ct=document.createElement("p");ct.className="pc-keyboard-hint",ct.textContent="💡 En PC: Espacio para interactuar con tu sapo · Tecla A para acomodar · Tecla V para vestir · Esc para salir",p.appendChild(g),p.appendChild(A),Be&&p.appendChild(Be),p.appendChild(R),oe&&p.appendChild(oe),p.appendChild(Ve),p.appendChild(ct),t.appendChild(p);const Tt=b=>{const N=b.target;N&&(N.tagName==="INPUT"||N.tagName==="TEXTAREA"||N.isContentEditable)||(b.code==="Space"?n||(b.preventDefault(),ve()):b.key==="a"||b.key==="A"?(n=!n,n&&(i=!1),de()):b.key==="v"||b.key==="V"?(i=!i,i&&(n=!1),de()):b.key==="Escape"&&(L&&(J&&clearTimeout(J),L.remove(),L=null),(n||i)&&(n=!1,i=!1,de())))};window.addEventListener("keydown",Tt),n&&de();const ot=xn();if(ot!==null&&!m&&(e.frogNameAnswered||e.frogName!==null)&&ot){const b=ot,N=document.createElement("div");N.className="modal-overlay",N.setAttribute("role","dialog"),N.setAttribute("aria-modal","true"),N.setAttribute("aria-labelledby","whats-new-title");const q=document.createElement("div");q.className="modal-card whats-new-card";const z=document.createElement("span");z.className="whats-new-chip",z.textContent="✨ Novedad",z.setAttribute("aria-hidden","true");const I=document.createElement("div");I.className="whats-new-emoji",I.textContent=b.emoji,I.setAttribute("aria-hidden","true");const j=document.createElement("h2");j.id="whats-new-title",j.className="modal-title",j.textContent=b.title;const D=document.createElement("p");D.className="modal-desc",D.textContent=b.description;const O=document.createElement("div");if(O.className="whats-new-btn-row",b.actionLabel&&b.actionRoute){const ae=document.createElement("button");ae.type="button",ae.className="btn-primary",ae.textContent=b.actionLabel,ae.addEventListener("click",()=>{Zt(b.id),N.remove(),b.actionRoute==="#/jardin"?document.dispatchEvent(new CustomEvent("openVestirMode")):window.location.hash=b.actionRoute}),O.appendChild(ae)}const _=document.createElement("button");_.type="button",_.className="action-btn",_.textContent=b.dismissLabel,_.addEventListener("click",()=>{Zt(b.id),N.remove()}),O.appendChild(_),q.appendChild(z),q.appendChild(I),q.appendChild(j),q.appendChild(D),q.appendChild(O),N.appendChild(q),p.appendChild(N),_.focus()}if(m){const b=m,N=document.createElement("div");N.className="modal-overlay";const q=document.createElement("div");q.className="modal-card";const z=document.createElement("h2");z.className="modal-title",z.textContent=o.jardin.giftTitle;const{canvas:I,ctx:j}=Oe(48,48),D=ce(b.sprite);re(j,D,0,0,3);const O=document.createElement("h3");O.style.cssText="font-family: var(--font-pixel); font-size: 0.625rem; color: var(--color-tinta); margin: 0;",O.textContent=b.name;const _=document.createElement("p");_.className="modal-desc",_.textContent=b.description;const ae=document.createElement("button");ae.className="action-btn",ae.textContent=o.jardin.giftDismiss,ae.addEventListener("click",()=>{e={...e,obtainedItemIds:[...new Set([...e.obtainedItemIds,b.id])],lastGiftDate:a},Z(e),N.remove(),Dt()}),q.appendChild(z),q.appendChild(I),q.appendChild(O),q.appendChild(_),q.appendChild(ae),N.appendChild(q),p.appendChild(N),ae.focus()}if(!m&&!e.frogNameAnswered&&e.frogName===null){const b=document.createElement("div");b.className="modal-overlay";const N=document.createElement("div");N.className="modal-card";const q=document.createElement("h2");q.className="modal-title",q.textContent=o.jardin.frogNamePrompt;const z=document.createElement("input");z.type="text",z.maxLength=20,z.placeholder=o.jardin.frogNamePlaceholder,z.className="name-input";const I=document.createElement("div");I.style.cssText="display: flex; gap: var(--space-xs); width: 100%; margin-top: var(--space-xs);";const j=document.createElement("button");j.className="action-btn secondary",j.style.flex="1",j.style.padding="var(--space-xs)",j.style.fontSize="var(--font-size-sm)",j.textContent=o.jardin.frogNameSkip,j.addEventListener("click",()=>{e={...e,frogNameAnswered:!0},Z(e),b.remove()});const D=document.createElement("button");D.className="action-btn",D.style.flex="1",D.style.padding="var(--space-xs)",D.style.fontSize="var(--font-size-sm)",D.textContent=o.jardin.frogNameSave,D.addEventListener("click",()=>{const O=z.value.trim();if(e={...e,frogName:O.length>0?O:null,frogNameAnswered:!0},Z(e),b.remove(),e.frogName){const _=document.createElement("span");_.className="frog-name-badge",_.textContent=`Sapo: ${e.frogName}`,A.insertBefore(_,G)}}),I.appendChild(j),I.appendChild(D),N.appendChild(q),N.appendChild(z),N.appendChild(I),b.appendChild(N),p.appendChild(b)}const lt=()=>{i=!0,n=!1,de(),k.focus()};return document.addEventListener("openVestirMode",lt,{once:!0}),()=>{X&&cancelAnimationFrame(X),document.removeEventListener("visibilitychange",Ue),window.removeEventListener("keydown",Tt),document.removeEventListener("openVestirMode",lt),W&&clearTimeout(W),t.classList.remove("container-jardin-pc"),v.remove()}}function Mn(t){t.innerHTML="";const e=document.createElement("section");e.className="checkin-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.checkin.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("div");r.className="checkin-top";const n=document.createElement("button");n.className="back-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"});const i=document.createElement("header");i.className="checkin-header";const d=document.createElement("h1");d.className="checkin-title",d.textContent=o.checkin.title;const c=document.createElement("p");c.className="checkin-subtitle",c.textContent=o.checkin.subtitle,i.appendChild(d),i.appendChild(c),r.appendChild(n),r.appendChild(i);const T=document.createElement("div");T.className="moods-grid",T.setAttribute("role","radiogroup"),T.setAttribute("aria-label","Seleccioná cómo llegás hoy");const l=document.createElement("p");l.className="mood-desc",l.textContent=o.moods.tranquila.description;let S="tranquila";const m=["contenta","tranquila","cansada","tensa","triste"],h=new Map;m.forEach(C=>{const y=document.createElement("button");y.className=`mood-card ${C===S?"selected":""}`,y.setAttribute("role","radio"),y.setAttribute("aria-checked",C===S?"true":"false"),y.setAttribute("aria-label",`${o.moods[C].label}: ${o.moods[C].description}`);const k=1,{canvas:w,ctx:A}=Oe(32*k,32*k),H=ft[C],G=ce(H);re(A,G,0,0,k);const R=document.createElement("span");R.className="mood-label",R.textContent=o.moods[C].label,y.appendChild(w),y.appendChild(R),y.addEventListener("click",()=>{S=C,l.textContent=o.moods[C].description,h.forEach((x,Y)=>{const F=Y===S;x.className=`mood-card ${F?"selected":""}`,x.setAttribute("aria-checked",F?"true":"false")})}),h.set(C,y),T.appendChild(y)});const E=document.createElement("div");E.className="note-container";const M=document.createElement("label");M.className="note-label",M.htmlFor="checkin-note-input",M.textContent=o.checkin.promptText;const u=document.createElement("textarea");u.id="checkin-note-input",u.className="note-input",u.placeholder=o.checkin.placeholder,u.maxLength=280,E.appendChild(M),E.appendChild(u);const p=document.createElement("div");p.className="actions-row";const v=document.createElement("button");v.className="btn-action btn-skip",v.textContent=o.app.skip,v.setAttribute("aria-label","Saltar check-in sin guardar");const g=document.createElement("button");g.className="btn-action btn-save",g.textContent=o.app.save,g.setAttribute("aria-label","Guardar check-in de hoy"),p.appendChild(v),p.appendChild(g);const f=C=>{const y=document.createElement("div");y.className="toast-overlay",y.setAttribute("role","alert");const k=document.createElement("div");k.className="toast-card";const w=document.createElement("p");w.className="toast-message",w.textContent=C,k.appendChild(w),y.appendChild(k),e.appendChild(y),setTimeout(()=>{window.location.hash="#/jardin"},1800)};return g.addEventListener("click",()=>{const C=wt(),y=Ut("checkin",C);vt({id:y,version:1,type:"checkin",date:C,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),data:{mood:S,note:u.value.trim()||void 0}}),f(o.checkin.savedWarmth)}),v.addEventListener("click",()=>{f(o.checkin.skippedWarmth)}),e.appendChild(r),e.appendChild(T),e.appendChild(l),e.appendChild(E),e.appendChild(p),t.appendChild(e),()=>{a.remove()}}function En(t){t.innerHTML="";let e=0,a="tranquila",r="",n="",i="",d=null;const c=document.createElement("section");c.className="diario-screen",c.setAttribute("role","main"),c.setAttribute("aria-label",o.diario.title);const T=document.createElement("style");T.textContent=`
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
  `,document.head.appendChild(T);const l=()=>{if(c.innerHTML="",e===4){const p=document.createElement("div");p.className="ritual-screen",p.setAttribute("role","region"),p.setAttribute("aria-label",o.diario.ritualTitle);const v=document.createElement("h2");v.className="ritual-title",v.textContent=o.diario.ritualTitle;const g=4,{canvas:f,ctx:C}=Oe(32*g,28*g),y=ce(ca),k=ce(za),w=window.matchMedia("(prefers-reduced-motion: reduce)").matches,A=()=>{C.clearRect(0,0,32*g,28*g),re(C,y,8*g,0,g),re(C,k,6*g,14*g,g)};A(),w||(d=new Ot(A),d.add(y),d.start());const H=document.createElement("p");H.className="ritual-msg",H.textContent=o.diario.ritualMessage;const G=document.createElement("p");G.className="ritual-goodnight",G.textContent=o.diario.ritualGoodnight;const R=document.createElement("button");R.className="btn-action btn-next",R.style.marginTop="var(--space-md)",R.textContent="Volver al jardín",R.addEventListener("click",()=>{window.location.hash="#/jardin"}),p.appendChild(v),p.appendChild(f),p.appendChild(H),p.appendChild(G),p.appendChild(R),c.appendChild(p),w||setTimeout(()=>{window.location.hash==="#/diario"&&(window.location.hash="#/jardin")},3500);return}const S=document.createElement("div");S.className="diario-top";const m=document.createElement("button");m.className="back-btn",m.textContent=o.app.back,m.setAttribute("aria-label","Volver al paso anterior o al jardín"),m.addEventListener("click",()=>{e>0?(e--,l()):window.location.hash="#/jardin"});const h=document.createElement("p");h.className="step-indicator",h.textContent=`Paso ${e+1} de 4`;const E=document.createElement("header");E.className="diario-header";const M=document.createElement("h1");M.className="diario-title";const u=document.createElement("p");if(u.className="diario-subtitle",E.appendChild(M),E.appendChild(u),S.appendChild(m),S.appendChild(h),S.appendChild(E),c.appendChild(S),e===0){M.textContent=o.diario.stepMoodTitle,u.textContent=o.diario.stepMoodSubtitle;const p=document.createElement("div");p.className="moods-grid",["contenta","tranquila","cansada","tensa","triste"].forEach(y=>{const k=document.createElement("button");k.className=`mood-card ${y===a?"selected":""}`,k.setAttribute("aria-label",o.moods[y].label);const w=1,{canvas:A,ctx:H}=Oe(32*w,32*w),G=ft[y],R=ce(G);re(H,R,0,0,w);const x=document.createElement("span");x.className="mood-label",x.textContent=o.moods[y].label,k.appendChild(A),k.appendChild(x),k.addEventListener("click",()=>{a=y,e=1,l()}),p.appendChild(k)}),c.appendChild(p);const g=document.createElement("div");g.className="actions-row";const f=document.createElement("button");f.className="btn-action btn-skip",f.textContent=o.app.skip,f.addEventListener("click",()=>{e=1,l()});const C=document.createElement("button");C.className="btn-action btn-next",C.textContent=o.app.next,C.addEventListener("click",()=>{e=1,l()}),g.appendChild(f),g.appendChild(C),c.appendChild(g)}else{const p=document.createElement("div");p.className="question-box";let v="",g="",f="",C="";e===1?(v=o.diario.step1Title,g=o.diario.step1Subtitle,f=o.diario.step1Placeholder,C=r):e===2?(v=o.diario.step2Title,g=o.diario.step2Subtitle,f=o.diario.step2Placeholder,C=n):(v=o.diario.step3Title,g=o.diario.step3Subtitle,f=o.diario.step3Placeholder,C=i),M.textContent=v,u.textContent=g;const y=document.createElement("textarea");y.className="question-input",y.placeholder=f,y.value=C,y.maxLength=400,p.appendChild(y),c.appendChild(p);const k=document.createElement("div");k.className="actions-row";const w=document.createElement("button");w.className="btn-action btn-skip",w.textContent=o.app.skip;const A=document.createElement("button");A.className="btn-action btn-next",A.textContent=e===3?o.diario.finishBtn:o.app.next;const H=G=>{if(e===1&&(r=G),e===2&&(n=G),e===3&&(i=G),e===3){const R=wt();vt({id:Ut("diario",R),version:1,type:"diario",date:R,createdAt:new Date().toISOString(),updatedAt:new Date().toISOString(),data:{mood:a,lindo:r||void 0,peso:n||void 0,suelto:i||void 0}}),e=4}else e++;l()};w.addEventListener("click",()=>{H("")}),A.addEventListener("click",()=>{H(y.value.trim())}),k.appendChild(w),k.appendChild(A),c.appendChild(k),y.focus()}};return t.appendChild(c),l(),()=>{d&&d.stop(),T.remove()}}function wn(t){t.innerHTML="";const e=document.createElement("section");e.className="historial-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.historial.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("div");r.className="historial-header";const n=document.createElement("button");n.className="back-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"});const i=document.createElement("div");i.className="title-box";const d=document.createElement("h1");d.className="historial-title",d.textContent=o.historial.title;const c=document.createElement("p");c.className="historial-subtitle",c.textContent=o.historial.subtitle,i.appendChild(d),i.appendChild(c),r.appendChild(n),r.appendChild(i);const T=document.createElement("div");T.className="entries-list";const l=()=>{T.innerHTML="";const h=Nt(),M=(h.success&&h.data?h.data:[]).filter(u=>u.type==="checkin"||u.type==="diario");if(M.length===0){const u=document.createElement("div");u.className="empty-state";const p=document.createElement("p");p.className="empty-text",p.textContent=o.historial.empty,u.appendChild(p),T.appendChild(u);return}M.forEach(u=>{var F;const p=document.createElement("article");p.className="entry-card";const v=document.createElement("div");v.className="entry-card-header";const g=document.createElement("div");g.className="entry-meta";const f=document.createElement("span");f.className=`entry-badge ${u.type}`,f.textContent=u.type==="checkin"?o.historial.checkinBadge:o.historial.diarioBadge;const C=document.createElement("time");C.className="entry-date",C.textContent=u.date,g.appendChild(f),g.appendChild(C),v.appendChild(g);const y=document.createElement("div");y.className="entry-mood-row";const k="mood"in u.data?u.data.mood:void 0;if(k&&ft[k]){const{canvas:s,ctx:L}=Oe(32,32),J=ft[k],le=ce(J);re(L,le,0,0,1),y.appendChild(s)}const w=document.createElement("span");w.className="entry-mood-label",w.textContent=(k&&((F=o.moods[k])==null?void 0:F.label))??k??"",y.appendChild(w);const A=document.createElement("div");if(A.className="entry-content",u.type==="checkin"){const P=u.data;if(P.note){const s=document.createElement("p");s.textContent=P.note,A.appendChild(s)}}else{const P=u.data;if(P.lindo){const s=document.createElement("div");s.className="diario-item",s.innerHTML=`<span class="diario-q">${o.diario.step1Title}:</span> <span class="diario-a">${P.lindo}</span>`,A.appendChild(s)}if(P.peso){const s=document.createElement("div");s.className="diario-item",s.innerHTML=`<span class="diario-q">${o.diario.step2Title}:</span> <span class="diario-a">${P.peso}</span>`,A.appendChild(s)}if(P.suelto){const s=document.createElement("div");s.className="diario-item",s.innerHTML=`<span class="diario-q">${o.diario.step3Title}:</span> <span class="diario-a">${P.suelto}</span>`,A.appendChild(s)}}const H=document.createElement("div");H.className="entry-actions";const G=document.createElement("button");G.className="card-btn";const R=ne("pen",{size:12});R.style.marginRight="var(--space-xs)",G.appendChild(R),G.appendChild(document.createTextNode(o.app.edit)),G.setAttribute("aria-label",`Editar registro del ${u.date}`),G.addEventListener("click",()=>{m(u)});const x=document.createElement("button");x.className="card-btn del";const Y=ne("trash",{size:12});Y.style.marginRight="var(--space-xs)",x.appendChild(Y),x.appendChild(document.createTextNode(o.app.delete)),x.setAttribute("aria-label",`Borrar registro del ${u.date}`),x.addEventListener("click",()=>{S(u.id)}),H.appendChild(G),H.appendChild(x),p.appendChild(v),p.appendChild(y),A.childNodes.length>0&&p.appendChild(A),p.appendChild(H),T.appendChild(p)})},S=h=>{const E=document.createElement("div");E.className="modal-overlay",E.setAttribute("role","dialog"),E.setAttribute("aria-modal","true");const M=document.createElement("div");M.className="modal-card";const u=document.createElement("h3");u.className="modal-title",u.textContent=o.app.delete;const p=document.createElement("p");p.className="modal-desc",p.textContent=o.historial.confirmDelete;const v=document.createElement("div");v.className="modal-actions";const g=document.createElement("button");g.className="btn-modal cancel",g.textContent=o.app.cancel,g.addEventListener("click",()=>E.remove());const f=document.createElement("button");f.className="btn-modal confirm",f.textContent=o.app.delete,f.addEventListener("click",()=>{ao(h),E.remove(),l()}),v.appendChild(g),v.appendChild(f),M.appendChild(u),M.appendChild(p),M.appendChild(v),E.appendChild(M),e.appendChild(E),f.focus()},m=h=>{const E=document.createElement("div");E.className="modal-overlay",E.setAttribute("role","dialog"),E.setAttribute("aria-modal","true");const M=document.createElement("div");M.className="modal-card";const u=document.createElement("h3");u.className="modal-title",u.textContent=o.historial.editNoteTitle;const p=document.createElement("textarea");if(p.className="modal-input",h.type==="checkin")p.value=h.data.note??"";else{const C=h.data;p.value=[C.lindo,C.peso,C.suelto].filter(Boolean).join(`
`)}const v=document.createElement("div");v.className="modal-actions";const g=document.createElement("button");g.className="btn-modal cancel",g.textContent=o.app.cancel,g.addEventListener("click",()=>E.remove());const f=document.createElement("button");f.className="btn-modal confirm",f.textContent=o.app.save,f.addEventListener("click",()=>{const C=p.value.trim();h.type==="checkin"?h.data.note=C||void 0:h.data.lindo=C||void 0,vt(h),E.remove(),l()}),v.appendChild(g),v.appendChild(f),M.appendChild(u),M.appendChild(p),M.appendChild(v),E.appendChild(M),e.appendChild(E),p.focus()};return e.appendChild(r),e.appendChild(T),t.appendChild(e),l(),()=>{a.remove()}}const Yt="roro_cloud_user_id",ya="roro_cloud_auto_sync";function Wt(){try{let t=localStorage.getItem(Yt);return t||(typeof crypto<"u"&&crypto.randomUUID?t="user_"+crypto.randomUUID().replace(/-/g,"").slice(0,16):t="user_"+Math.random().toString(36).slice(2,12)+Date.now().toString(36),localStorage.setItem(Yt,t)),t}catch{return"default_user"}}function Nn(t){try{const e=t.trim().replace(/[^a-zA-Z0-9_\-.]/g,"").slice(0,64);e&&localStorage.setItem(Yt,e)}catch{}}function Ma(){try{return localStorage.getItem(ya)==="true"}catch{return!1}}function kn(t){try{localStorage.setItem(ya,t?"true":"false")}catch{}}async function An(){if(typeof navigator<"u"&&!navigator.onLine)return{available:!1,message:"Sin conexión a internet."};try{const t=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"status"})});return t.ok?{available:!0,message:"Conexión lista."}:{available:!1,message:(await t.json().catch(()=>({}))).error||`Servidor no disponible (código ${t.status}).`}}catch{return{available:!1,message:"No se pudo conectar con el servidor."}}}async function Ea(){if(typeof navigator<"u"&&!navigator.onLine)return{success:!1,message:"Sin conexión a internet en este momento."};try{const t=Wt(),e=Nt(),a=e.success?e.data:[],r=Le(),n=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"push",userId:t,entries:a,gardenState:r})}),i=await n.json().catch(()=>({}));return n.ok?{success:!0,message:"Copia guardada con éxito en la nube."}:{success:!1,message:i.error||"Error al guardar en la nube."}}catch{return{success:!1,message:"No se pudo conectar con el servidor."}}}async function Hn(){if(typeof navigator<"u"&&!navigator.onLine)return{success:!1,message:"Sin conexión a internet en este momento."};try{const t=Wt(),e=await fetch("/api/sync",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({action:"pull",userId:t})}),a=await e.json().catch(()=>({}));if(!e.ok)return{success:!1,message:a.error||"Error al descargar datos de la nube."};const r=Array.isArray(a.entries)?a.entries:[];let n=0;for(const i of r)try{let d={};typeof i.data_json=="string"?d=JSON.parse(i.data_json):i.data_json&&typeof i.data_json=="object"&&(d=i.data_json);const c={id:i.id,version:i.version||4,type:i.type,date:i.entry_date,createdAt:i.created_at,updatedAt:i.updated_at,data:d};vt(c),n++}catch{}if(a.gardenState&&a.gardenState.state_json)try{const i=JSON.parse(a.gardenState.state_json);i&&typeof i=="object"&&Z(i)}catch{}return{success:!0,message:`Se recuperaron ${n} registros y el estado del jardín.`,count:n}}catch{return{success:!1,message:"No se pudo conectar con el servidor."}}}function Rn(){Ma()&&setTimeout(()=>{Ea().catch(()=>{})},1e3)}typeof document<"u"&&document.addEventListener("roro:dataChanged",()=>{Rn()});function Gn(t){t.innerHTML="";const e=document.createElement("section");e.className="ajustes-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.ajustes.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("button");r.className="back-btn",r.textContent=o.app.back,r.setAttribute("aria-label","Volver al jardín"),r.addEventListener("click",()=>{window.location.hash="#/jardin"});const n=document.createElement("header");n.className="ajustes-header";const i=document.createElement("h1");i.className="ajustes-title",i.textContent=o.ajustes.title,n.appendChild(i);const d=document.createElement("div");d.className="privacy-card",d.innerHTML=`${Ha("lock",{size:16})}<p class="privacy-text">${o.ajustes.privacyNote}</p>`;let c=null;rt()||(c=document.createElement("div"),c.className="warning-card",c.textContent=o.ajustes.storageWarning);const T=document.createElement("p");T.className="toast-msg";const l=V=>{T.textContent=V,setTimeout(()=>{T.textContent=""},3e3)},S=document.createElement("div");S.className="settings-group";const m=document.createElement("h2");m.className="group-title",m.textContent=o.ajustes.audioTitle;const h=document.createElement("label");h.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const E=document.createElement("span");E.className="group-desc",E.style.margin="0",E.textContent=o.ajustes.soundLabel;const M=document.createElement("input");M.type="checkbox",M.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",M.checked=va(),M.addEventListener("change",()=>{Jo(M.checked),l("Preferencia de sonido actualizada")}),h.appendChild(E),h.appendChild(M);const u=document.createElement("label");u.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const p=document.createElement("span");p.className="group-desc",p.style.margin="0",p.textContent=o.ajustes.vibrationLabel;const v=document.createElement("input");v.type="checkbox",v.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",v.checked=ga(),v.addEventListener("change",()=>{Xo(v.checked),l("Preferencia de vibración actualizada")}),u.appendChild(p),u.appendChild(v),S.appendChild(m),S.appendChild(h),S.appendChild(u);const g=Le(),f=document.createElement("div");f.className="settings-group";const C=document.createElement("h2");C.className="group-title",C.textContent=o.ajustes.gardenTitle;const y=document.createElement("label");y.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const k=document.createElement("span");k.className="group-desc",k.style.margin="0",k.textContent=o.ajustes.gardenAnimationsLabel;const w=document.createElement("input");w.type="checkbox",w.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",w.checked=g.gardenAnimationsEnabled,w.addEventListener("change",()=>{const V=Le();Z({...V,gardenAnimationsEnabled:w.checked}),l("Animaciones del jardín actualizadas")}),y.appendChild(k),y.appendChild(w);const A=document.createElement("div");A.style.cssText="display: flex; flex-direction: column; gap: 4px; margin-top: var(--space-xs);";const H=document.createElement("span");H.className="group-desc",H.style.fontWeight="bold",H.textContent=o.ajustes.hemisphereLabel;const G=document.createElement("label");G.className="radio-option";const R=document.createElement("input");R.type="radio",R.name="hemisphere",R.value="sur",R.checked=g.hemisphere==="sur",R.style.cssText="accent-color: var(--color-bosque);";const x=document.createElement("span");x.className="group-desc",x.style.margin="0",x.textContent=o.ajustes.hemisphereSur,G.appendChild(R),G.appendChild(x);const Y=document.createElement("label");Y.className="radio-option";const F=document.createElement("input");F.type="radio",F.name="hemisphere",F.value="norte",F.checked=g.hemisphere==="norte",F.style.cssText="accent-color: var(--color-bosque);";const P=document.createElement("span");P.className="group-desc",P.style.margin="0",P.textContent=o.ajustes.hemisphereNorte,Y.appendChild(F),Y.appendChild(P);const s=V=>{const K=Le();Z({...K,hemisphere:V}),l("Hemisferio actualizado")};R.addEventListener("change",()=>{R.checked&&s("sur")}),F.addEventListener("change",()=>{F.checked&&s("norte")}),A.appendChild(H),A.appendChild(G),A.appendChild(Y);const L=document.createElement("h3");L.className="group-title",L.style.marginTop="var(--space-sm)",L.textContent=o.ajustes.resetGardenTitle;const J=document.createElement("p");J.className="group-desc",J.textContent=o.ajustes.resetGardenDesc;const le=document.createElement("button");le.className="btn-action btn-danger",le.textContent=o.ajustes.resetGardenBtn,le.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const K=document.createElement("div");K.className="modal-card";const we=document.createElement("h3");we.className="modal-title",we.textContent=o.ajustes.resetGardenTitle;const Ce=document.createElement("p");Ce.className="modal-desc",Ce.textContent=o.ajustes.resetGardenConfirm1;const Ne=document.createElement("div");Ne.className="modal-actions";const he=document.createElement("button");he.className="btn-action btn-secondary",he.textContent=o.app.cancel,he.addEventListener("click",()=>V.remove());const pe=document.createElement("button");pe.className="btn-action btn-danger",pe.textContent="Sí, continuar",pe.addEventListener("click",()=>{V.remove();const ke=document.createElement("div");ke.className="modal-overlay";const Pe=document.createElement("div");Pe.className="modal-card";const Fe=document.createElement("h3");Fe.className="modal-title",Fe.textContent="Confirmación final";const Je=document.createElement("p");Je.className="modal-desc",Je.textContent=o.ajustes.resetGardenConfirm2;const qe=document.createElement("div");qe.className="modal-actions";const Xe=document.createElement("button");Xe.className="btn-action btn-secondary",Xe.textContent=o.app.cancel,Xe.addEventListener("click",()=>ke.remove());const Ie=document.createElement("button");Ie.className="btn-action btn-danger",Ie.textContent="Reiniciar jardín",Ie.addEventListener("click",()=>{ua(),ke.remove(),l(o.ajustes.resetGardenSuccess)}),qe.appendChild(Xe),qe.appendChild(Ie),Pe.appendChild(Fe),Pe.appendChild(Je),Pe.appendChild(qe),ke.appendChild(Pe),e.appendChild(ke),Ie.focus()}),Ne.appendChild(he),Ne.appendChild(pe),K.appendChild(we),K.appendChild(Ce),K.appendChild(Ne),V.appendChild(K),e.appendChild(V),pe.focus()}),f.appendChild(C),f.appendChild(y),f.appendChild(A),f.appendChild(L),f.appendChild(J),f.appendChild(le);const W=document.createElement("div");W.className="settings-group";const Ae=document.createElement("h2");Ae.className="group-title",Ae.textContent=o.ajustes.weekTitle;const ve=document.createElement("label");ve.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const ue=document.createElement("span");ue.className="group-desc",ue.style.margin="0",ue.textContent=o.ajustes.showWeekLabel;const ge=document.createElement("input");ge.type="checkbox",ge.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",ge.checked=g.showWeekInGarden,ge.addEventListener("change",()=>{const V=Le();Z({...V,showWeekInGarden:ge.checked}),l("Preferencia de Mi semana actualizada")}),ve.appendChild(ue),ve.appendChild(ge);const He=document.createElement("div");He.style.cssText="display: flex; flex-direction: column; gap: 4px; margin-top: var(--space-xs);";const ee=document.createElement("span");ee.className="group-desc",ee.style.fontWeight="bold",ee.textContent=o.ajustes.weekDaysLabel;const ie=document.createElement("label");ie.className="radio-option";const $=document.createElement("input");$.type="radio",$.name="weekDays",$.value="work",$.checked=!g.weekShowWeekend,$.style.cssText="accent-color: var(--color-bosque);";const X=document.createElement("span");X.className="group-desc",X.style.margin="0",X.textContent=o.ajustes.weekDaysWork,ie.appendChild($),ie.appendChild(X);const xe=document.createElement("label");xe.className="radio-option";const Se=document.createElement("input");Se.type="radio",Se.name="weekDays",Se.value="all",Se.checked=g.weekShowWeekend,Se.style.cssText="accent-color: var(--color-bosque);";const ye=document.createElement("span");ye.className="group-desc",ye.style.margin="0",ye.textContent=o.ajustes.weekDaysAll,xe.appendChild(Se),xe.appendChild(ye);const it=V=>{const K=Le();Z({...K,weekShowWeekend:V}),l("Días de Mi semana actualizados")};$.addEventListener("change",()=>{$.checked&&it(!1)}),Se.addEventListener("change",()=>{Se.checked&&it(!0)}),He.appendChild(ee),He.appendChild(ie),He.appendChild(xe);const Re=document.createElement("label");Re.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const De=document.createElement("span");De.className="group-desc",De.style.margin="0",De.textContent=o.ajustes.showPatternsLabel;const Ye=document.createElement("input");Ye.type="checkbox",Ye.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",Ye.checked=g.showPatterns,Ye.addEventListener("change",()=>{const V=Le();Z({...V,showPatterns:Ye.checked}),l("Preferencia de patrones actualizada")}),Re.appendChild(De),Re.appendChild(Ye);const Ue=document.createElement("button");Ue.type="button",Ue.className="btn-action btn-secondary",Ue.style.marginTop="var(--space-xs)",Ue.textContent=o.ajustes.remindersBtn,Ue.addEventListener("click",()=>{window.location.hash="#/recordatorios"});const Ge=document.createElement("label");Ge.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min); margin-top: var(--space-xs);";const te=document.createElement("span");te.className="group-desc",te.style.margin="0",te.textContent=o.ajustes.vacationLabel;const Me=document.createElement("input");Me.type="checkbox",Me.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",Me.checked=g.vacationMode,Me.addEventListener("change",()=>{const V=Le();Z({...V,vacationMode:Me.checked}),l("Preferencia de avisos actualizada")}),Ge.appendChild(te),Ge.appendChild(Me);const ze=document.createElement("label");ze.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min);";const be=document.createElement("span");be.className="group-desc",be.style.margin="0",be.textContent=o.ajustes.supportSuggestionsLabel;const je=document.createElement("input");je.type="checkbox",je.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",je.checked=g.supportSuggestionsEnabled,je.addEventListener("change",()=>{const V=Le();Z({...V,supportSuggestionsEnabled:je.checked}),l("Preferencia de apoyo actualizada")}),ze.appendChild(be),ze.appendChild(je);const de=document.createElement("button");de.type="button",de.className="btn-action btn-secondary",de.style.marginTop="var(--space-xs)",de.textContent=o.ajustes.helpBtn,de.addEventListener("click",()=>{window.location.hash="#/ayuda"}),W.appendChild(Ae),W.appendChild(ve),W.appendChild(He),W.appendChild(Re),W.appendChild(Ue),W.appendChild(Ge),W.appendChild(ze),W.appendChild(de);const Ve=document.createElement("div");Ve.className="settings-group";const Ze=document.createElement("h2");Ze.className="group-title",Ze.textContent=o.ajustes.exportTitle;const et=document.createElement("p");et.className="group-desc",et.textContent=o.ajustes.exportDesc;const Ke=document.createElement("button");Ke.className="btn-action btn-primary",Ke.textContent=o.ajustes.exportBtn,Ke.addEventListener("click",()=>{const V=no();if(!V.success||!V.data){l("Error al exportar los datos.");return}const K=new Blob([V.data],{type:"application/json"}),we=URL.createObjectURL(K),Ce=document.createElement("a");Ce.href=we,Ce.download=`rorogarden_respaldo_${wt()}.json`,document.body.appendChild(Ce),Ce.click(),document.body.removeChild(Ce),URL.revokeObjectURL(we),l("Respaldo descargado con éxito.")}),Ve.appendChild(Ze),Ve.appendChild(et),Ve.appendChild(Ke);const We=document.createElement("div");We.className="settings-group";const st=document.createElement("h2");st.className="group-title",st.textContent=o.ajustes.importTitle;const Be=document.createElement("p");Be.className="group-desc",Be.textContent=o.ajustes.importDesc;const oe=document.createElement("input");oe.type="file",oe.accept=".json,application/json",oe.className="file-hidden";const mt=document.createElement("button");mt.className="btn-action btn-secondary",mt.textContent=o.ajustes.importBtn,mt.addEventListener("click",()=>{oe.click()}),oe.addEventListener("change",()=>{var we;const V=(we=oe.files)==null?void 0:we[0];if(!V)return;const K=new FileReader;K.onload=Ce=>{var Xe;const Ne=(Xe=Ce.target)==null?void 0:Xe.result;if(!Ne)return;const he=document.createElement("div");he.className="modal-overlay";const pe=document.createElement("div");pe.className="modal-card";const ke=document.createElement("h3");ke.className="modal-title",ke.textContent=o.ajustes.importTitle;const Pe=document.createElement("p");Pe.className="modal-desc",Pe.textContent=o.ajustes.importConfirm;const Fe=document.createElement("div");Fe.className="modal-actions";const Je=document.createElement("button");Je.className="btn-action btn-secondary",Je.textContent=o.app.cancel,Je.addEventListener("click",()=>{he.remove(),oe.value=""});const qe=document.createElement("button");qe.className="btn-action btn-primary",qe.textContent="Importar",qe.addEventListener("click",()=>{var Jt;he.remove(),oe.value="";const Ie=ro(Ne);Ie.success?l(`${o.ajustes.importSuccess} (${(Jt=Ie.data)==null?void 0:Jt.imported} registros)`):l(Ie.error??o.ajustes.importError)}),Fe.appendChild(Je),Fe.appendChild(qe),pe.appendChild(ke),pe.appendChild(Pe),pe.appendChild(Fe),he.appendChild(pe),e.appendChild(he),qe.focus()},K.readAsText(V)}),We.appendChild(st),We.appendChild(Be),We.appendChild(mt),We.appendChild(oe);const at=document.createElement("div");at.className="settings-group";const ct=document.createElement("h2");ct.className="group-title",ct.textContent="Copia en la nube";const Tt=document.createElement("p");Tt.className="group-desc",Tt.textContent="Podés respaldar tus datos en tu base de datos segura (SpiderWeb Arg). RoRoGarden sigue funcionando offline y guardando todo en tu dispositivo.";const ot=document.createElement("div");ot.style.cssText="display: flex; flex-direction: column; gap: var(--space-xs); margin-top: var(--space-xs);";const gt=document.createElement("span");gt.className="group-desc",gt.style.fontWeight="bold",gt.textContent="Tu clave de sincronización:";const lt=document.createElement("div");lt.style.cssText="display: flex; gap: var(--space-xs);";const b=document.createElement("input");b.type="text",b.value=Wt(),b.style.cssText="flex: 1; padding: var(--space-xs); border: 2px solid var(--color-bosque); border-radius: var(--border-radius-sm); font-family: monospace; font-size: 0.85rem; background: var(--color-crema); color: var(--color-tinta);",b.addEventListener("change",()=>{Nn(b.value),l("Clave de sincronización actualizada")});const N=document.createElement("button");N.type="button",N.className="btn-action btn-secondary",N.style.padding="0 var(--space-sm)",N.textContent="Copiar",N.addEventListener("click",()=>{navigator.clipboard&&(navigator.clipboard.writeText(b.value),l("Clave copiada al portapapeles"))}),lt.appendChild(b),lt.appendChild(N),ot.appendChild(gt),ot.appendChild(lt);const q=document.createElement("label");q.style.cssText="display: flex; align-items: center; justify-content: space-between; gap: var(--space-sm); cursor: pointer; min-height: var(--touch-target-min); margin-top: var(--space-xs);";const z=document.createElement("span");z.className="group-desc",z.style.margin="0",z.textContent="Sincronizar automáticamente en segundo plano";const I=document.createElement("input");I.type="checkbox",I.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",I.checked=Ma(),I.addEventListener("change",()=>{kn(I.checked),l("Preferencia de sincronización actualizada")}),q.appendChild(z),q.appendChild(I);const j=document.createElement("div");j.style.cssText="display: flex; flex-direction: column; gap: var(--space-xs); margin-top: var(--space-xs);";const D=document.createElement("button");D.type="button",D.className="btn-action btn-primary",D.textContent="Subir copia a la nube",D.addEventListener("click",async()=>{D.disabled=!0,D.textContent="Subiendo...";const V=await Ea();D.disabled=!1,D.textContent="Subir copia a la nube",l(V.message)});const O=document.createElement("button");O.type="button",O.className="btn-action btn-secondary",O.textContent="Descargar y fusionar desde la nube",O.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const K=document.createElement("div");K.className="modal-card";const we=document.createElement("h3");we.className="modal-title",we.textContent="Recuperar de la nube";const Ce=document.createElement("p");Ce.className="modal-desc",Ce.textContent="Se descargarán los registros guardados con tu clave en la base de datos y se fusionarán con este dispositivo. ¿Querés continuar?";const Ne=document.createElement("div");Ne.className="modal-actions";const he=document.createElement("button");he.className="btn-action btn-secondary",he.textContent=o.app.cancel,he.addEventListener("click",()=>V.remove());const pe=document.createElement("button");pe.className="btn-action btn-primary",pe.textContent="Descargar",pe.addEventListener("click",async()=>{V.remove(),l("Descargando datos...");const ke=await Hn();l(ke.message)}),Ne.appendChild(he),Ne.appendChild(pe),K.appendChild(we),K.appendChild(Ce),K.appendChild(Ne),V.appendChild(K),e.appendChild(V)});const _=document.createElement("button");_.type="button",_.className="btn-action btn-secondary",_.style.fontSize="0.8rem",_.textContent="Probar conexión con el servidor",_.addEventListener("click",async()=>{_.disabled=!0,_.textContent="Comprobando...";const V=await An();_.disabled=!1,_.textContent="Probar conexión con el servidor",V.available?l("¡Servidor conectado y listo!"):l(V.message)}),j.appendChild(D),j.appendChild(O),j.appendChild(_),at.appendChild(ct),at.appendChild(Tt),at.appendChild(ot),at.appendChild(q),at.appendChild(j);const ae=document.createElement("div");ae.className="settings-group";const nt=document.createElement("h2");nt.className="group-title",nt.textContent=o.ajustes.clearTitle;const _e=document.createElement("p");_e.className="group-desc",_e.textContent=o.ajustes.clearDesc;const tt=document.createElement("button");tt.className="btn-action btn-danger",tt.textContent=o.ajustes.clearBtn,tt.addEventListener("click",()=>{const V=document.createElement("div");V.className="modal-overlay";const K=document.createElement("div");K.className="modal-card";const we=document.createElement("h3");we.className="modal-title",we.textContent=o.ajustes.clearTitle;const Ce=document.createElement("p");Ce.className="modal-desc",Ce.textContent=o.ajustes.clearFirstConfirm;const Ne=document.createElement("div");Ne.className="modal-actions";const he=document.createElement("button");he.className="btn-action btn-secondary",he.textContent=o.app.cancel,he.addEventListener("click",()=>V.remove());const pe=document.createElement("button");pe.className="btn-action btn-danger",pe.textContent="Sí, continuar",pe.addEventListener("click",()=>{V.remove();const ke=document.createElement("div");ke.className="modal-overlay";const Pe=document.createElement("div");Pe.className="modal-card";const Fe=document.createElement("h3");Fe.className="modal-title",Fe.textContent="Confirmación final";const Je=document.createElement("p");Je.className="modal-desc",Je.textContent=o.ajustes.clearSecondConfirm;const qe=document.createElement("div");qe.className="modal-actions";const Xe=document.createElement("button");Xe.className="btn-action btn-secondary",Xe.textContent=o.app.cancel,Xe.addEventListener("click",()=>ke.remove());const Ie=document.createElement("button");Ie.className="btn-action btn-danger",Ie.textContent="Borrar definitivamente",Ie.addEventListener("click",()=>{oo(),ke.remove(),l(o.ajustes.clearSuccess)}),qe.appendChild(Xe),qe.appendChild(Ie),Pe.appendChild(Fe),Pe.appendChild(Je),Pe.appendChild(qe),ke.appendChild(Pe),e.appendChild(ke),Ie.focus()}),Ne.appendChild(he),Ne.appendChild(pe),K.appendChild(we),K.appendChild(Ce),K.appendChild(Ne),V.appendChild(K),e.appendChild(V),pe.focus()}),ae.appendChild(nt),ae.appendChild(_e),ae.appendChild(tt);const B=document.createElement("div");B.className="settings-group";const Te=document.createElement("h2");Te.className="group-title",Te.textContent="La app",B.appendChild(Te);const Q=document.createElement("button");Q.type="button",Q.className="btn-action btn-secondary",Q.textContent=o.ajustes.welcomeBtn,Q.addEventListener("click",()=>{window.location.hash="#/bienvenida"}),B.appendChild(Q);const Ee=document.createElement("button");Ee.type="button",Ee.className="btn-action btn-secondary",Ee.textContent=o.ajustes.installBtn,Ee.addEventListener("click",()=>{window.location.hash="#/instalar"}),B.appendChild(Ee);const Qe=document.createElement("button");Qe.type="button",Qe.className="btn-action btn-secondary",Qe.textContent=o.ajustes.aboutBtn,Qe.addEventListener("click",()=>{window.location.hash="#/acerca"}),B.appendChild(Qe);const $e=document.createElement("div");$e.id="ajustes-update-card",$e.style.display="none",$e.className="update-card";const ut=document.createElement("p");ut.className="update-card-text",ut.textContent=o.updateReady.text,$e.appendChild(ut);const St=document.createElement("button");St.type="button",St.className="btn-primary",St.style.marginTop="var(--space-xs)",St.textContent=o.updateReady.updateBtn,St.addEventListener("click",()=>{window.__swApplyUpdate?window.__swApplyUpdate():window.location.reload()}),$e.appendChild(St),B.appendChild($e);const fe=document.createElement("button");return fe.type="button",fe.className="btn-action btn-secondary",fe.textContent=o.checkUpdate.btn,fe.addEventListener("click",async()=>{if(fe.disabled=!0,fe.textContent=o.checkUpdate.checking,"serviceWorker"in navigator)try{if((await navigator.serviceWorker.ready).waiting){fe.textContent=o.checkUpdate.available,fe.disabled=!1,$e.style.display="block";return}}catch{}const V=window.__swCheckUpdate;if(V){const K=await V();K==="available"?(fe.textContent=o.checkUpdate.available,fe.disabled=!1,$e.style.display="block"):K==="error"?(fe.textContent=o.checkUpdate.errorMsg,fe.disabled=!1,setTimeout(()=>{fe.textContent=o.checkUpdate.btn},4e3)):(fe.textContent=o.checkUpdate.upToDate,fe.disabled=!1,setTimeout(()=>{fe.textContent=o.checkUpdate.btn},4e3))}else fe.textContent=o.checkUpdate.upToDate,fe.disabled=!1,setTimeout(()=>{fe.textContent=o.checkUpdate.btn},4e3)}),B.appendChild(fe),document.addEventListener("swUpdated",()=>{$e.style.display="block"},{once:!0}),e.appendChild(r),e.appendChild(n),e.appendChild(d),c&&e.appendChild(c),e.appendChild(S),e.appendChild(f),e.appendChild(W),e.appendChild(Ve),e.appendChild(We),e.appendChild(at),e.appendChild(ae),e.appendChild(B),e.appendChild(T),t.appendChild(e),()=>{a.remove()}}const ea={voz:"Voz",cuerpo:"Cuerpo",silencio:"Silencio",respiracion:"Respiración",animo:"Ánimo"},yt="Si la ronquera te dura varios días, consultá con una fonoaudióloga o un médico.",Vt=[{id:"voz-silencio",category:"voz",title:"Pausa vocal en silencio",durationSeconds:60,steps:["Dejá de hablar por un minuto completo.","Aflojá los labios y dejá la boca apenas entreabierta.","Tomá aire suave por la nariz y descansá las cuerdas vocales."],note:yt},{id:"voz-bostezo",category:"voz",title:"Bostezo suave para soltar",durationSeconds:60,steps:["Provocá un bostezo lento abriendo la boca sin forzar.","Sentí cómo baja la mandíbula y se ensancha la garganta.","Soltá el aire con un suspiro mudo y relajá la lengua."],note:yt},{id:"voz-agua",category:"voz",title:"Tomar agua despacio",durationSeconds:60,steps:["Servite un vaso de agua fresca o tibia.","Tomá un sorbo chico y mantenelo un segundo en la boca.","Tragá despacio sintiendo cómo hidrata la garganta."],note:yt},{id:"voz-zumbido",category:"voz",title:'Zumbido suave con "mmm"',durationSeconds:60,steps:["Juntá los labios suavemente, sin apretar los dientes.",'Emití un sonido "mmm" bajito y cómodo, como masticando algo rico.',"Notá la vibración cosquilleando en los labios y la nariz."],note:yt},{id:"voz-grave",category:"voz",title:"Tono más grave y pausado",durationSeconds:75,steps:["Pensá en tu tono de voz habitual cuando hay mucho barullo.","Bajá un poquito el volumen y hablá un tono más grave.","Hacé pausas de un segundo entre frase y frase para no forzar."],note:yt},{id:"cuerpo-cuello",category:"cuerpo",title:"Estirar cuello y hombros",durationSeconds:60,steps:["Dejá caer la oreja derecha hacia el hombro derecho con suavidad.","Mantené tres respiraciones sin tironear y volvé al centro.","Repetí hacia el lado izquierdo y después rodá los hombros hacia atrás."]},{id:"cuerpo-espalda",category:"cuerpo",title:"Aliviar la espalda baja",durationSeconds:75,steps:["Parate con los pies separados al ancho de caderas.","Flexioná apenas las rodillas y apoyá las manos sobre los muslos.","Redondeá la columna como un gatito y después estirala suavemente."]},{id:"cuerpo-munecas-pies",category:"cuerpo",title:"Mover muñecas y tobillos",durationSeconds:60,steps:["Hacé círculos suaves con las dos muñecas hacia afuera y hacia adentro.","Sacudí los dedos como si te estuvieras secando gotitas de agua.","Levantá un pie y dibujá círculos con el tobillo; luego cambiá de pie."]},{id:"cuerpo-pies-apoyo",category:"cuerpo",title:"Apoyar los pies en la tierra",durationSeconds:60,steps:["Apoyá las dos plantas de los pies bien firmes en el piso.","Sentí el peso de tu cuerpo descargando hacia el suelo.","Aflojá las rodillas y dejá que los hombros caigan con calma."]},{id:"silencio-pico-ruido",category:"silencio",title:"Pausa tras un pico de ruido",durationSeconds:60,steps:["Cerrá los ojos unos segundos después del momento más ruidoso.","No intentes apagar los sonidos de alrededor; solo dejalos pasar.","Llevá tu atención al aire fresco entrando por tu nariz."]},{id:"silencio-oidos",category:"silencio",title:"Cubrir los oídos con las palmas",durationSeconds:60,steps:["Frotá las palmas de las manos para darles tibieza.","Tapate los oídos suavemente con las palmas ahuecadas.","Disfrutá del sonido apagado del mar adentro tuyo por unas respiraciones."]},{id:"silencio-ventana",category:"silencio",title:"Mirar a lo lejos por la ventana",durationSeconds:60,steps:["Acercate a una ventana o mirá el punto más lejano de la sala.","Desenfocá la vista del plano cercano y mirá un árbol o el cielo.","Parpadeá despacito dejando que los ojos descansen del foco corto."]},{id:"respiracion-tres-suspiros",category:"respiracion",title:"Tres suspiros hondos",durationSeconds:45,steps:["Tomá aire profundo por la nariz llenando el pecho.","Soltalo de golpe por la boca con un suspiro sonoro y aliviado.","Repetí dos veces más soltando cualquier tensión acumulada."]},{id:"respiracion-contar-lento",category:"respiracion",title:"Soltar el aire despacito",durationSeconds:60,steps:["Inhalá en 1, 2, 3 por la nariz.","Exhalá suavemente por la boca contando mentalmente hasta 6.","Repetí a tu propio ritmo sin apuro."]},{id:"respiracion-pecho-panza",category:"respiracion",title:"Mano en el pecho y mano en la panza",durationSeconds:60,steps:["Colocá una mano en el pecho y la otra en el ombligo.","Notá cuál de las dos manos se mueve más al respirar.","Buscá que el aire baje suave hacia la panza, inflando la mano de abajo."]},{id:"animo-cosa-bien",category:"animo",title:"Una cosa que hiciste bien hoy",durationSeconds:60,steps:["Pensá en un momento chiquito de hoy que salió lindo.","Puede ser una sonrisa, un abrazo, un límite puesto con cariño.","Reconocételo en silencio: eso también fue tu trabajo y tuvo valor."]},{id:"animo-sin-comparar",category:"animo",title:"Un minuto sin compararte",durationSeconds:60,steps:["Recordá que cada sala y cada grupo tienen dinámicas distintas.",'Soltá lo que creés que "otra docente haría mejor".',"Hacés lo mejor que podés con los recursos y el día que tenés hoy."]},{id:"animo-agradecer",category:"animo",title:"Agradecé un detalle del día",durationSeconds:60,steps:["Buscá un detalle simple del día: un mate caliente, el sol, una risa.","Traé esa imagen a la cabeza y sentí el agradecimiento en el pecho.","Guardalo como un pequeño refugio para cuando lo necesites."]}];function Rt(t,e){const a=[...t];for(let r=a.length-1;r>0;r--){const n=Math.floor(e()*(r+1)),i=a[r];a[r]=a[n],a[n]=i}return a}function zn(t,e={}){const a=e.count??3,r=e.rng??Math.random,n=new Set(e.excludeIds??[]);let i=t.filter(m=>!(e.category&&e.category!=="todas"&&m.category!==e.category||e.maxDuration&&m.durationSeconds>e.maxDuration));if(i.length===0)return[];const d=i.filter(m=>!n.has(m.id));if(d.length>=a)return Rt(d,r).slice(0,a);const c=Rt(d,r),T=a-c.length,l=i.filter(m=>n.has(m.id)),S=Rt(l,r).slice(0,T);return[...c,...S].slice(0,a)}const Ln=["todas","voz","cuerpo","silencio","respiracion","animo"];function jn(t){const e=document.createElement("section");e.className="pausa-view screen-fade-in",e.setAttribute("aria-label",o.pausa.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("nav");r.className="pausa-nav",r.setAttribute("aria-label","Navegación de pausa");const n=document.createElement("button");n.className="pausa-nav-btn",n.textContent=o.app.back,n.setAttribute("aria-label","Volver al jardín"),n.addEventListener("click",()=>{window.location.hash="#/jardin"}),r.appendChild(n);const i=document.createElement("header");i.className="pausa-header";const d=document.createElement("h1");d.className="pausa-title",d.textContent=o.pausa.title;const c=document.createElement("p");c.className="pausa-subtitle",c.textContent=o.pausa.subtitle,i.appendChild(d),i.appendChild(c);let T="todas",l=[];const S=document.createElement("div");S.className="filter-bar",S.setAttribute("role","radiogroup"),S.setAttribute("aria-label","Filtrar por categoría");const m=[],h=document.createElement("div");h.className="challenges-list",h.setAttribute("aria-live","polite");function E(C,y){h.innerHTML="";const k=zn(Vt,{count:3,category:C,excludeIds:y});l=k.map(w=>w.id),k.forEach(w=>{const A=document.createElement("article");A.className="challenge-card";const H=document.createElement("div");H.className="challenge-card-top";const G=document.createElement("span");G.className="challenge-category-badge",G.textContent=ea[w.category];const R=document.createElement("span");R.className="challenge-duration",R.textContent=`${w.durationSeconds} seg`,H.appendChild(G),H.appendChild(R);const x=document.createElement("h2");x.className="challenge-card-title",x.textContent=w.title;const Y=document.createElement("button");Y.className="challenge-btn-start",Y.setAttribute("aria-label",`Empezar desafío: ${w.title}`),Y.appendChild(ne("play",{size:10})),Y.appendChild(document.createTextNode(` ${o.pausa.startBtn}`)),Y.addEventListener("click",()=>{window.location.hash=`#/desafio/${w.id}`}),A.appendChild(H),A.appendChild(x),A.appendChild(Y),h.appendChild(A)})}Ln.forEach(C=>{const y=document.createElement("button");y.className=`filter-chip ${C===T?"active":""}`,y.setAttribute("role","radio"),y.setAttribute("aria-checked",C===T?"true":"false"),y.textContent=C==="todas"?o.pausa.filterAll:ea[C],y.addEventListener("click",()=>{T=C,m.forEach(k=>{k.classList.remove("active"),k.setAttribute("aria-checked","false")}),y.classList.add("active"),y.setAttribute("aria-checked","true"),E(T,[])}),m.push(y),S.appendChild(y)});const M=document.createElement("button");M.className="btn-other-ideas",M.appendChild(ne("rotate",{size:12})),M.appendChild(document.createTextNode(` ${o.pausa.otherIdeasBtn}`)),M.addEventListener("click",()=>{E(T,l)});const u=document.createElement("aside");u.className="respirar-card";const p=document.createElement("h2");p.className="respirar-card-title",p.appendChild(ne("wind",{size:12})),p.appendChild(document.createTextNode(` ${o.pausa.respirarCardTitle}`));const v=document.createElement("p");v.className="respirar-card-desc",v.textContent=o.pausa.respirarCardDesc;const g=document.createElement("button");g.className="respirar-card-btn",g.textContent=o.pausa.respirarBtn,g.setAttribute("aria-label","Ir a la pantalla de respiración guiada"),g.addEventListener("click",()=>{window.location.hash="#/respirar"}),u.appendChild(p),u.appendChild(v),u.appendChild(g);const f=document.createElement("button");return f.className="btn-now-not",f.textContent=o.pausa.nowNotBtn,f.setAttribute("aria-label","Volver al jardín sin hacer una pausa ahora"),f.addEventListener("click",()=>{window.location.hash="#/jardin"}),E(T,[]),e.appendChild(r),e.appendChild(i),e.appendChild(S),e.appendChild(h),e.appendChild(M),e.appendChild(u),e.appendChild(f),t.appendChild(e),()=>{a.remove()}}function Bn(t,e){const a=Vt.find(ee=>ee.id===e)??Vt[0],r=document.createElement("section");r.className="desafio-view screen-fade-in",r.setAttribute("aria-label",a.title);const n=document.createElement("style");n.textContent=`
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
  `,document.head.appendChild(n);let i=null;const d=async()=>{var ee;try{"wakeLock"in navigator&&typeof((ee=navigator.wakeLock)==null?void 0:ee.request)=="function"&&(i=await navigator.wakeLock.request("screen"))}catch{}},c=()=>{try{i&&typeof i.release=="function"&&(i.release(),i=null)}catch{}};d();const T=document.createElement("div");T.className="desafio-top-bar";const l=document.createElement("span");l.className="desafio-step-badge";const S=document.createElement("button");S.className="desafio-quit-btn",S.textContent=o.desafio.quitBtn,S.setAttribute("aria-label","Terminar el desafío antes"),T.appendChild(l),T.appendChild(S);const m=document.createElement("div");m.className="desafio-progress-track",m.setAttribute("role","progressbar"),m.setAttribute("aria-valuemin","0"),m.setAttribute("aria-valuemax","100"),m.setAttribute("aria-valuenow","0");const h=document.createElement("div");h.className="desafio-progress-fill",m.appendChild(h);const E=document.createElement("div");E.className="desafio-canvas-wrap",E.setAttribute("aria-hidden","true");const M=a.category==="cuerpo"?_a:a.category==="silencio"?Oa:a.category==="respiracion"?Va:_t,u=4,{canvas:p,ctx:v}=Oe(32*u,32*u),g=ce(M),f=new Ot(()=>{v.clearRect(0,0,32*u,32*u),re(v,g,0,0,u)});f.add(g),f.start(),re(v,g,0,0,u),E.appendChild(p);const C=document.createElement("div");C.className="desafio-content";const y=document.createElement("h1");y.className="desafio-title",y.textContent=a.title;const k=document.createElement("div");k.className="desafio-step-card",k.setAttribute("aria-live","polite");const w=document.createElement("p");w.className="desafio-step-text",k.appendChild(w);let A=null;a.note&&(A=document.createElement("p"),A.className="desafio-note",A.textContent=a.note,k.appendChild(A)),C.appendChild(y),C.appendChild(E),C.appendChild(k);const H=document.createElement("div");H.className="desafio-actions";const G=document.createElement("button");G.className="btn-step-next",G.textContent=o.desafio.nextBtn;const R=document.createElement("div");R.className="desafio-sub-actions";const x=document.createElement("button");x.className="btn-pause-toggle";const Y=ne("pause",{size:10});x.appendChild(Y);const F=document.createTextNode(` ${o.desafio.pauseBtn}`);x.appendChild(F),R.appendChild(x),H.appendChild(G),H.appendChild(R);let P=0;const s=a.steps.length;let L=!1,J=!1;const le=Date.now();let W=0,Ae=0;function ve(){l.textContent=`${o.desafio.stepLabel} ${P+1} ${o.desafio.stepOf} ${s}`,w.textContent=a.steps[P],P===s-1?G.textContent=o.desafio.finishBtn:G.textContent=o.desafio.nextBtn}ve();let ue=null;function ge(){if(!L&&!J){const ee=Date.now()-le-W,ie=Math.min(1,ee/(a.durationSeconds*1e3)),$=Math.floor(ie*100);h.style.width=`${$}%`,m.setAttribute("aria-valuenow",$.toString())}ue=requestAnimationFrame(ge)}ue=requestAnimationFrame(ge),x.addEventListener("click",()=>{L=!L,x.innerHTML="",L?(Ae=Date.now(),x.appendChild(ne("play",{size:10})),x.appendChild(document.createTextNode(` ${o.desafio.resumeBtn}`))):(W+=Date.now()-Ae,x.appendChild(ne("pause",{size:10})),x.appendChild(document.createTextNode(` ${o.desafio.pauseBtn}`)))});function He(ee,ie){J=!0,c(),ue&&cancelAnimationFrame(ue),Mt();const $=Math.round((Date.now()-le-W)/1e3);Ta("desafio",{challengeId:a.id,title:a.title,category:a.category,durationSeconds:$,completed:ee}),r.innerHTML="";const X=document.createElement("div");X.className="desafio-finish-state";const xe=document.createElement("h2");xe.className="desafio-finish-title",xe.textContent=o.desafio.doneTitle;const Se=document.createElement("p");Se.className="desafio-finish-text",Se.textContent=ie;const ye=document.createElement("button");ye.className="btn-step-next",ye.textContent=o.desafio.backToGarden,ye.addEventListener("click",()=>{window.location.hash="#/jardin"}),X.appendChild(E),X.appendChild(xe),X.appendChild(Se),X.appendChild(ye),r.appendChild(X),ye.focus()}return G.addEventListener("click",()=>{P<s-1?(P+=1,ve(),Mt()):He(!0,o.desafio.doneMessage)}),S.addEventListener("click",()=>{He(!1,o.desafio.quitWarmth)}),r.appendChild(T),r.appendChild(m),r.appendChild(C),r.appendChild(H),t.appendChild(r),()=>{c(),ue&&cancelAnimationFrame(ue),f.stop(),n.remove()}}const Gt={suave:{id:"suave",name:"Suave",subtitle:"4 seg - 6 seg",description:"Inhalar en 4, exhalar en 6. Ideal para aflojar el cuerpo y bajar un cambio.",phases:[{type:"inhalar",durationSeconds:4,label:"Tomá aire despacito por la nariz",salaLabel:"Inflamos como un globo"},{type:"exhalar",durationSeconds:6,label:"Soltá el aire lento por la boca",salaLabel:"Soltamos el aire como una brisa"}],cycleDurationSeconds:10},cuadrada:{id:"cuadrada",name:"Cuadrada",subtitle:"4 - 4 - 4 - 4",description:"Cuatro tiempos iguales con pausas suaves. Ayuda a despejar y ordenar la mente.",phases:[{type:"inhalar",durationSeconds:4,label:"Tomá aire despacito",salaLabel:"Tomamos aire juntos"},{type:"pausa",durationSeconds:4,label:"Sostené un instante sin apretar",salaLabel:"Esperamos quietitos como ranas"},{type:"exhalar",durationSeconds:4,label:"Soltá el aire despacito",salaLabel:"Soltamos el aire suave"},{type:"pausa",durationSeconds:4,label:"Un segundito en calma",salaLabel:"Quedamos en silencio"}],cycleDurationSeconds:16},corta:{id:"corta",name:"Corta",subtitle:"3 seg - 5 seg",description:"Rápida y liviana. Perfecta para un minuto entre una actividad y la siguiente.",phases:[{type:"inhalar",durationSeconds:3,label:"Aire adentro",salaLabel:"Aire adentro despacio"},{type:"exhalar",durationSeconds:5,label:"Aire afuera largo",salaLabel:"Soplamos como una pluma"}],cycleDurationSeconds:8}};function Pn(t,e,a,r=!1){const n=Math.max(0,e);if(n>=a){const p=t.phases[t.phases.length-1];return{isFinished:!0,currentPhaseIndex:t.phases.length-1,currentPhase:p,phaseElapsedSeconds:p.durationSeconds,phaseRemainingSeconds:0,phaseProgress:1,cycleIndex:Math.floor(a/t.cycleDurationSeconds),totalElapsedSeconds:a,totalDurationSeconds:a,totalProgress:1,displayText:r?"¡Muy bien, terminamos!":"Sesión completada con calma"}}const d=n%t.cycleDurationSeconds,c=Math.floor(n/t.cycleDurationSeconds);let T=0,l=0,S=t.phases[0];for(let p=0;p<t.phases.length;p++){const v=t.phases[p];if(d<T+v.durationSeconds){l=p,S=v;break}T+=v.durationSeconds}const m=d-T,h=Math.max(0,S.durationSeconds-m),E=Math.min(1,Math.max(0,m/S.durationSeconds)),M=Math.min(1,Math.max(0,n/a)),u=r?S.salaLabel:S.label;return{isFinished:!1,currentPhaseIndex:l,currentPhase:S,phaseElapsedSeconds:m,phaseRemainingSeconds:h,phaseProgress:E,cycleIndex:c,totalElapsedSeconds:n,totalDurationSeconds:a,totalProgress:M,displayText:u}}function qn(t){const e=document.createElement("section");e.className="respirar-view screen-fade-in",e.setAttribute("aria-label",o.respirar.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);let r=null;const n=async()=>{var P;try{"wakeLock"in navigator&&typeof((P=navigator.wakeLock)==null?void 0:P.request)=="function"&&(r=await navigator.wakeLock.request("screen"))}catch{}},i=()=>{try{r&&typeof r.release=="function"&&(r.release(),r=null)}catch{}},d=document.createElement("nav");d.className="respirar-nav";const c=document.createElement("button");c.className="respirar-back-btn",c.textContent=o.app.back,c.setAttribute("aria-label","Volver a la selección de pausa"),c.addEventListener("click",()=>{window.location.hash="#/pausa"}),d.appendChild(c);let T="suave",l=1,S=!1;const m=document.createElement("div");m.className="respirar-setup";const h=document.createElement("header");h.className="setup-header";const E=document.createElement("h1");E.className="setup-title",E.textContent=o.respirar.title;const M=document.createElement("p");M.className="setup-subtitle",M.textContent=o.respirar.subtitle,h.appendChild(E),h.appendChild(M);const u=document.createElement("p");u.className="setup-section-label",u.textContent=o.respirar.patternLabel;const p=document.createElement("div");p.className="options-row",p.setAttribute("role","radiogroup"),p.setAttribute("aria-label",o.respirar.patternLabel);const v=[];Object.keys(Gt).forEach(P=>{const s=Gt[P],L=document.createElement("button");L.className=`option-btn ${P===T?"active":""}`,L.setAttribute("role","radio"),L.setAttribute("aria-checked",P===T?"true":"false"),L.innerHTML=`<strong>${s.name}</strong><span>${s.subtitle}</span>`,L.addEventListener("click",()=>{T=P,v.forEach(J=>{J.classList.remove("active"),J.setAttribute("aria-checked","false")}),L.classList.add("active"),L.setAttribute("aria-checked","true")}),v.push(L),p.appendChild(L)});const g=document.createElement("p");g.className="setup-section-label",g.textContent=o.respirar.durationLabel;const f=document.createElement("div");f.className="options-row",f.setAttribute("role","radiogroup"),f.setAttribute("aria-label",o.respirar.durationLabel);const C=[{min:1,label:o.respirar.minute1},{min:2,label:o.respirar.minute2},{min:3,label:o.respirar.minute3}],y=[];C.forEach(P=>{const s=document.createElement("button");s.className=`option-btn ${P.min===l?"active":""}`,s.setAttribute("role","radio"),s.setAttribute("aria-checked",P.min===l?"true":"false"),s.textContent=P.label,s.addEventListener("click",()=>{l=P.min,y.forEach(L=>{L.classList.remove("active"),L.setAttribute("aria-checked","false")}),s.classList.add("active"),s.setAttribute("aria-checked","true")}),y.push(s),f.appendChild(s)});const k=document.createElement("label");k.className="sala-switch-row";const w=document.createElement("div");w.className="sala-label-wrap";const A=document.createElement("span");A.className="sala-label-title",A.textContent=o.respirar.salaModeTitle;const H=document.createElement("span");H.className="sala-label-desc",H.textContent=o.respirar.salaModeDesc,w.appendChild(A),w.appendChild(H);const G=document.createElement("input");G.type="checkbox",G.className="sala-checkbox",G.checked=S,G.addEventListener("change",()=>{S=G.checked}),k.appendChild(w),k.appendChild(G);const R=document.createElement("p");R.className="respirar-warning",R.textContent=o.respirar.warning;const x=document.createElement("button");x.className="btn-start-breathing",x.appendChild(ne("play",{size:12})),x.appendChild(document.createTextNode(` ${o.respirar.startBtn}`)),m.appendChild(h),m.appendChild(u),m.appendChild(p),m.appendChild(g),m.appendChild(f),m.appendChild(k),m.appendChild(R),m.appendChild(x);let Y=null;function F(){n(),e.innerHTML="";const P=document.createElement("div");P.className="breathing-active-wrap";const s=document.createElement("div");s.className="respirar-nav";const L=document.createElement("button");L.className="respirar-back-btn",L.textContent=o.respirar.quitBtn,s.appendChild(L);const J=document.createElement("div");J.className="breathing-circle-container";const le=document.createElement("div");le.className="breathing-orb";const W=3,{canvas:Ae,ctx:ve}=Oe(32*W,32*W),ue=ce(Da),ge=ce(Ya),He=ce(_t);le.appendChild(Ae),J.appendChild(le);const ee=document.createElement("p");ee.className=`breathing-phase-text ${S?"sala-mode":""}`,ee.setAttribute("aria-live","polite");const ie=document.createElement("div");ie.className="breathing-controls";const $=document.createElement("button");$.className="btn-b-control secondary",$.appendChild(ne("pause",{size:10})),$.appendChild(document.createTextNode(` ${o.respirar.pauseBtn}`)),ie.appendChild($),P.appendChild(s),P.appendChild(ee),P.appendChild(J),P.appendChild(ie),e.appendChild(P);const X=Gt[T],xe=l*60,Se=Date.now();let ye=0,it=0,Re=!1,De="";function Ye(Ge,te){Y&&cancelAnimationFrame(Y),i(),Mt();const Me=Math.round((Date.now()-Se-ye)/1e3);Ta("respiracion",{pattern:X.id,durationSeconds:Me,salaMode:S,completed:Ge}),e.innerHTML="";const ze=document.createElement("div");ze.className="respirar-setup",ze.style.textAlign="center";const be=document.createElement("h2");be.className="setup-title",be.textContent=o.respirar.doneTitle;const je=document.createElement("p");je.className="setup-subtitle",je.textContent=te;const de=document.createElement("button");de.className="btn-start-breathing",de.textContent=o.respirar.backToGarden,de.addEventListener("click",()=>{window.location.hash="#/jardin"}),ze.appendChild(be),ze.appendChild(je),ze.appendChild(de),e.appendChild(ze),de.focus()}$.addEventListener("click",()=>{Re=!Re,$.innerHTML="",Re?(it=Date.now(),$.appendChild(ne("play",{size:10})),$.appendChild(document.createTextNode(` ${o.respirar.resumeBtn}`))):(ye+=Date.now()-it,$.appendChild(ne("pause",{size:10})),$.appendChild(document.createTextNode(` ${o.respirar.pauseBtn}`)))}),L.addEventListener("click",()=>{Ye(!1,o.respirar.quitWarmth)});function Ue(){if(!Re){const Ge=(Date.now()-Se-ye)/1e3,te=Pn(X,Ge,xe,S);if(te.isFinished){Ye(!0,S?o.respirar.doneMessageSala:o.respirar.doneMessage);return}te.currentPhase.type!==De&&(De=te.currentPhase.type,Mt()),ee.textContent=te.displayText;let Me=.85;te.currentPhase.type==="inhalar"?Me=.85+.35*te.phaseProgress:te.currentPhase.type==="pausa"?Me=1.2:te.currentPhase.type==="exhalar"&&(Me=1.2-.35*te.phaseProgress),le.style.transform=`scale(${Me})`,ve.clearRect(0,0,32*W,32*W),te.currentPhase.type==="inhalar"?re(ve,ue,0,0,W):te.currentPhase.type==="exhalar"?re(ve,ge,0,0,W):re(ve,He,0,0,W)}Y=requestAnimationFrame(Ue)}Mt(),Y=requestAnimationFrame(Ue)}return x.addEventListener("click",()=>{F()}),e.appendChild(d),e.appendChild(m),t.appendChild(e),()=>{i(),Y&&cancelAnimationFrame(Y),a.remove()}}function In(t){t.innerHTML="";const e=document.createElement("section");e.className="coleccion-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.coleccion.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=Le(),n=new Set(r.obtainedItemIds),i=new Map(r.placedDecorations.map(m=>[m.catalogId,m])),d=At.filter(m=>n.has(m.id)),c=document.createElement("div");c.className="coleccion-top";const T=document.createElement("button");T.className="back-btn",T.textContent=o.coleccion.back,T.setAttribute("aria-label","Volver al jardín"),T.addEventListener("click",()=>{window.location.hash="#/jardin"});const l=document.createElement("h1");l.className="coleccion-title",l.textContent=o.coleccion.title;const S=document.createElement("button");if(S.className="btn-acomodar-top",S.textContent=o.jardin.decorarBtn,S.setAttribute("aria-label","Acomodar elementos en el jardín"),S.addEventListener("click",()=>{window.location.hash="#/jardin?modo=acomodar"}),c.appendChild(T),c.appendChild(l),c.appendChild(S),e.appendChild(c),d.length===0){const m=document.createElement("div");m.className="empty-card";const h=document.createElement("p");h.className="empty-text",h.textContent=o.coleccion.emptyHint,m.appendChild(h),e.appendChild(m)}else{const m=["visitantes","hongos","plantas","agua","cielo","cositas"];for(const h of m){const E=d.filter(v=>v.category===h);if(E.length===0)continue;const M=document.createElement("div");M.className="category-section";const u=document.createElement("h2");u.className="category-title",u.textContent=lo[h],M.appendChild(u);const p=document.createElement("div");p.className="items-grid";for(const v of E){const g=Dn(v,i.has(v.id));p.appendChild(g)}M.appendChild(p),e.appendChild(M)}}return t.appendChild(e),()=>{a.remove()}}function Dn(t,e){const a=document.createElement("div");a.className="item-card";const r=document.createElement("div");r.className="item-sprite-wrap";const{canvas:n,ctx:i}=Oe(48,48),d=ce(t.sprite);re(i,d,0,0,3),r.appendChild(n);const c=document.createElement("div");c.className="item-info";const T=document.createElement("h3");T.className="item-name",T.textContent=t.name;const l=document.createElement("p");if(l.className="item-desc",l.textContent=t.description,c.appendChild(T),c.appendChild(l),e){const m=document.createElement("span");m.className="item-badge",m.textContent=o.coleccion.placedBadge,c.appendChild(m)}const S=document.createElement("button");return S.className="item-action-btn",S.textContent=o.jardin.decorarBtn,S.setAttribute("aria-label",`Acomodar ${t.name} en el jardín`),S.addEventListener("click",()=>{window.location.hash=`#/jardin?modo=acomodar&item=${t.id}`}),a.appendChild(r),a.appendChild(c),a.appendChild(S),a}const ta={1:"Lunes",2:"Martes",3:"Miércoles",4:"Jueves",5:"Viernes",6:"Sábado",7:"Domingo"},Yn={voz:"Voz",cuerpo:"Cuerpo",silencio:"Silencio",respiracion:"Respiración",animo:"Ánimo"},aa=["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"];function zt(t){const e=t.getFullYear(),a=String(t.getMonth()+1).padStart(2,"0"),r=String(t.getDate()).padStart(2,"0");return`${e}-${a}-${r}`}function Vn(t){const[e,a,r]=t.split("-").map(Number);return new Date(e,a-1,r)}function _n(t){const e=new Date(t.getFullYear(),t.getMonth(),t.getDate()),a=e.getDay(),r=a===0?-6:1-a;return e.setDate(e.getDate()+r),e}function On(t,e){const a=t.getDate(),r=e.getDate(),n=aa[t.getMonth()],i=aa[e.getMonth()],d=t.getFullYear(),c=e.getFullYear();return n===i&&d===c?`Semana del ${a} al ${r} de ${n}`:d===c?`Semana del ${a} de ${n} al ${r} de ${i}`:`Semana del ${a} de ${n} (${d}) al ${r} de ${i} (${c})`}function Un({entries:t,referenceDate:e=new Date,weekOffset:a=0,includeWeekend:r=!1}){const n=Math.min(0,a),i=_n(e),d=new Date(i);d.setDate(d.getDate()+n*7);const c=r?7:5,T=new Date(d);T.setDate(T.getDate()+(c-1));const l=n===0,S=n<0,m=[],h=[];for(let f=0;f<c;f++){const C=new Date(d);C.setDate(C.getDate()+f);const y=zt(C);h.push(y);const k=f+1,w=ta[k],A=t.filter(R=>R.date===y&&(R.type==="checkin"||R.type==="diario")).sort((R,x)=>x.createdAt.localeCompare(R.createdAt));let H=null;for(const R of A)if("mood"in R.data&&R.data.mood){H=R.data.mood;break}const G=H?`${w}: ${H}`:w;m.push({date:y,dayNumber:k,dayName:w,mood:H,accessibleLabel:G})}const E=[],M=new Set(h),u=t.filter(f=>f.type==="diario"&&M.has(f.date)).sort((f,C)=>f.date!==C.date?C.date.localeCompare(f.date):C.createdAt.localeCompare(f.createdAt));for(const f of u){const C=f.data;if(C.lindo&&C.lindo.trim().length>0){const k=Vn(f.date).getDay(),w=k===0?7:k;if(E.push({dayName:ta[w],text:C.lindo.trim(),date:f.date}),E.length>=3)break}}const p=new Set,v=t.filter(f=>(f.type==="desafio"||f.type==="respiracion")&&M.has(f.date));for(const f of v)if(f.type==="respiracion")p.add("Respiración");else if(f.type==="desafio"&&"category"in f.data){const C=f.data.category,y=Yn[C]??C;p.add(y)}const g=Array.from(p).sort();return{startDate:zt(d),endDate:zt(T),label:On(d,T),isCurrentWeek:l,canGoNext:S,days:m,niceMoments:E,caredCategories:g}}const Lt={MIN_DAY_RECORDS:5,THRESHOLD_RATIO:.7},Wn={1:"los lunes",2:"los martes",3:"los miércoles",4:"los jueves",5:"los viernes",6:"los sábados",7:"los domingos"},$n=new Set(["contenta","tranquila"]),Fn=new Set(["cansada","tensa","triste"]);function Jn(t){const[e,a,r]=t.split("-").map(Number),i=new Date(e,a-1,r).getDay();return i===0?7:i}function Xn(t,e=[]){var T;const a=new Set(e),r=new Map,n=[...t].filter(l=>(l.type==="checkin"||l.type==="diario")&&"mood"in l.data&&l.data.mood).sort((l,S)=>l.createdAt.localeCompare(S.createdAt));for(const l of n)"mood"in l.data&&l.data.mood&&r.set(l.date,l.data.mood);const i=new Map;for(let l=1;l<=7;l++)i.set(l,[]);for(const[l,S]of r.entries()){const m=Jn(l);(T=i.get(m))==null||T.push(S)}const d=[],c=[];for(let l=1;l<=7;l++){const S=i.get(l)??[];if(S.length<Lt.MIN_DAY_RECORDS)continue;const m=S.length,h=S.filter(v=>$n.has(v)).length,E=S.filter(v=>Fn.has(v)).length,M=h/m,u=E/m,p=Wn[l];if(M>=Lt.THRESHOLD_RATIO){const v=`pattern-pos-${l}`;a.has(v)||d.push({id:v,kind:"positiva",dayOfWeek:l,dayName:p,text:`Parece que ${p} se sienten más tranquilos. Es solo lo que fuiste anotando.`})}if(u>=Lt.THRESHOLD_RATIO){const v=`pattern-dif-${l}`;a.has(v)||c.push({id:v,kind:"dificil",dayOfWeek:l,dayName:p,text:`Parece que ${p} el día se siente más cargado. Es solo lo que fuiste anotando.`,actionLabel:"¿Querés ponerte una pausa ese día?",actionRoute:`#/recordatorios?dia=${l}`})}}return d.length>0?d[0]:c.length>0?c[0]:null}function Qn(t){t.innerHTML="";let e=0,a=Le();const r=document.createElement("section");r.className="semana-screen",r.setAttribute("role","main"),r.setAttribute("aria-label",o.semana.title);const n=document.createElement("style");n.textContent=`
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
  `,document.head.appendChild(n);const i=document.createElement("div");i.className="semana-top-bar";const d=document.createElement("button");d.className="back-btn",d.textContent=o.app.back,d.setAttribute("aria-label","Volver al jardín"),d.addEventListener("click",()=>{window.location.hash="#/jardin"});const c=document.createElement("h1");c.className="semana-title",c.textContent=o.semana.title,i.appendChild(d),i.appendChild(c),r.appendChild(i);const T=document.createElement("div");T.style.cssText="display: flex; flex-direction: column; gap: var(--space-md); width: 100%;",r.appendChild(T);const l=()=>{T.innerHTML="";const S=Nt().data??[],m=Un({entries:S,weekOffset:e,includeWeekend:a.weekShowWeekend}),h=document.createElement("div");h.className="week-nav",h.setAttribute("aria-label","Navegación de semanas");const E=document.createElement("button");E.className="week-nav-btn",E.textContent="← Anterior",E.setAttribute("aria-label","Ver semana anterior"),E.addEventListener("click",()=>{e--,l()});const M=document.createElement("p");M.className="week-nav-label",M.textContent=m.label;const u=document.createElement("button");u.className="week-nav-btn",u.textContent="Siguiente →",u.setAttribute("aria-label","Ver semana siguiente"),u.disabled=!m.canGoNext,u.addEventListener("click",()=>{m.canGoNext&&(e++,l())}),h.appendChild(E),h.appendChild(M),h.appendChild(u),T.appendChild(h);const p=document.createElement("ul");p.className="days-strip",p.setAttribute("role","list"),p.setAttribute("aria-label","Días de la semana");for(const w of m.days){const A=document.createElement("li");A.className="day-strip-item",A.setAttribute("role","listitem"),A.setAttribute("aria-label",w.accessibleLabel);const H=document.createElement("span");H.className="day-strip-name",H.textContent=w.dayName.slice(0,3);const{canvas:G,ctx:R}=Oe(28,28);if(G.className="day-strip-canvas",G.setAttribute("aria-hidden","true"),w.mood){const x=ft[w.mood],Y=ce(x);re(R,Y,4,5,1)}else{const x=ce(Ua);re(R,x,6,6,1)}A.appendChild(H),A.appendChild(G),p.appendChild(A)}if(T.appendChild(p),m.niceMoments.length>0){const w=document.createElement("div");w.className="content-card";const A=document.createElement("h2");A.className="card-title",A.textContent=o.semana.niceTitle,w.appendChild(A);for(const H of m.niceMoments){const G=document.createElement("div");G.className="nice-quote-item";const R=document.createElement("span");R.className="nice-quote-day",R.textContent=H.dayName;const x=document.createElement("p");x.className="nice-quote-text",x.textContent=`“${H.text}”`,G.appendChild(R),G.appendChild(x),w.appendChild(G)}T.appendChild(w)}if(m.caredCategories.length>0){const w=document.createElement("div");w.className="content-card";const A=document.createElement("h2");A.className="card-title",A.textContent=o.semana.caredTitle;const H=document.createElement("p");H.className="card-subtitle",H.textContent=o.semana.caredSubtitle;const G=document.createElement("div");G.className="cared-pills";for(const R of m.caredCategories){const x=document.createElement("span");x.className="cared-pill",x.textContent=R,G.appendChild(x)}w.appendChild(A),w.appendChild(H),w.appendChild(G),T.appendChild(w)}if(a.showPatterns){const w=Xn(S,a.dismissedPatternIds);if(w){const A=document.createElement("div");A.className="pattern-card";const H=document.createElement("h2");H.className="card-title",H.textContent=o.semana.patternsTitle;const G=document.createElement("p");if(G.className="pattern-text",G.textContent=w.text,A.appendChild(H),A.appendChild(G),w.actionLabel&&w.actionRoute){const x=document.createElement("a");x.className="pattern-action-btn",x.href=w.actionRoute,x.textContent=w.actionLabel,A.appendChild(x)}const R=document.createElement("button");R.type="button",R.className="pattern-dismiss-btn",R.textContent=o.semana.dismissPatternBtn,R.addEventListener("click",()=>{a={...a,dismissedPatternIds:[...a.dismissedPatternIds,w.id]},Z(a),A.remove()}),A.appendChild(R),T.appendChild(A)}}const v=o.semana.closingQuotes,g=Math.abs(e)%v.length,f=document.createElement("div");f.className="closing-quote-card";const C=document.createElement("p");C.className="closing-quote-text",C.textContent=v[g],f.appendChild(C),T.appendChild(f);const y=document.createElement("div");y.className="help-link-wrap";const k=document.createElement("a");k.className="help-link",k.href="#/ayuda",k.textContent=o.semana.helpLink,y.appendChild(k),T.appendChild(y)};return l(),t.appendChild(r),()=>{n.remove()}}function Kn(t){t.innerHTML="";let e=Le();const a=[...e.reminders],n=window.location.hash.match(/dia=(\d)/);if(n&&n[1]){const x=parseInt(n[1],10);if(x>=1&&x<=7){const Y=a.find(F=>F.id==="media-jornada");Y&&!Y.days.includes(x)&&(Y.enabled=!0,Y.days.push(x),e={...e,reminders:a},Z(e))}}const i=document.createElement("section");i.className="recordatorios-screen",i.setAttribute("role","main"),i.setAttribute("aria-label",o.recordatorios.title);const d=document.createElement("style");d.textContent=`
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
  `,document.head.appendChild(d);const c=document.createElement("button");c.className="back-btn",c.textContent=o.recordatorios.backToSettings,c.setAttribute("aria-label","Volver a ajustes"),c.addEventListener("click",()=>{window.location.hash="#/ajustes"});const T=document.createElement("header");T.className="rec-header";const l=document.createElement("h1");l.className="rec-title",l.textContent=o.recordatorios.title;const S=document.createElement("p");S.className="rec-subtitle",S.textContent=o.recordatorios.subtitle,T.appendChild(l),T.appendChild(S);const m=document.createElement("p");m.className="toast-label";const h=x=>{m.textContent=x,setTimeout(()=>{m.textContent=""},2500)},E=document.createElement("div");E.className="vacation-card";const M=document.createElement("label");M.className="toggle-row";const u=document.createElement("div"),p=document.createElement("h2");p.className="toggle-title",p.textContent=o.recordatorios.vacationLabel;const v=document.createElement("p");v.className="toggle-desc",v.textContent=o.recordatorios.vacationDesc,u.appendChild(p),u.appendChild(v);const g=document.createElement("input");g.type="checkbox",g.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",g.checked=e.vacationMode,g.addEventListener("change",()=>{e={...e,vacationMode:g.checked},Z(e),h(o.recordatorios.saveSuccess)}),M.appendChild(u),M.appendChild(g),E.appendChild(M);const f=document.createElement("div");f.className="reminders-list";const C=["L","M","M","J","V","S","D"];a.forEach(x=>{const Y=document.createElement("div");Y.className="reminder-card";const F=document.createElement("div");F.className="reminder-top";const P=document.createElement("h2");P.className="reminder-name",P.textContent=x.name;const s=document.createElement("input");s.type="checkbox",s.style.cssText="width: 22px; height: 22px; accent-color: var(--color-bosque); cursor: pointer;",s.checked=x.enabled,s.setAttribute("aria-label",`Activar ${x.name}`),F.appendChild(P),F.appendChild(s),Y.appendChild(F);const L=document.createElement("div");L.className="reminder-body",L.style.display=x.enabled?"flex":"none";const J=document.createElement("div");J.className="field-row";const le=document.createElement("label");le.className="field-label",le.textContent=o.recordatorios.timeLabel;const W=document.createElement("input");W.type="time",W.className="time-input",W.value=x.time,W.addEventListener("change",()=>{W.value&&(x.time=W.value,pa(x)&&(e={...e,reminders:a},Z(e),h(o.recordatorios.saveSuccess)))}),J.appendChild(le),J.appendChild(W),L.appendChild(J);const Ae=document.createElement("div");Ae.className="field-row";const ve=document.createElement("label");ve.className="field-label",ve.textContent=o.recordatorios.daysLabel;const ue=document.createElement("div");ue.className="days-row";for(let ie=1;ie<=7;ie++){const $=ie,X=document.createElement("button");X.type="button",X.className=`day-pill-btn ${x.days.includes($)?"selected":""}`,X.textContent=C[ie-1],X.setAttribute("aria-label",`Día ${C[ie-1]}`),X.addEventListener("click",()=>{x.days.includes($)?x.days.length>1&&(x.days=x.days.filter(xe=>xe!==$)):x.days=[...x.days,$].sort((xe,Se)=>xe-Se),X.classList.toggle("selected",x.days.includes($)),e={...e,reminders:a},Z(e),h(o.recordatorios.saveSuccess)}),ue.appendChild(X)}Ae.appendChild(ve),Ae.appendChild(ue),L.appendChild(Ae);const ge=document.createElement("div");ge.className="field-row";const He=document.createElement("label");He.className="field-label",He.textContent=o.recordatorios.textLabel;const ee=document.createElement("input");ee.type="text",ee.maxLength=40,ee.className="text-input",ee.value=x.eventText,ee.addEventListener("change",()=>{const ie=ee.value.trim();x.eventText=ie.length>0?ie.slice(0,40):"Una pausa para mí",e={...e,reminders:a},Z(e),h(o.recordatorios.saveSuccess)}),ge.appendChild(He),ge.appendChild(ee),L.appendChild(ge),s.addEventListener("change",()=>{x.enabled=s.checked,L.style.display=x.enabled?"flex":"none",e={...e,reminders:a},Z(e),h(o.recordatorios.saveSuccess)}),Y.appendChild(L),f.appendChild(Y)});const y=document.createElement("div");y.className="export-section";const k=document.createElement("button");k.type="button",k.className="export-btn",k.appendChild(ne("bell",{size:16})),k.appendChild(document.createTextNode(o.recordatorios.exportIcsBtn)),k.addEventListener("click",()=>{if(!a.some(L=>L.enabled)){alert("Activá al menos un recordatorio arriba antes de descargar el calendario.");return}const Y=Qa(a),F=new Blob([Y],{type:"text/calendar;charset=utf-8"}),P=URL.createObjectURL(F),s=document.createElement("a");s.href=P,s.download="rorogarden_recordatorios.ics",document.body.appendChild(s),s.click(),document.body.removeChild(s),URL.revokeObjectURL(P),h("Archivo .ics descargado.")});const w=document.createElement("p");w.className="toggle-desc",w.textContent=o.recordatorios.exportIcsDesc;const A=document.createElement("div");A.className="instructions-card";const H=document.createElement("h3");H.className="inst-title",H.textContent=o.recordatorios.instructionsTitle;const G=document.createElement("p");G.className="inst-text",G.textContent=o.recordatorios.instructionsAndroid;const R=document.createElement("p");return R.className="inst-text",R.textContent=o.recordatorios.instructionsIos,A.appendChild(H),A.appendChild(G),A.appendChild(R),y.appendChild(k),y.appendChild(w),y.appendChild(A),i.appendChild(c),i.appendChild(T),i.appendChild(E),i.appendChild(f),i.appendChild(y),i.appendChild(m),t.appendChild(i),()=>{d.remove()}}const Zn=[{id:"emergencias-911",name:"Emergencias 911",description:"Atención inmediata ante situaciones de riesgo o peligro.",phone:"911",phoneDisplay:"911",scope:"Nacional (Argentina)"},{id:"linea-135",name:"Línea 135 (Centro de Asistencia al Suicida)",description:"Acompañamiento y escucha para momentos de crisis.",phone:"135",phoneDisplay:"135",scope:"Gratuita desde CABA y Gran Buenos Aires",note:"Línea directa para el área metropolitana."},{id:"cas-resto-pais-1",name:"Centro de Asistencia al Suicida (resto del país)",description:"Acompañamiento telefónico nacional.",phone:"+541152751135",phoneDisplay:"(011) 5275-1135",scope:"Todo el país"},{id:"cas-resto-pais-0800",name:"Centro de Asistencia al Suicida (0800 nacional)",description:"Acompañamiento telefónico gratuito para todo el país.",phone:"08003451435",phoneDisplay:"0800 345 1435",scope:"Todo el país"}],er=[];function tr(t){t.innerHTML="";const e=document.createElement("section");e.className="ayuda-screen",e.setAttribute("role","main"),e.setAttribute("aria-label",o.ayuda.title);const a=document.createElement("style");a.textContent=`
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
  `,document.head.appendChild(a);const r=document.createElement("button");r.className="back-btn",r.textContent=o.app.back,r.setAttribute("aria-label","Volver a la pantalla anterior"),r.addEventListener("click",()=>{window.history.length>1?window.history.back():window.location.hash="#/ajustes"});const n=document.createElement("header");n.className="ayuda-header";const i=document.createElement("h1");i.className="ayuda-title",i.textContent=o.ayuda.title;const d=document.createElement("p");d.className="ayuda-subtitle",d.textContent=o.ayuda.subtitle,n.appendChild(i),n.appendChild(d);const c=document.createElement("div");c.className="warmth-card";const T=document.createElement("p");T.className="warmth-text",T.textContent=o.ayuda.talkWarmth;const l=document.createElement("p");l.className="warmth-text",l.style.fontWeight="600",l.textContent=o.ayuda.emergencyNote,c.appendChild(T),c.appendChild(l);const S=document.createElement("div");S.className="resources-list",S.setAttribute("role","region"),S.setAttribute("aria-label","Líneas oficiales de ayuda");for(const M of Zn){const u=document.createElement("article");u.className="resource-card";const p=document.createElement("h2");p.className="resource-name",p.textContent=M.name;const v=document.createElement("p");v.className="resource-desc",v.textContent=M.description;const g=document.createElement("p");g.className="resource-scope",g.textContent=`Alcance: ${M.scope}`;const f=document.createElement("a");f.className="resource-call-btn",f.href=`tel:${M.phone}`,f.setAttribute("aria-label",`Llamar a ${M.name} al ${M.phoneDisplay}`);const C=ne("bell",{size:14});if(f.appendChild(C),f.appendChild(document.createTextNode(`Llamar: ${M.phoneDisplay}`)),u.appendChild(p),u.appendChild(v),u.appendChild(g),M.note){const y=document.createElement("p");y.className="resource-scope",y.textContent=M.note,u.appendChild(y)}u.appendChild(f),S.appendChild(u)}const m=document.createElement("div");m.className="local-section";const h=document.createElement("h3");h.className="local-title",h.textContent=o.ayuda.localResourcesTitle;const E=document.createElement("p");return E.className="local-empty",E.textContent=er.length>0?"Recursos configurados para tu área.":o.ayuda.localResourcesEmpty,m.appendChild(h),m.appendChild(E),e.appendChild(r),e.appendChild(n),e.appendChild(c),e.appendChild(S),e.appendChild(m),t.appendChild(e),()=>{a.remove()}}const wa="roro_bienvenida_done";function ar(){try{return localStorage.getItem(wa)==="true"}catch{return!1}}function or(){try{localStorage.setItem(wa,"true")}catch{}}function nr(t){var d;const e=o.bienvenida;let a=0;const r=3;(d=navigator.storage)!=null&&d.persist&&navigator.storage.persist().catch(()=>{});function n(){or(),window.location.hash="#/jardin"}function i(){t.innerHTML="";const c=document.createElement("div");c.className="bienvenida-wrap",c.setAttribute("role","main"),c.setAttribute("aria-label",`Bienvenida, paso ${a+1} de ${r}`);const T=document.createElement("div");T.className="bienvenida-frog",T.setAttribute("aria-hidden","true"),T.textContent="🐸",c.appendChild(T);const l=document.createElement("div");l.className="bienvenida-dots",l.setAttribute("aria-label",`Paso ${a+1} de ${r}`);for(let u=0;u<r;u++){const p=document.createElement("span");p.className=`bienvenida-dot${u===a?" active":""}`,l.appendChild(p)}c.appendChild(l);const S=document.createElement("div");if(S.className="bienvenida-content",a===0){const u=document.createElement("h1");u.className="bienvenida-title",u.textContent=e.step1Title,S.appendChild(u);const p=document.createElement("p");p.className="bienvenida-text",p.textContent=e.step1Text,S.appendChild(p)}else if(a===1){const u=document.createElement("h1");u.className="bienvenida-title",u.textContent=e.step2Title,S.appendChild(u);const p=document.createElement("p");p.className="bienvenida-text",p.textContent=e.step2Text,S.appendChild(p);const v=document.createElement("p");v.className="bienvenida-note",v.textContent=e.step2Note,S.appendChild(v)}else{const u=document.createElement("h1");u.className="bienvenida-title",u.textContent=e.step3Title,S.appendChild(u);const p=document.createElement("p");p.className="bienvenida-text",p.textContent=e.step3Text,S.appendChild(p);const v=document.createElement("div");v.className="bienvenida-name-group";const g=document.createElement("label");g.className="bienvenida-name-label",g.htmlFor="bienvenida-frog-name",g.textContent=e.step3NameLabel,v.appendChild(g);const f=document.createElement("input");f.type="text",f.id="bienvenida-frog-name",f.className="bienvenida-name-input",f.placeholder=e.step3NamePlaceholder,f.maxLength=20,f.setAttribute("autocomplete","off"),v.appendChild(f),S.appendChild(v);const C=document.createElement("p");C.className="bienvenida-disclaimer",C.textContent=e.step3Disclaimer,S.appendChild(C),c.dataset.isLastStep="true",c.dataset.inputId="bienvenida-frog-name"}c.appendChild(S);const m=document.createElement("div");m.className="bienvenida-btn-row";const h=a===r-1,E=document.createElement("button");if(E.className="btn-ghost bienvenida-skip",E.textContent=h?e.finishBtn:e.skipBtn,E.type="button",E.addEventListener("click",async()=>{if(h){const u=t.querySelector("#bienvenida-frog-name"),p=(u==null?void 0:u.value.trim())||"";if(p){const v=await Le();v.frogName=p.slice(0,20),v.frogNameAnswered=!0,await Z(v)}}n()}),m.appendChild(E),h){const u=document.createElement("button");u.className="btn-primary bienvenida-next",u.textContent=e.enterBtn,u.type="button",u.addEventListener("click",async()=>{const p=t.querySelector("#bienvenida-frog-name"),v=(p==null?void 0:p.value.trim())||"";if(v){const g=await Le();g.frogName=v.slice(0,20),g.frogNameAnswered=!0,await Z(g)}n()}),m.appendChild(u)}else{const u=document.createElement("button");u.className="btn-primary bienvenida-next",u.textContent=e.nextBtn,u.type="button",u.addEventListener("click",()=>{a++,i();const p=t.querySelector(".bienvenida-title");p==null||p.focus()}),m.appendChild(u)}if(c.appendChild(m),t.appendChild(c),!document.getElementById("bienvenida-styles")){const u=document.createElement("style");u.id="bienvenida-styles",u.textContent=`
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
      `,document.head.appendChild(u)}document.title=`RoRoGarden — Bienvenida (${a+1}/${r})`;const M=t.querySelector(".bienvenida-title");M&&(M.tabIndex=-1,setTimeout(()=>M.focus(),50))}return i(),()=>{}}const rr="1.0.0";function ir(t){const e=o.acerca;t.innerHTML="",document.title="RoRoGarden — Acerca de";const a=document.createElement("div");a.className="acerca-wrap";const r=document.createElement("div");r.className="acerca-header";const n=document.createElement("button");n.className="back-btn",n.type="button",n.textContent=e.back,n.setAttribute("aria-label","Volver"),n.addEventListener("click",()=>history.back()),r.appendChild(n);const i=document.createElement("h1");i.className="section-title",i.textContent=e.title,i.tabIndex=-1,r.appendChild(i),a.appendChild(r);const d=document.createElement("div");d.className="acerca-card";const c=document.createElement("span");c.className="acerca-label",c.textContent=e.versionLabel+": ";const T=document.createElement("span");T.className="acerca-value",T.textContent=rr,d.appendChild(c),d.appendChild(T),a.appendChild(d);const l=oa(e.privacyTitle),S=document.createElement("p");S.className="acerca-text",S.textContent=e.privacyText,l.appendChild(S);const m=document.createElement("p");m.className="acerca-note",m.textContent=e.hostingNote,l.appendChild(m);const h=document.createElement("p");h.className="acerca-disclaimer",h.textContent=e.notTherapy,l.appendChild(h),a.appendChild(l);const E=oa(e.creditsTitle),M=document.createElement("p");M.className="acerca-text",M.textContent=e.creditsText,E.appendChild(M);const u=document.createElement("p");u.className="acerca-text",u.textContent=e.fontCredit,E.appendChild(u);const p=document.createElement("p");if(p.className="acerca-note",p.textContent=e.licenseNote,E.appendChild(p),a.appendChild(E),t.appendChild(a),!document.getElementById("acerca-styles")){const v=document.createElement("style");v.id="acerca-styles",v.textContent=`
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
    `,document.head.appendChild(v)}return setTimeout(()=>i.focus(),50),()=>{}}function oa(t){const e=document.createElement("section");e.className="acerca-section";const a=document.createElement("h2");return a.className="acerca-section-title",a.textContent=t,e.appendChild(a),e}function sr(t){const e=o.instalar;t.innerHTML="",document.title="RoRoGarden — Instalá la app";const a=window.matchMedia("(display-mode: standalone)").matches||navigator.standalone===!0,r=document.createElement("div");r.className="instalar-wrap";const n=document.createElement("div");n.className="instalar-header";const i=document.createElement("button");i.className="back-btn",i.type="button",i.textContent=e.back,i.setAttribute("aria-label","Volver"),i.addEventListener("click",()=>history.back()),n.appendChild(i);const d=document.createElement("h1");if(d.className="section-title",d.textContent=e.title,d.tabIndex=-1,n.appendChild(d),r.appendChild(n),a){const c=document.createElement("div");c.className="instalar-already",c.textContent=e.alreadyInstalled,c.setAttribute("role","status"),r.appendChild(c)}else{const c=document.createElement("div");c.className="instalar-why-card";const T=document.createElement("p");T.className="instalar-text",T.textContent=e.whyText,c.appendChild(T),r.appendChild(c);const l=window.__deferredInstallPrompt;if(l){const h=document.createElement("button");h.className="btn-primary instalar-native-btn",h.textContent=e.installBtnLabel,h.type="button",h.addEventListener("click",async()=>{l.prompt();const{outcome:E}=await l.userChoice;if(E==="accepted"){window.__deferredInstallPrompt=null,r.innerHTML="";const M=document.createElement("p");M.className="instalar-already",M.textContent=e.alreadyInstalled,M.setAttribute("role","status"),r.appendChild(M)}}),r.appendChild(h)}const S=na(e.androidTitle,e.androidSteps);r.appendChild(S);const m=na(e.iosTitle,e.iosSteps);r.appendChild(m)}if(t.appendChild(r),!document.getElementById("instalar-styles")){const c=document.createElement("style");c.id="instalar-styles",c.textContent=`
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
    `,document.head.appendChild(c)}return setTimeout(()=>d.focus(),50),()=>{}}function na(t,e){const a=document.createElement("section");a.className="instalar-section";const r=document.createElement("h2");r.className="instalar-section-title",r.textContent=t,a.appendChild(r);const n=document.createElement("ol");return n.className="instalar-steps",e.forEach(i=>{const d=document.createElement("li");d.className="instalar-step",d.textContent=i,n.appendChild(d)}),a.appendChild(n),a}function cr(t){const e=o.error;t.innerHTML="",document.title="RoRoGarden — Algo no salió bien";const a=document.createElement("div");a.className="error-wrap",a.setAttribute("role","main");const r=document.createElement("div");r.className="error-frog",r.setAttribute("aria-hidden","true"),r.textContent="🐸",a.appendChild(r);const n=document.createElement("h1");n.className="error-title",n.textContent=e.title,a.appendChild(n);const i=document.createElement("p");i.className="error-text",i.textContent=e.text,a.appendChild(i);const d=document.createElement("div");d.className="error-btn-row";const c=document.createElement("button");c.className="btn-primary",c.type="button",c.textContent=e.gardenBtn,c.addEventListener("click",()=>{window.location.hash="#/jardin"}),d.appendChild(c);const T=document.createElement("button");if(T.className="btn-ghost",T.type="button",T.textContent=e.reloadBtn,T.addEventListener("click",()=>{window.location.reload()}),d.appendChild(T),a.appendChild(d),t.appendChild(a),!document.getElementById("error-styles")){const l=document.createElement("style");l.id="error-styles",l.textContent=`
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
    `,document.head.appendChild(l)}n.tabIndex=-1,setTimeout(()=>n.focus(),50)}const se=document.getElementById("app");se.className="container";let me=null;window.addEventListener("beforeinstallprompt",t=>{t.preventDefault(),window.__deferredInstallPrompt=t});window.addEventListener("error",t=>{console.error("[RoRoGarden] Error no capturado:",t.error),$t()});window.addEventListener("unhandledrejection",t=>{console.error("[RoRoGarden] Promesa rechazada sin manejar:",t.reason),$t()});function $t(){if(me){try{me()}catch{}me=null}se.classList.remove("container-wide"),se.innerHTML="",cr(se)}function lr(){return(window.location.hash||"#/").split("?")[0]}function dr(){requestAnimationFrame(()=>{const t=se.querySelector('h1, [role="main"] h1, .section-title');t&&((!t.tabIndex||t.tabIndex<0)&&(t.tabIndex=-1),t.focus({preventScroll:!1}))})}function Ft(){const t=lr();if(me){try{me()}catch{}me=null}if(se.innerHTML="",se.classList.remove("container-wide"),(t==="#/"||t==="")&&!ar()){window.location.replace("#/bienvenida");return}try{if(t.startsWith("#/desafio")){const a=t.split("/")[2]||"";me=Bn(se,a)}else switch(t){case"#/bienvenida":me=nr(se);break;case"#/jardin":me=yn(se);break;case"#/micoleccion":me=In(se);break;case"#/semana":me=Qn(se);break;case"#/recordatorios":me=Kn(se);break;case"#/ayuda":me=tr(se);break;case"#/pausa":me=jn(se);break;case"#/respirar":me=qn(se);break;case"#/checkin":me=Mn(se);break;case"#/diario":me=En(se);break;case"#/historial":me=wn(se);break;case"#/ajustes":me=Gn(se);break;case"#/acerca":me=ir(se);break;case"#/instalar":me=sr(se);break;case"#/":me=Wa(se);break;default:window.location.replace("#/jardin");return}}catch(e){console.error("[RoRoGarden] Error renderizando ruta:",t,e),$t();return}dr()}if("serviceWorker"in navigator){const t=!!navigator.serviceWorker.controller;let e=!1,a=null;navigator.serviceWorker.addEventListener("controllerchange",()=>{t&&!e?(e=!0,window.location.reload()):document.dispatchEvent(new CustomEvent("swUpdated"))});const r=async()=>{try{const i=await navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"});a=i,i.waiting&&navigator.serviceWorker.controller&&i.waiting.postMessage({type:"SKIP_WAITING"}),i.addEventListener("updatefound",()=>{const d=i.installing;d&&d.addEventListener("statechange",()=>{d.state==="installed"&&navigator.serviceWorker.controller&&(i.waiting&&i.waiting.postMessage({type:"SKIP_WAITING"}),document.dispatchEvent(new CustomEvent("swUpdated")))})}),i.update().catch(()=>{})}catch{}};document.readyState==="complete"?r():window.addEventListener("load",()=>{r()},{once:!0});const n=()=>{(a?Promise.resolve(a):navigator.serviceWorker.ready).then(d=>{d.update().catch(()=>{})}).catch(()=>{})};document.addEventListener("visibilitychange",()=>{document.hidden||n()}),window.addEventListener("online",n),window.__swCheckUpdate=async()=>{try{const i=a??await navigator.serviceWorker.getRegistration("./")??await navigator.serviceWorker.ready;if(await i.update(),i.waiting)return"available";const d=c=>new Promise(T=>{const l=setTimeout(()=>T("available"),8e3);c.addEventListener("statechange",()=>{c.state==="installed"||c.state==="activated"?(clearTimeout(l),T("available")):c.state==="redundant"&&(clearTimeout(l),T("up-to-date"))})});return i.installing?await d(i.installing):await new Promise(c=>{const T=()=>{clearTimeout(l),i.installing?d(i.installing).then(c):c("available")},l=setTimeout(()=>{i.removeEventListener("updatefound",T),c(i.waiting?"available":"up-to-date")},1500);i.addEventListener("updatefound",T,{once:!0})})}catch{return"error"}},window.__swApplyUpdate=()=>{(a?Promise.resolve(a):navigator.serviceWorker.ready).then(d=>{d.waiting?(d.waiting.postMessage({type:"SKIP_WAITING"}),navigator.serviceWorker.addEventListener("controllerchange",()=>{window.location.reload()},{once:!0})):window.location.reload()}).catch(()=>window.location.reload())}}window.addEventListener("hashchange",Ft);window.addEventListener("popstate",Ft);Ft();window.addEventListener("storage",()=>{});document.addEventListener("storageQuotaExceeded",()=>{const t=o.storageFullWarning,e=document.createElement("div");e.setAttribute("role","alert"),e.style.cssText=`
    position: fixed; bottom: 0; left: 0; right: 0;
    background: var(--color-acento);
    color: var(--color-tinta);
    font-family: var(--font-ui);
    font-size: 14px;
    padding: 12px 16px;
    text-align: center;
    z-index: 999;
  `,e.textContent=t,document.body.appendChild(e),setTimeout(()=>e.remove(),8e3)});
