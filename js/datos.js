/* ====== EDITEN SOLO ESTE ARCHIVO PARA CAMBIAR EL CONTENIDO ====== */
const SITIO = {
  municipio:"San Miguel", departamento:"San Miguel",
  facultad:"Universidad Gerardo Barrios · Facultad de Ciencia y Tecnología · Ing. en Sistemas y Redes Informáticas",
  grupo:"Grupo A1SSP01 · Sociología General", docente:"Lic. Kevin Francisco Muñoz Paniagua",
  entrega:"sábado 12 de diciembre del 2026",
  integrantes:["Oscar Alexander Henríquez Serpas","Oscar Haroll Moreira Campos","Ricardo Alexander Chávez Martínez","Emerson Giancarlo Castro Pleitez","Emily María Quito Fuentes","Diego Alejandro Lovos Trujillo","Carlos Enrique González Vicente"],
  presentacion:"San Miguel es una ciudad del oriente de El Salvador, ubicada junto al volcán Chaparrastique (volcán de San Miguel) y dentro de la cuenca del Río Grande de San Miguel. Su territorio reúne paisajes naturales de gran valor ecológico y edificios históricos que guardan la memoria de generaciones, como la Parroquia San Francisco de Asís, antigua catedral de la ciudad.",
  proposito:"Reunir fichas técnicas del patrimonio natural y cultural de San Miguel, verificadas con fuentes escritas y con trabajo de campo, para conocerlo, valorarlo y conservarlo.",
  objetivo:"Documentar, verificar y difundir el patrimonio natural y cultural de San Miguel mediante fichas técnicas claras, con información confiable, imágenes con crédito y propuestas de conservación.",
  alcance:"El sitio incluye dos bienes: el Río Grande de San Miguel (patrimonio natural) y la Parroquia San Francisco de Asís, Antigua Catedral de San Miguel (patrimonio cultural material inmueble). La información proviene de fuentes documentales y de tres entrevistas realizadas el 10 de diciembre de 2026. No pretende cubrir todos los bienes del municipio.",
  portada:"img/portada/portada.jpg",
  videoEtapa3:{tipo:"youtube",qr:"qr/video-etapa3.png",src:"https://www.youtube.com/embed/BzRMKwqCR1Q",titulo:"Voces de nuestro municipio: historias y patrimonio que debemos conservar"},
  videoCierre:{tipo:"youtube",qr:"qr/video-etapa6.png",src:"https://www.youtube.com/embed/JQBlpwXB53U",titulo:"Etapa 6: video de cierre del proyecto"}
};
const FICHAS = [
 { id:"rio-grande-san-miguel", tipo:"Natural", nombre:"Río Grande de San Miguel", popular:"Río Grande",
   proteccion:"El cauce principal no es un Área Natural Protegida declarada bajo la Ley de Áreas Naturales Protegidas. Su cuenca y zonas de recarga se regulan mediante la Ley de Medio Ambiente y la Ley General de Recursos Hídricos. Tramos del río están incluidos en el sitio Ramsar Laguna El Jocotal; esto no significa que todo el cauce tenga designación Ramsar.",
   ubicacion:"Departamento de San Miguel, oriente de El Salvador. Desemboca en la Bahía de Jiquilisco (Usulután).",
   descripcion:"Es el principal río del oriente salvadoreño y da nombre a una extensa cuenca hidrográfica. Alimenta y drena humedales como la Laguna El Jocotal y recibe sus crecidas en época lluviosa. Su agua sostiene ecosistemas ribereños y el abastecimiento local, y al final de su recorrido llega a la Bahía de Jiquilisco.",
   valor:"Ecológico e hídrico: conecta humedales y la bahía, y sirve de ruta a especies como el róbalo, que remonta desde la bahía hasta la laguna. También tiene valor para las comunidades que dependen de su agua.",
   estado:"Amenazado por la contaminación: el PNUD identificó que los desechos sólidos que arrastra el río llegan a la Bahía de Jiquilisco, y que el problema requiere acción de todos los sectores.",
   conservacion:"Medidas de manejo: gestión integral de desechos sólidos, jornadas de limpieza, monitoreo de la calidad del agua, protección de las riberas y educación ambiental.",
   actores:"MARN, alcaldías, comunidades ribereñas, organizaciones y proyectos ambientales, pescadores y turismo.",
   campo:"El trabajo de campo de este proyecto se centró en el patrimonio cultural. La información de esta ficha proviene de fuentes documentales.",
   imagenes:[{src:"img/fichas/rio-grande-1.jpg",alt:"Río Grande de San Miguel rodeado de vegetación",credito:"Fotografía propia del equipo (autores: Oscar Enrique y Emerson Castro)",licencia:"Derechos del equipo"},{src:"img/fichas/rio-grande-2.jpg",alt:"Residuos sólidos en la orilla del río",credito:"Fotografía propia del equipo (autores: Oscar Enrique y Emerson Castro)",licencia:"Derechos del equipo"}],
   videos:[{tipo:"youtube",qr:"qr/video-etapa3.png",src:"https://www.youtube.com/embed/BzRMKwqCR1Q",titulo:"Voces de nuestro municipio: historias y patrimonio que debemos conservar"}],
   fuentes:["Convención de Ramsar. (s. f.). Ficha informativa de los humedales Ramsar: Área Natural Protegida Laguna El Jocotal [Sitio Ramsar n.º 970]. https://rsis.ramsar.org/RISapp/files/RISrep/SV970RISformer_170726.pdf","Ministerio de Medio Ambiente y Recursos Naturales [MARN]. (2017). Plan nacional de gestión integrada del recurso hídrico de El Salvador con énfasis en zonas prioritarias: Región hidrográfica Río Grande de San Miguel. Gobierno de El Salvador. https://rcc.marn.gob.sv/bitstream/handle/123456789/50/Plan%20Nacional%20de%20Cambio%20Clim%C3%A1tico.pdf?sequence=1 ","Programa de las Naciones Unidas para el Desarrollo [PNUD]. (s. f.). Limpiar la Bahía de Jiquilisco: Un trabajo conjunto para salvar la biodiversidad y prevenir desastres. https://www.undp.org/es/node/281976"] },
 { id:"parroquia-san-francisco-de-asis", tipo:"Cultural", nombre:"Parroquia San Francisco de Asís (Antigua Catedral de San Miguel)", popular:"Antigua Catedral",
   proteccion:"Protegida por la Ley Especial de Protección al Patrimonio Cultural de El Salvador como inmueble de valor histórico y arquitectónico local. No tiene declaratoria individual de Monumento Nacional en el Registro del Patrimonio Cultural Nacional revisado hasta mayo de 2026.",
   ubicacion:"Ciudad de San Miguel, departamento de San Miguel.",
   descripcion:"Edificación de culto religioso de fines del siglo XVIII que funcionó como la primera sede catedralicia de San Miguel hace más de un siglo. Hoy continúa como parroquia y forma parte del centro histórico de la ciudad, junto a la Catedral Basílica Nuestra Señora de la Paz.",
   valor:"Histórico, arquitectónico e identitario: es testigo de la historia religiosa de la ciudad y guarda recuerdos familiares, como bodas y celebraciones de los vecinos.",
   estado:"Requiere cuidados constantes: su párroco debió hacer un crédito para remodelar el templo (2020) y en 2019 se reportó el hurto de su sagrario. No tiene declaratoria individual.",
   conservacion:"Conservación preventiva (mantenimiento periódico y vigilancia), curativa cuando hay daños y restauración especializada si es necesaria.",
   actores:"Iglesia (parroquia y diócesis), Alcaldía de San Miguel, Ministerio de Cultura, vecinos y vendedores de la zona, y turismo religioso y cultural.",
   campo:"Entrevistas del 10 de diciembre de 2026. María Elizabeth Argueta contó sobre los orígenes de la carretera, las viviendas cercanas y el Ex Cine Gavidia. Juan Bautista García Hernández compartió anécdotas, recorridos con su padre y su boda en esta parroquia. Franklin Manuel, trabajador de la Catedral, destacó la importancia de las tradiciones y los años de construcción.",
   imagenes:[{src:"img/fichas/parroquia-1.jpg",alt:"Fachada de la Parroquia San Francisco de Asís con su vitral y torres",credito:"Fotografía propia del equipo",licencia:"Derechos del equipo"},{src:"img/fichas/parroquia-2.jpg",alt:"Torres de la Catedral Basílica Nuestra Señora de la Paz",credito:"Catedral Basílica Nuestra Señora de la Paz, junto a la parroquia. Fotografía propia del equipo",licencia:"Derechos del equipo"}],
   evidencias:true,
   videos:[{tipo:"youtube",qr:"qr/video-etapa3.png",src:"https://www.youtube.com/embed/BzRMKwqCR1Q",titulo:"Voces de nuestro municipio: historias y patrimonio que debemos conservar"}],
   fuentes:["Ávila, I. (2020, 29 de agosto). Párroco de iglesia San Francisco de Asís tuvo que hacer un crédito para remodelar el templo. El Diario de Hoy. https://historico.elsalvador.com/historico/747744/san-miguel-parroquia-credito-parroco.html","El Diario de Hoy. (2019, 4 de diciembre). Hurtan sagrario del altar en parroquia de San Miguel. https://historico.elsalvador.com/historico/665270/hurtan-sagrario-del-altar-en-parroquia-de-san-miguel.html"] }
];
const ACCIONES = [
 ["No arrojar basura al río","Los desechos que llegan al Río Grande terminan en la Bahía de Jiquilisco. Separar y depositar la basura donde corresponde protege el río."],
 ["Participar en jornadas de limpieza","Unirse a las campañas de la alcaldía, comunidades y organizaciones ayuda a recuperar ríos y riberas."],
 ["Cuidar las riberas","Evitar talar o ensuciar las orillas, que protegen el agua y la vida del río."],
 ["Visitar la Parroquia con respeto","Seguir las normas del templo, no tocar ni dañar sus elementos y apoyar a la comunidad local."],
 ["Avisar de robos o daños","Reportar a la parroquia, la alcaldía o Cultura cualquier daño o hurto, y apoyar un registro de los bienes."],
 ["Guardar la memoria de los mayores","Conversar con adultos mayores y registrar sus relatos, con su permiso, para que no se pierdan."],
 ["Difundir este sitio","Compartir las fichas con familia, escuela y redes para que más personas valoren el patrimonio."]
];
const ENLACES = [
 ["Ficha Ramsar: Laguna El Jocotal","https://rsis.ramsar.org/RISapp/files/RISrep/SV970RISformer_170726.pdf"],
 ["MARN: centro de documentación","https://cidoc.marn.gob.sv"],
 ["PNUD: limpieza de la Bahía de Jiquilisco","https://www.undp.org/es/node/281976"]
];
const CREDITOS = ["Imágenes: fotografías y capturas de video propias del equipo (autores: Oscar Enrique y Emerson Castro), con los derechos del equipo.","Entrevistas: se publican con el consentimiento previo de las personas entrevistadas.","Sitio desarrollado por el equipo del grupo A1SSP01 para Sociología General, 2026."];
const REGISTROS = [
 {n:1,lugar:"Parroquia San Francisco de Asís",persona:"María Elizabeth Argueta",ocup:"Adulta mayor, vendedora",hall:"Aportó conocimiento de la zona: los orígenes de la carretera, lugares de residencia cercana, como hogares, y el Ex Cine Gavidia."},
 {n:2,lugar:"Catedral Basílica Nuestra Señora de la Paz",persona:"Juan Bautista García Hernández",ocup:"Adulto mayor",hall:"Contó anécdotas, recorridos por la zona con su padre y su boda en la Parroquia San Francisco de Asís."},
 {n:3,lugar:"Catedral Basílica Nuestra Señora de la Paz",persona:"Franklin Manuel",ocup:"Trabajador activo de la Catedral",hall:"Para él son importantes las tradiciones. Contó la historia del lugar, como los años de construcción."}
];
const DOCUMENTOS = [
 {etapa:1,titulo:"Inventario del patrimonio",tipo:"Tabla de inventario",file:"docs/etapa1-inventario.pdf",resumen:"Bienes elegidos: el Río Grande de San Miguel (natural) y la Parroquia San Francisco de Asís (cultural), con su clasificación, marco legal y fuentes."},
 {etapa:2,titulo:"Diseño de la ficha técnica",tipo:"Plantilla de ficha y diagrama de estructura",file:"docs/etapa2-plantilla-ficha.pdf",resumen:"Campos de la ficha técnica y diagrama de navegación del sitio.",img:"img/diagrama-navegacion.jpg"},
 {etapa:3,titulo:"Trabajo de campo",tipo:"Bitácora de entrevistas y video",file:"docs/etapa3-bitacora.pdf",resumen:"Tres entrevistas realizadas el 10 de diciembre de 2026, con consentimiento previo. Evidencia en video.",video:true,registros:true},
 {etapa:4,titulo:"Construcción del sitio web",tipo:"Explicación del proceso",file:"docs/etapa4-construccion-web.pdf",resumen:"Cómo se diseñó, construyó y publicó este sitio: fases, carpetas, fichas y requisitos."},
 {etapa:5,titulo:"Aclaración",tipo:"Nota sobre la etapa",file:"",resumen:"La Etapa 5 se pasó a otra actividad diferida e interpretada como laboratorio, entregada en otro buzón."},
 {etapa:6,titulo:"Video de cierre y autoevaluación",tipo:"Video y autoevaluación del equipo",file:"",resumen:"Recorrido por el sitio, dos fichas, un hallazgo de campo y una propuesta de conservación.",video6:true}
];

const EVIDENCIAS = [
 {src:"img/campo/entrevista-1.jpg",alt:"Integrante del equipo entrevistando a una persona adulta mayor frente a un mural",credito:"Captura de video propia del equipo, Etapa 3 (autores: Oscar Enrique y Emerson Castro)",licencia:"10 de diciembre de 2026 · Derechos del equipo"},
 {src:"img/campo/entrevista-2.jpg",alt:"Entrevista a un adulto mayor en un parque de San Miguel",credito:"Captura de video propia del equipo, Etapa 3 (autores: Oscar Enrique y Emerson Castro)",licencia:"10 de diciembre de 2026 · Derechos del equipo"},
 {src:"img/campo/entrevista-3.jpg",alt:"Adulto mayor escuchando una pregunta durante la entrevista",credito:"Captura de video propia del equipo, Etapa 3 (autores: Oscar Enrique y Emerson Castro)",licencia:"10 de diciembre de 2026 · Derechos del equipo"},
 {src:"img/campo/entrevista-4.jpg",alt:"Integrante del equipo entrevistando a un hombre frente a un rótulo que dice Reina de la Paz",credito:"Captura de video propia del equipo, Etapa 3 (autores: Oscar Enrique y Emerson Castro)",licencia:"10 de diciembre de 2026 · Derechos del equipo"}
];

const AUTOEVAL = [
 ["Diego Alejandro Lovos Trujillo","Participó en el inventario del patrimonio natural y cultural de San Miguel y en la búsqueda de información.","Colaboró con el equipo y aportó ideas. Puede mejorar la organización de sus actividades.","14%"],
 ["Oscar Alexander Henríquez Serpas","Redactó la introducción, describió el problema patrimonial, sus causas y consecuencias. Participó en el trabajo de campo con la visita a la Parroquia San Francisco de Asís y al Río Grande de San Miguel.","Colaboró activamente y mantuvo la comunicación. Puede mejorar al entregar sus avances con más anticipación.","14%"],
 ["Oscar Haroll Moreira Campos","Apoyó en el diseño y desarrollo del sitio web, incluyendo la organización de las fichas técnicas.","Ayudó a resolver dificultades durante el trabajo. Puede mejorar la documentación de sus avances.","14%"],
 ["Ricardo Alexander Chávez Martínez","Colaboró en la elaboración de las fichas técnicas y en la descripción de los bienes patrimoniales.","Escuchó las opiniones de sus compañeros. Puede participar más en las decisiones del grupo.","14%"],
 ["Emerson Giancarlo Castro Pleitez","Apoyó en la recopilación de información sobre el patrimonio y en la organización de las fuentes consultadas.","Cumplió con las actividades asignadas. Puede mejorar la comunicación de sus ideas.","14%"],
 ["Emily María Quito Fuentes","Colaboró en la investigación del patrimonio cultural y natural y en la preparación del contenido del sitio web.","Mantuvo una buena comunicación con el equipo. Puede mejorar la organización de sus tareas.","15%"],
 ["Carlos Enrique González Vicente","Apoyó en la revisión del contenido, las fuentes, la ortografía y la preparación del video de cierre.","Ayudó a organizar el trabajo final. Puede mejorar la entrega de sus actividades con anticipación.","15%"]
];
const REFLEXION = ["Durante este proyecto aprendimos a conocer y valorar mejor el patrimonio natural y cultural de nuestro municipio. También comprendimos la importancia de investigar, visitar los lugares y buscar información confiable para elaborar las fichas. Como equipo aprendimos a distribuir las tareas y a apoyarnos para completar el trabajo.","Consideramos que podríamos mejorar la comunicación y la organización del tiempo para evitar dejar algunas actividades para el último momento. Esta experiencia nos permitió comprender que conservar nuestro patrimonio es una responsabilidad de todos."];

const GRUPO = [
 {src:"img/grupo/grupo-rio.jpg",alt:"Integrantes del equipo junto al Río Grande de San Miguel",credito:"Evidencia de grupo: el equipo en el Río Grande de San Miguel",licencia:"Derechos del equipo"},
 {src:"img/grupo/grupo-parroquia.jpg",alt:"Integrantes del equipo frente a la Parroquia San Francisco de Asís",credito:"Evidencia de grupo: el equipo frente a la Parroquia San Francisco de Asís",licencia:"Derechos del equipo"},
 {src:"img/grupo/grupo-arboles.jpg",alt:"Integrantes del equipo en una zona arbolada durante la visita de campo",credito:"Evidencia de grupo: el equipo durante la visita de campo",licencia:"Derechos del equipo"}
];
