import type { ExtraSpec } from "./types";

export const BATCH: ExtraSpec[] = [
  {
    id: "ref-b-001",
    nombre: "Rúbrica de muestra",
    resumen:
      "Muestra cómo se presenta la rúbrica al grupo antes de calificar un trabajo de laboratorio. Sirve para anunciar el instrumento y no para anotar puntos.",
    requiere: ["Anuncio visible de la rúbrica", "Trabajo de laboratorio que se mirará con ella"],
    kind: "aviso",
    campos: ["Trabajo anunciado", "Instrumento visible", "Quién consulta la rúbrica"],
    valores: ["Reporte de la práctica 001", "Rúbrica de cuatro niveles", "Grupo reunido en el aula"],
  },
  {
    id: "ref-b-002",
    nombre: "Criterios de la rúbrica",
    resumen:
      "Muestra los criterios con los que se lee un reporte y el orden en que conviene revisarlos. Cada renglón es de muestra y no cierra la calificación.",
    requiere: ["Criterios que se listan para leer el reporte", "Orden en que se revisan esos criterios"],
    kind: "lista",
    campos: ["Criterio de lectura", "Qué se mira", "Peso en palabras", "Señal de logro"],
    valores: ["Claridad del procedimiento", "Redacción y datos del ensayo 002", "Parte alta del criterio", "La idea queda completa"],
  },
  {
    id: "ref-b-003",
    nombre: "Tabla de niveles de logro",
    resumen:
      "Muestra la tabla que cruza cada nivel de logro con la evidencia esperada en la práctica. Los renglones sirven de muestra para ensayar la lectura.",
    requiere: ["Niveles de logro que encabezan la tabla", "Evidencia de práctica ligada a cada nivel"],
    kind: "tabla",
    campos: ["Nivel de logro", "Evidencia esperada", "Descripción breve", "Qué todavía falta", "Lectura en clase"],
    valores: ["Logro intermedio", "Bitácora con cierre", "Describe el procedimiento 003", "Falta enlazar los datos", "Se comenta en la mesa"],
  },
  {
    id: "ref-b-004",
    nombre: "Pasos para aplicar la rúbrica",
    resumen:
      "Muestra el orden para aplicar la rúbrica sobre una evidencia ya entregada. El paso activo es de muestra y se recorre sin guardar.",
    requiere: ["Secuencia para aplicar la rúbrica", "Evidencia ya entregada sobre la que se aplica"],
    kind: "pasos",
    campos: ["Leer el criterio", "Contrastar la evidencia", "Anotar el nivel"],
    valores: ["Abrir el criterio de método 004", "Comparar con la bitácora", "Dejar el nivel suficiente"],
  },
  {
    id: "ref-b-005",
    nombre: "Ficha de criterio",
    resumen:
      "Muestra la ficha de un solo criterio, con su descripción y la evidencia que lo cumple. El contenido es de muestra para revisar el diseño del instrumento.",
    requiere: ["Criterio que abre la ficha", "Evidencia que permite darlo por cumplido"],
    kind: "ficha",
    campos: ["Criterio abierto", "Descripción del criterio", "Evidencia que cumple", "Nivel mínimo aceptable"],
    valores: ["Análisis de resultados", "Explica lo observado en la mesa 005", "Tabla de la práctica", "Nivel suficiente"],
  },
  {
    id: "ref-b-006",
    nombre: "Formulario de calificación de muestra",
    resumen:
      "Muestra el formulario con el que se anota una calificación de práctica sin enviarla. Los campos son de muestra y no registran un resultado real.",
    requiere: [
      "Campos para anotar la calificación de la práctica",
      "Criterio que se está calificando",
      "Aviso de que el formulario no se envía",
    ],
    kind: "formulario",
    campos: ["Trabajo calificado", "Criterio aplicado", "Nivel asignado", "Comentario breve", "Origen del formulario"],
    valores: ["Práctica de densidades", "Uso de unidades", "Nivel destacado", "Faltó escribir la unidad 006", "Ensayo dentro del aula"],
  },
  {
    id: "ref-b-007",
    nombre: "Niveles de desempeño",
    resumen:
      "Muestra los niveles de desempeño entre los que se elige al revisar un trabajo. En esta pantalla solo uno queda marcado y el resto es de muestra.",
    requiere: ["Niveles de desempeño que se pueden elegir", "Nivel que queda marcado en la revisión"],
    kind: "chips",
    campos: ["Desempeño inicial", "Desempeño suficiente", "Desempeño sólido"],
    valores: ["Aún en borrador del reporte", "Cumple lo pedido en la práctica", "Argumenta con los datos 007"],
  },
  {
    id: "ref-b-008",
    nombre: "Nota de ponderación",
    resumen:
      "Muestra cómo se explica el peso de cada parte dentro de la calificación. La nota es de muestra y no fija una ponderación oficial.",
    requiere: ["Peso de cada parte en la ponderación", "Apartado de la calificación que la nota aclara"],
    kind: "nota",
    campos: ["Apartado ponderado", "Peso en palabras", "Qué cuenta más", "Límite de la nota"],
    valores: ["Bitácora de la práctica", "Peso medio del conjunto", "El análisis pesa más que el formato", "No cambia la rúbrica 008"],
  },
  {
    id: "ref-b-009",
    nombre: "Sesiones de revisión",
    resumen:
      "Muestra las sesiones en que el grupo revisa evidencias con la rúbrica a la vista. Los tramos son de muestra y no forman un horario publicado.",
    requiere: ["Sesiones previstas para la revisión", "Evidencia que se comenta en cada sesión"],
    kind: "horario",
    campos: ["Sesión de apertura", "Sesión de contraste", "Sesión de dudas", "Sesión de cierre", "Lugar en el aula"],
    valores: ["Revisión inicial del reporte", "Contraste con la rúbrica", "Dudas de la conclusión 009", "Cierre del criterio", "Mesa de laboratorio"],
  },
  {
    id: "ref-b-010",
    nombre: "Estado de la calificación",
    resumen:
      "Muestra en qué estado va la calificación de una práctica antes de compartirla con el grupo. El estado visible es de muestra.",
    requiere: ["Estados por los que pasa la calificación", "Estado que se muestra en esta pantalla"],
    kind: "estado",
    campos: ["Calificación en borrador", "Calificación en lectura", "Calificación compartida"],
    valores: ["Todavía no se comparte 010", "La está leyendo quien da la clase", "Ya puede verla el grupo"],
  },
  {
    id: "ref-b-011",
    nombre: "Lista de asistencia",
    resumen:
      "Muestra el aviso con el que se abre la lista de asistencia de una clase de laboratorio. Recuerda que el pase de esta pantalla es de muestra.",
    requiere: ["Aviso de apertura de la lista de asistencia", "Clase de laboratorio en la que se pasa lista"],
    kind: "aviso",
    campos: ["Clase del aviso", "Lista que se abre", "Momento del pase", "Quién lleva la lista"],
    valores: ["Laboratorio de la unidad", "Asistencia del grupo 011", "Al iniciar la clase", "Responsable de la mesa"],
  },
  {
    id: "ref-b-012",
    nombre: "Alumnos de muestra en la lista",
    resumen:
      "Muestra una lista corta de asientos del grupo para ensayar el pase de asistencia. Ningún renglón identifica a una persona; todo el contenido es de muestra.",
    requiere: ["Asientos que aparecen en la lista", "Marca de asistencia de cada asiento"],
    kind: "lista",
    campos: ["Asiento en el grupo", "Mesa de laboratorio", "Marca del pase", "Incidencia abierta", "Nota del pase"],
    valores: ["Asiento de ensayo", "Mesa de vidriería", "Presente en el aula", "Sin incidencia anotada", "Pase de práctica 012"],
  },
  {
    id: "ref-b-013",
    nombre: "Tabla de incidencias",
    resumen:
      "Muestra la tabla de incidencias de asistencia, como un retardo o una salida durante la práctica. Las filas son de muestra.",
    requiere: ["Incidencias que reúne la tabla", "Clase de práctica a la que pertenecen"],
    kind: "tabla",
    campos: ["Tipo de incidencia", "Momento en la clase", "Seguimiento en el aula"],
    valores: ["Retardo al laboratorio 013", "Inicio del montaje", "Aviso al equipo de la mesa"],
  },
  {
    id: "ref-b-014",
    nombre: "Pasos para pasar lista",
    resumen:
      "Muestra los pasos para pasar lista al comenzar la clase y anotar las incidencias. El recorrido es de muestra y no guarda asistencia.",
    requiere: ["Orden de los pasos para pasar lista", "Momento de la clase en que se abre el pase"],
    kind: "pasos",
    campos: ["Abrir la lista", "Recorrer las mesas", "Anotar la incidencia", "Cerrar el pase"],
    valores: ["Lista de la sesión", "Marcar cada asiento 014", "Retardo o salida", "Pase cerrado de ensayo"],
  },
  {
    id: "ref-b-015",
    nombre: "Ficha de incidencia",
    resumen:
      "Muestra la ficha de una incidencia de asistencia, con el tipo y el seguimiento en el aula. Los datos de esa ficha son de muestra.",
    requiere: ["Incidencia que describe la ficha", "Seguimiento que se anota en el aula"],
    kind: "ficha",
    campos: ["Incidencia abierta", "Clase afectada", "Qué ocurrió", "Seguimiento docente", "Cierre de la ficha"],
    valores: ["Salida anticipada", "Práctica de reacciones", "Salió antes del cierre", "Retomar en la clase siguiente 015", "Ficha todavía abierta"],
  },
  {
    id: "ref-b-016",
    nombre: "Formulario de justificación",
    resumen:
      "Muestra el formulario para explicar una inasistencia a la práctica, sin enviarlo. El motivo escrito aquí es de muestra.",
    requiere: ["Motivo que se escribe en la justificación", "Clase de laboratorio que se está explicando"],
    kind: "formulario",
    campos: ["Clase que se justifica", "Motivo escrito", "Apoyo que se adjunta"],
    valores: ["Sesión de titulación 016", "Actividad del grupo en ese tramo", "Nota de la actividad hecha en clase"],
  },
  {
    id: "ref-b-017",
    nombre: "Tipos de incidencia",
    resumen:
      "Muestra los tipos de incidencia que se pueden marcar al pasar lista. En esta muestra queda elegido uno y los demás solo se ven.",
    requiere: ["Tipos de incidencia disponibles en el pase", "Tipo que queda marcado en la lista"],
    kind: "chips",
    campos: ["Asistencia completa", "Retardo de entrada", "Salida anticipada", "Inasistencia a la práctica"],
    valores: ["Presente toda la clase", "Llegó al armar el equipo 017", "Se fue antes del reporte", "No estuvo en el aula"],
  },
  {
    id: "ref-b-018",
    nombre: "Nota de privacidad de la lista",
    resumen:
      "Muestra la nota que limita quién puede ver la lista de asistencia del grupo. Aclara que la pantalla es de muestra y no publica datos de personas.",
    requiere: [
      "Límite de quién consulta la lista de asistencia",
      "Nota de privacidad que ve el grupo",
      "Dato que no debe salir del aula",
    ],
    kind: "nota",
    campos: ["Quién ve la lista", "Qué no se publica", "Uso dentro del aula", "Alcance de la nota", "Recordatorio del pase"],
    valores: ["Solo quien imparte la clase", "Sin datos de personas", "Pase de esa clase", "Nota de ensayo 018", "La lista no sale del aula"],
  },
  {
    id: "ref-b-019",
    nombre: "Horas de clase",
    resumen:
      "Muestra cómo se reparte la hora de clase entre el pase de lista, la práctica y el cierre. Los tramos son de muestra.",
    requiere: ["Tramos en que se divide la hora de clase", "Actividad de asistencia o práctica de cada tramo"],
    kind: "horario",
    campos: ["Pase al entrar", "Hora de la práctica", "Cierre de la clase"],
    valores: ["Pase de lista 019", "Trabajo en las mesas", "Entrega de la bitácora"],
  },
  {
    id: "ref-b-020",
    nombre: "Estado de la asistencia",
    resumen:
      "Muestra el estado del pase de asistencia, desde que se abre hasta que se cierra. El estado marcado es de muestra.",
    requiere: ["Estados del pase de asistencia", "Estado marcado para esta clase"],
    kind: "estado",
    campos: ["Pase sin iniciar", "Pase en recorrido", "Pase con incidencia", "Pase ya cerrado"],
    valores: ["La lista sigue guardada", "Se recorren las mesas 020", "Hay un retardo anotado", "El pase de ensayo terminó"],
  },
  {
    id: "ref-b-021",
    nombre: "Práctica de laboratorio",
    resumen:
      "Muestra el aviso de la práctica que el grupo va a realizar, con el propósito y el cuidado básico. El texto de ese aviso es de muestra.",
    requiere: ["Aviso de la práctica de laboratorio", "Propósito que se comunica antes de empezar"],
    kind: "aviso",
    campos: ["Práctica anunciada", "Propósito del aviso", "Material clave", "Cuidado básico", "Producto esperado"],
    valores: ["Separación de mezclas", "Distinguir los métodos", "Embudo y papel filtro", "Bata puesta en el laboratorio 021", "Bitácora de la práctica"],
  },
  {
    id: "ref-b-022",
    nombre: "Material de la práctica",
    resumen:
      "Muestra el material que cada mesa necesita reunir antes de empezar la práctica. Las piezas de la lista son de muestra.",
    requiere: ["Material que la práctica pide por mesa", "Pieza que no puede faltar en el montaje"],
    kind: "lista",
    campos: ["Material de vidrio", "Material de medición", "Material de apoyo"],
    valores: ["Vaso de precipitados 022", "Probeta de la mesa", "Pinzas para el tubo"],
  },
  {
    id: "ref-b-023",
    nombre: "Tabla de equipos",
    resumen:
      "Muestra la tabla que reparte mesas, roles y la parte de la práctica que cubre cada equipo. Las celdas son de muestra.",
    requiere: ["Equipos de trabajo que aparecen en la tabla", "Parte de la práctica asignada a cada equipo"],
    kind: "tabla",
    campos: ["Equipo de mesas", "Rol que cubre", "Parte de la práctica", "Entrega del equipo"],
    valores: ["Mesa de filtración", "Registro de lo observado", "Armar el filtro 023", "Bitácora compartida"],
  },
  {
    id: "ref-b-024",
    nombre: "Pasos de la práctica",
    resumen:
      "Muestra el orden de la práctica, desde preparar la mesa hasta cerrar la bitácora. El paso resaltado es de muestra.",
    requiere: ["Orden de los pasos de la práctica", "Paso de la práctica que el grupo tiene abierto"],
    kind: "pasos",
    campos: ["Preparar la mesa", "Montar el material", "Observar y anotar", "Lavar el material", "Cerrar la bitácora"],
    valores: ["Revisar que el material esté", "Armar el dispositivo", "Anotar lo observado 024", "Enjuagar el vidrio", "Cerrar la bitácora del equipo"],
  },
  {
    id: "ref-b-025",
    nombre: "Ficha de seguridad",
    resumen:
      "Muestra la ficha de seguridad de la práctica, con el riesgo principal y la protección en el laboratorio. El contenido es de muestra.",
    requiere: ["Riesgo descrito en la ficha de seguridad", "Protección que la práctica pide en el laboratorio"],
    kind: "ficha",
    campos: ["Riesgo de la práctica", "Protección pedida", "Qué hacer si ocurre"],
    valores: ["Salpicadura durante el ensayo 025", "Lentes puestos en el laboratorio", "Enjuagar y avisar en el aula"],
  },
  {
    id: "ref-b-026",
    nombre: "Formulario de bitácora",
    resumen:
      "Muestra el formulario donde el equipo escribe la bitácora de la práctica sin enviarla. Lo anotado en los campos es de muestra.",
    requiere: ["Campos de la bitácora que llena el equipo", "Práctica que se está registrando"],
    kind: "formulario",
    campos: ["Práctica registrada", "Observación del equipo", "Lectura anotada", "Duda de la bitácora"],
    valores: ["Práctica de solubilidad", "El sólido no se disolvió del todo", "Lectura del termómetro 026", "Conviene repetir el ensayo"],
  },
  {
    id: "ref-b-027",
    nombre: "Roles del equipo",
    resumen:
      "Muestra los roles que una persona puede tomar dentro del equipo durante la práctica. En esta muestra hay un rol marcado.",
    requiere: ["Roles que el equipo puede repartir", "Rol marcado para esta práctica"],
    kind: "chips",
    campos: ["Quién dirige la mesa", "Quién registra", "Quién mide", "Quién cuida el material", "Quién expone"],
    valores: ["Coordina la práctica", "Escribe la bitácora", "Lee la probeta", "Revisa el vidrio 027", "Presenta el resultado"],
  },
  {
    id: "ref-b-028",
    nombre: "Nota de riesgo de muestra",
    resumen:
      "Muestra la nota que advierte el riesgo antes de manipular el material de la práctica. El texto es de muestra y no sustituye la indicación en el aula.",
    requiere: ["Riesgo que advierte la nota", "Momento de la práctica en que debe leerse"],
    kind: "nota",
    campos: ["Riesgo advertido", "Material involucrado", "Conducta pedida"],
    valores: ["Calentamiento del tubo 028", "Mechero de la mesa", "No dirigir el tubo hacia el grupo"],
  },
  {
    id: "ref-b-029",
    nombre: "Horario de laboratorio",
    resumen:
      "Muestra cómo se organiza el tiempo en el laboratorio entre preparación, trabajo en mesa y limpieza. Cada tramo de la pantalla es de muestra.",
    requiere: ["Tramos del tiempo de laboratorio", "Actividad de mesa que cabe en cada tramo"],
    kind: "horario",
    campos: ["Entrada al laboratorio", "Trabajo en la mesa", "Registro de la bitácora", "Limpieza del laboratorio"],
    valores: ["Revisar la bata", "Correr la práctica", "Completar lo observado 029", "Lavar y guardar el material"],
  },
  {
    id: "ref-b-030",
    nombre: "Estado del reporte",
    resumen:
      "Muestra en qué va el reporte de la práctica, del borrador del equipo a la revisión en clase. El estado que se ve es de muestra.",
    requiere: ["Estados del reporte de la práctica", "Estado en el que está el reporte ahora"],
    kind: "estado",
    campos: ["Reporte en borrador", "Reporte en la mesa", "Reporte ya entregado", "Reporte en lectura", "Reporte devuelto"],
    valores: ["Falta la conclusión", "El equipo todavía escribe", "Ya está con la entrega", "Se lee en clase 030", "Hay comentarios por atender"],
  },
  {
    id: "ref-b-031",
    nombre: "Entrega de trabajo",
    resumen:
      "Muestra el aviso del trabajo que el grupo debe preparar y la forma de presentarlo. El texto del aviso es de muestra.",
    requiere: ["Aviso de la entrega de trabajo", "Producto que se pide dejar en clase"],
    kind: "aviso",
    campos: ["Trabajo que se entrega", "Forma de presentarlo", "Dónde se recibe"],
    valores: ["Reporte de la práctica 031", "Archivo del equipo", "En la clase de cierre"],
  },
  {
    id: "ref-b-032",
    nombre: "Archivos de la entrega",
    resumen:
      "Muestra los archivos que componen la entrega, como el reporte y la bitácora del equipo. La lista de archivos es de muestra.",
    requiere: ["Archivos que integran la entrega", "Archivo de la entrega que no puede faltar"],
    kind: "lista",
    campos: ["Archivo del reporte", "Archivo de la bitácora", "Archivo de apoyo", "Archivo que falta"],
    valores: ["Reporte del equipo", "Bitácora de ensayo 032", "Tabla de resultados", "Falta la conclusión"],
  },
  {
    id: "ref-b-033",
    nombre: "Tabla de versiones",
    resumen:
      "Muestra la tabla de versiones de una entrega para ver qué cambió entre un borrador y el siguiente. Las versiones son de muestra.",
    requiere: [
      "Versiones de la entrega que aparecen en la tabla",
      "Cambio que separa una versión de otra",
      "Comentario que motivó la versión nueva",
    ],
    kind: "tabla",
    campos: ["Versión de la entrega", "Qué cambió", "Mesa que la preparó", "Estado de esa versión", "Comentario que atendió"],
    valores: ["Versión de ensayo", "Se reescribió la conclusión", "Mesa de laboratorio", "Sustituye al borrador anterior", "Atendió la retroalimentación 033"],
  },
  {
    id: "ref-b-034",
    nombre: "Pasos de la entrega",
    resumen:
      "Muestra los pasos para dejar lista una entrega, revisar el archivo y marcar el cierre de ensayo. Ningún paso guarda un trabajo real; la secuencia es de muestra.",
    requiere: ["Pasos para dejar completa la entrega", "Paso de la entrega en el que se detiene el equipo"],
    kind: "pasos",
    campos: ["Reunir los archivos", "Revisar el reporte", "Confirmar la entrega"],
    valores: ["Juntar bitácora y reporte 034", "Leer otra vez la conclusión", "Entrega marcada solo de ensayo"],
  },
  {
    id: "ref-b-035",
    nombre: "Ficha de la entrega",
    resumen:
      "Muestra la ficha de una entrega, con el trabajo, el equipo y si ya se recibió en clase. Los datos de la ficha son de muestra.",
    requiere: ["Trabajo descrito en la ficha de la entrega", "Recepción de esa entrega en el aula"],
    kind: "ficha",
    campos: ["Entrega descrita", "Equipo que la presenta", "Producto principal", "Recepción en clase"],
    valores: ["Entrega de cierre", "Equipo de la mesa sur", "Reporte con bitácora 035", "Recibida en el aula"],
  },
  {
    id: "ref-b-036",
    nombre: "Formulario de comentario",
    resumen:
      "Muestra el formulario para dejar un comentario sobre la entrega antes de la retroalimentación formal. El comentario escrito es de muestra y no se envía.",
    requiere: ["Campos del comentario sobre la entrega", "Parte del trabajo que el comentario señala"],
    kind: "formulario",
    campos: ["Entrega comentada", "Parte señalada", "Comentario escrito", "Pregunta al equipo", "Tono del comentario"],
    valores: ["Reporte de mezclas", "La conclusión", "Falta citar lo observado", "Qué dato no quedó 036", "Comentario de ensayo"],
  },
  {
    id: "ref-b-037",
    nombre: "Formatos aceptados",
    resumen:
      "Muestra los formatos en los que se puede entregar el trabajo de la práctica. En esta muestra hay un formato marcado.",
    requiere: ["Formatos en los que se acepta la entrega", "Formato marcado para este trabajo"],
    kind: "chips",
    campos: ["Reporte escrito", "Bitácora en hojas", "Presentación del equipo"],
    valores: ["Texto del reporte 037", "Hojas de la práctica", "Láminas para exponer en clase"],
  },
  {
    id: "ref-b-038",
    nombre: "Nota de plazo de entrega",
    resumen:
      "Muestra la nota que explica en qué momento de la clase se recibe la entrega. No fija una fecha; el plazo descrito es de muestra.",
    requiere: ["Plazo de la entrega dentro de la clase", "Consecuencia de dejar el trabajo fuera de ese plazo"],
    kind: "nota",
    campos: ["Momento de recepción", "Qué se recibe a tiempo", "Qué se marca tarde", "Aclaración del plazo"],
    valores: ["Cierre de la sesión", "Reporte completo 038", "Entrega fuera de ese cierre", "El plazo descrito es de ensayo"],
  },
  {
    id: "ref-b-039",
    nombre: "Ventanas de entrega",
    resumen:
      "Muestra las ventanas de la sesión en las que el equipo puede dejar su entrega. Cada ventana es de muestra y no corresponde a una fecha.",
    requiere: ["Ventanas de la sesión para dejar la entrega", "Producto que se recibe en cada ventana"],
    kind: "horario",
    campos: [
      "Ventana del borrador",
      "Ventana de comentarios",
      "Ventana del archivo final",
      "Ventana de reposición de práctica",
      "Ventana en que ya no se recibe",
    ],
    valores: [
      "Borrador visto en clase",
      "Comentario sobre la conclusión",
      "Archivo del equipo 039",
      "Solo si faltó la práctica",
      "El reporte ya no entra",
    ],
  },
  {
    id: "ref-b-040",
    nombre: "Estado de la entrega",
    resumen:
      "Muestra si la entrega sigue pendiente, ya se recibió o volvió para corrección. El estado que aparece es de muestra.",
    requiere: ["Estados posibles de la entrega", "Estado actual de este trabajo"],
    kind: "estado",
    campos: ["Entrega pendiente", "Entrega recibida", "Entrega devuelta"],
    valores: ["Aún no llega el archivo", "Está en lectura 040", "Hay que corregir la conclusión"],
  },
  {
    id: "ref-b-041",
    nombre: "Retroalimentación",
    resumen:
      "Muestra el aviso con el que se abre la retroalimentación de un trabajo ya entregado. El mensaje es de muestra y no cierra la revisión.",
    requiere: ["Aviso con el que abre la retroalimentación", "Trabajo ya entregado sobre el que se comenta"],
    kind: "aviso",
    campos: ["Trabajo en revisión", "Enfoque del aviso", "Qué se espera leer", "Dónde se consulta"],
    valores: ["Bitácora de la práctica", "Mejorar la conclusión 041", "Comentarios ordenados por criterio", "En la clase de revisión"],
  },
  {
    id: "ref-b-042",
    nombre: "Comentarios de muestra",
    resumen:
      "Muestra comentarios que podría recibir un reporte, ordenados por la parte del trabajo que señalan. Cada texto de la lista es de muestra.",
    requiere: ["Comentarios reunidos para el reporte", "Parte del trabajo que señala cada comentario"],
    kind: "lista",
    campos: [
      "Comentario de apertura",
      "Comentario del método",
      "Comentario de los datos",
      "Comentario de la conclusión",
      "Comentario de cierre",
    ],
    valores: [
      "El propósito se entiende",
      "Falta el orden de los pasos",
      "La tabla está incompleta 042",
      "La conclusión no usa lo observado",
      "El cierre se puede reescribir",
    ],
  },
  {
    id: "ref-b-043",
    nombre: "Tabla de observaciones",
    resumen:
      "Muestra la tabla que junta una observación sobre el trabajo y la respuesta que se espera del equipo. Las celdas son de muestra.",
    requiere: ["Observaciones que junta la tabla", "Respuesta que se pide al equipo"],
    kind: "tabla",
    campos: ["Observación anotada", "Parte del trabajo", "Respuesta esperada"],
    valores: ["Falta ligar la práctica 043", "Introducción del reporte", "Enlazar con lo observado"],
  },
  {
    id: "ref-b-044",
    nombre: "Pasos para responder",
    resumen:
      "Muestra los pasos para responder una retroalimentación: leer el comentario, corregir y volver a entregar. El paso activo es de muestra.",
    requiere: ["Pasos para responder la retroalimentación", "Comentario que el equipo está atendiendo"],
    kind: "pasos",
    campos: ["Leer el comentario", "Marcar qué se corrige", "Reescribir la parte", "Volver a entregar"],
    valores: ["Comentario sobre la conclusión", "La idea final 044", "Redactar el cierre otra vez", "Entrega corregida de ensayo"],
  },
  {
    id: "ref-b-045",
    nombre: "Ficha del comentario",
    resumen:
      "Muestra la ficha de un comentario concreto, con la parte del trabajo y la sugerencia para corregirla. El texto de la ficha es de muestra.",
    requiere: ["Comentario que abre la ficha", "Parte del trabajo señalada en esa ficha"],
    kind: "ficha",
    campos: ["Comentario abierto", "Parte señalada", "Sugerencia de cambio", "Criterio relacionado", "Seguimiento"],
    valores: ["Revisar las unidades", "Tabla de resultados", "Escribir la unidad junto al dato", "Manejo de los datos 045", "Pendiente de corrección"],
  },
  {
    id: "ref-b-046",
    nombre: "Formulario de respuesta",
    resumen:
      "Muestra el formulario con el que el equipo responde a un comentario recibido. La respuesta escrita es de muestra y no se envía.",
    requiere: ["Respuesta del equipo que se escribe", "Comentario de retroalimentación que se contesta"],
    kind: "formulario",
    campos: ["Comentario que se contesta", "Respuesta del equipo", "Cambio que se hará"],
    valores: ["Conclusión incompleta 046", "Vamos a usar lo observado", "Reescribir el cierre del reporte"],
  },
  {
    id: "ref-b-047",
    nombre: "Tipos de observación",
    resumen:
      "Muestra los tipos de observación que se pueden dejar al retroalimentar un trabajo. En esta muestra hay un tipo marcado.",
    requiere: ["Tipos de observación que admite la retroalimentación", "Tipo marcado en el comentario actual"],
    kind: "chips",
    campos: ["Observación de forma", "Observación de contenido", "Observación de método", "Observación de cierre"],
    valores: ["Ortografía del reporte", "Falta el argumento 047", "El procedimiento quedó incompleto", "La conclusión no cierra"],
  },
  {
    id: "ref-b-048",
    nombre: "Nota de borrador",
    resumen:
      "Muestra la nota que advierte que la retroalimentación sigue en borrador y todavía no se comparte. El texto de la nota es de muestra.",
    requiere: [
      "Aviso de que la retroalimentación sigue en borrador",
      "Parte del comentario que aún falta",
      "Momento de la clase en que se compartiría",
    ],
    kind: "nota",
    campos: ["Estado de la nota", "Qué ve el equipo", "Qué falta revisar", "Quién la completa", "Cuándo se vería en clase"],
    valores: ["Sigue en borrador", "Aún no es visible", "Falta el criterio de método 048", "Quien imparte la materia", "En la sesión de revisión"],
  },
  {
    id: "ref-b-049",
    nombre: "Horas de asesoría docente",
    resumen:
      "Muestra los tramos de asesoría en el aula para preguntar por la retroalimentación de la práctica. Esos tramos son de muestra.",
    requiere: ["Tramos de asesoría docente en el aula", "Duda de la retroalimentación que se atiende"],
    kind: "horario",
    campos: ["Asesoría de apertura", "Asesoría de la bitácora", "Asesoría del cierre"],
    valores: ["Preguntas del reporte 049", "Revisión de lo anotado", "Acuerdo de corrección"],
  },
  {
    id: "ref-b-050",
    nombre: "Estado de la revisión",
    resumen:
      "Muestra el estado de la revisión de un trabajo, desde la lectura hasta devolver el comentario. El estado visible es de muestra.",
    requiere: ["Estados de la revisión del trabajo", "Estado en el que va el comentario"],
    kind: "estado",
    campos: ["Revisión sin empezar", "Revisión en lectura", "Revisión con comentario", "Revisión ya devuelta"],
    valores: ["El trabajo espera turno", "Se lee el reporte", "Ya hay una nota escrita 050", "El equipo ya puede verla"],
  },
  {
    id: "ref-b-051",
    nombre: "Planeación de clase",
    resumen:
      "Muestra el aviso de la planeación, con el propósito de la clase y la actividad de laboratorio. El texto es de muestra.",
    requiere: ["Aviso de la planeación de la clase", "Actividad de laboratorio que se anuncia"],
    kind: "aviso",
    campos: ["Clase planeada", "Propósito anunciado", "Actividad central", "Evidencia de la clase", "Cierre previsto"],
    valores: ["Clase de reacciones", "Reconocer un cambio", "Ensayo en la mesa", "Bitácora breve 051", "Puesta en común"],
  },
  {
    id: "ref-b-052",
    nombre: "Momentos de la clase",
    resumen:
      "Muestra los momentos en que se divide la clase, del inicio al cierre. El orden de esa lista es de muestra.",
    requiere: ["Momentos que componen la clase", "Momento en el que se produce la evidencia"],
    kind: "lista",
    campos: ["Momento de inicio", "Momento de desarrollo", "Momento de cierre"],
    valores: ["Recuperar la práctica previa 052", "Trabajo del equipo en la mesa", "Compartir la bitácora"],
  },
  {
    id: "ref-b-053",
    nombre: "Tabla de actividades de clase",
    resumen:
      "Muestra la tabla de actividades de la clase y la evidencia que cada una debería dejar. Las filas son de muestra.",
    requiere: ["Actividades de la clase que lista la tabla", "Evidencia que debería dejar cada actividad"],
    kind: "tabla",
    campos: ["Actividad de la clase", "Tramo de la hora", "Evidencia que deja", "Agrupación"],
    valores: ["Lectura del procedimiento", "Inicio de la clase", "Notas en la bitácora 053", "Equipo de mesa"],
  },
  {
    id: "ref-b-054",
    nombre: "Pasos de la secuencia",
    resumen:
      "Muestra la secuencia de la clase, paso a paso, hasta llegar a la evidencia. El paso marcado es de muestra.",
    requiere: ["Pasos de la secuencia didáctica", "Paso de la secuencia que está en curso"],
    kind: "pasos",
    campos: ["Activar lo visto", "Plantear la pregunta", "Trabajar la práctica", "Contrastar resultados", "Cerrar con evidencia"],
    valores: ["Retomar la clase anterior", "Qué se quiere observar", "Correr el ensayo", "Comparar lo de otras mesas 054", "Entregar la bitácora"],
  },
  {
    id: "ref-b-055",
    nombre: "Ficha de objetivo",
    resumen:
      "Muestra la ficha de un objetivo de la clase y la evidencia que permitiría verlo. El objetivo escrito es de muestra.",
    requiere: ["Objetivo que describe la ficha", "Evidencia de clase que lo haría visible"],
    kind: "ficha",
    campos: ["Objetivo de la clase", "Evidencia del objetivo", "Criterio con que se mira"],
    valores: ["Describir lo observado 055", "Bitácora con un esquema", "Usa los datos de la mesa"],
  },
  {
    id: "ref-b-056",
    nombre: "Formulario de ajuste",
    resumen:
      "Muestra el formulario para ajustar la planeación cuando la práctica no cabe en la clase. El ajuste escrito es de muestra y no se guarda.",
    requiere: ["Ajuste que se propone a la planeación", "Parte de la clase que ese ajuste modifica"],
    kind: "formulario",
    campos: ["Clase que se ajusta", "Qué no alcanzó", "Cambio propuesto", "Evidencia que se conserva"],
    valores: ["Clase de titulación", "Faltó la puesta en común", "Mover el cierre a la clase siguiente 056", "La bitácora de la mesa"],
  },
  {
    id: "ref-b-057",
    nombre: "Estrategias de muestra",
    resumen:
      "Muestra estrategias de aula que se pueden elegir para una clase de laboratorio. En esta muestra hay una estrategia marcada.",
    requiere: ["Estrategias de aula que se pueden elegir", "Estrategia marcada en la planeación"],
    kind: "chips",
    campos: ["Demostración en la mesa", "Trabajo por equipos", "Preguntas guiadas", "Contraste entre mesas", "Cierre colectivo"],
    valores: ["Se enseña el montaje", "Cada mesa con un rol", "Guía escrita en la bitácora", "Comparar resultados", "Síntesis en el pizarrón 057"],
  },
  {
    id: "ref-b-058",
    nombre: "Nota de propósito",
    resumen:
      "Muestra la nota que recuerda para qué se planeó la clase y qué evidencia se busca. El propósito escrito es de muestra.",
    requiere: ["Propósito de la clase que recuerda la nota", "Evidencia que esa clase busca"],
    kind: "nota",
    campos: ["Propósito de la clase", "Evidencia buscada", "Límite de la nota"],
    valores: ["Observar un cambio visible 058", "Registro en la bitácora", "No sustituye la planeación"],
  },
  {
    id: "ref-b-059",
    nombre: "Bloques de la sesión",
    resumen:
      "Muestra los bloques de la sesión, del arranque de la clase al cierre de la evidencia. La distribución es de muestra.",
    requiere: ["Bloques en que se parte la sesión", "Actividad de la clase que cabe en cada bloque"],
    kind: "horario",
    campos: ["Bloque de arranque", "Bloque de la práctica", "Bloque de contraste", "Bloque de la evidencia"],
    valores: ["Pregunta de la clase", "Trabajo en la mesa 059", "Comparar con otra mesa", "Cierre en la bitácora"],
  },
  {
    id: "ref-b-060",
    nombre: "Estado de la planeación",
    resumen:
      "Muestra en qué estado está la planeación antes de llevarla al aula. El estado marcado es de muestra.",
    requiere: ["Estados de la planeación de clase", "Estado en el que se encuentra la planeación"],
    kind: "estado",
    campos: ["Planeación en bosquejo", "Planeación en ajuste", "Planeación lista para el aula", "Planeación en uso", "Planeación ya revisada"],
    valores: ["Falta decidir el cierre", "Se mueve una actividad", "Ya se puede llevar a clase", "La clase está en curso 060", "Quedó anotado qué cambió"],
  },
  {
    id: "ref-b-061",
    nombre: "Equipo de laboratorio",
    resumen:
      "Muestra el aviso del equipo de laboratorio que se usará en la práctica y el cuidado al tomarlo. El texto es de muestra.",
    requiere: ["Aviso del equipo de laboratorio", "Cuidado que se pide al tomarlo de la mesa"],
    kind: "aviso",
    campos: ["Equipo anunciado", "Práctica en la que se usa", "Cuidado al tomarlo"],
    valores: ["Balanza del laboratorio 061", "Práctica de masa", "Ponerla en cero antes de medir"],
  },
  {
    id: "ref-b-062",
    nombre: "Piezas del equipo",
    resumen:
      "Muestra las piezas que forman el equipo de la mesa para esta práctica. La lista de piezas es de muestra.",
    requiere: ["Piezas que integran el equipo de la mesa", "Pieza indispensable para armar la práctica"],
    kind: "lista",
    campos: ["Pieza de medición", "Pieza de soporte", "Pieza de vidrio", "Pieza de protección"],
    valores: ["Balanza granataria", "Soporte universal 062", "Matraz de la mesa", "Lentes del laboratorio"],
  },
  {
    id: "ref-b-063",
    nombre: "Tabla de préstamo interno",
    resumen:
      "Muestra el préstamo interno de equipo entre mesas del laboratorio durante la práctica. Los movimientos de la tabla son de muestra.",
    requiere: ["Préstamos internos anotados en la tabla", "Equipo que pasa de una mesa a otra"],
    kind: "tabla",
    campos: ["Equipo prestado", "Mesa que lo da", "Mesa que lo recibe", "Práctica en que se usa", "Regreso a la mesa"],
    valores: ["Termómetro del laboratorio", "Mesa de soporte", "Mesa de medición", "Práctica de calor 063", "Al terminar el ensayo"],
  },
  {
    id: "ref-b-064",
    nombre: "Pasos de préstamo",
    resumen:
      "Muestra los pasos para pedir, revisar y devolver un equipo dentro del laboratorio. El recorrido es de muestra y no registra un préstamo real.",
    requiere: ["Pasos del préstamo de equipo en el laboratorio", "Equipo que se está pidiendo"],
    kind: "pasos",
    campos: ["Pedir el equipo", "Revisar la pieza", "Devolverlo a su lugar"],
    valores: ["Solicitar el mechero 064", "Comprobar que se usa con cuidado", "Regresarlo al gabinete"],
  },
  {
    id: "ref-b-065",
    nombre: "Ficha del aparato",
    resumen:
      "Muestra la ficha de un aparato, con su uso en la práctica y la condición en que se encuentra. Los datos de la ficha son de muestra.",
    requiere: ["Aparato que describe la ficha", "Uso de ese aparato dentro de la práctica"],
    kind: "ficha",
    campos: ["Aparato descrito", "Uso en la práctica", "Condición visible", "Mesa donde está"],
    valores: ["Microscopio de la mesa", "Ver la preparación del ensayo", "Listo para la clase 065", "Mesa de óptica"],
  },
  {
    id: "ref-b-066",
    nombre: "Formulario de reporte de falla",
    resumen:
      "Muestra el formulario para describir una falla de un aparato sin sacarlo del aula. Lo escrito en el reporte es de muestra.",
    requiere: ["Falla que se describe en el reporte", "Aparato del laboratorio que falló", "Si la falla detiene la práctica"],
    kind: "formulario",
    campos: ["Aparato con falla", "Qué se observó", "En qué paso ocurrió", "Si detiene la práctica", "Nota del reporte"],
    valores: ["Balanza que no vuelve a cero", "La aguja se queda ladeada", "Al iniciar la medición 066", "La mesa cambia de aparato", "Reporte de ensayo"],
  },
  {
    id: "ref-b-067",
    nombre: "Condiciones del equipo",
    resumen:
      "Muestra las condiciones en las que puede estar el equipo antes de la práctica. En esta muestra hay una condición marcada.",
    requiere: ["Condiciones en las que puede estar el equipo", "Condición marcada de este aparato"],
    kind: "chips",
    campos: ["Equipo listo", "Equipo con desgaste", "Equipo fuera de uso"],
    valores: ["Sirve para la práctica 067", "Se usa solo con cuidado", "No se entrega a la mesa"],
  },
  {
    id: "ref-b-068",
    nombre: "Nota de uso responsable",
    resumen:
      "Muestra la nota de uso responsable del equipo mientras dura la práctica. El texto es de muestra y recuerda el cuidado del material.",
    requiere: ["Nota de uso responsable del equipo", "Conducta que se pide en la mesa de laboratorio"],
    kind: "nota",
    campos: ["Equipo en uso", "Conducta pedida", "Qué se evita", "Cierre del uso"],
    valores: ["Material de vidrio", "Sujetarlo con las dos manos 068", "No dejarlo al borde de la mesa", "Lavarlo al terminar"],
  },
  {
    id: "ref-b-069",
    nombre: "Turnos de laboratorio",
    resumen:
      "Muestra los turnos en los que las mesas comparten un mismo equipo. El reparto de esos turnos es de muestra.",
    requiere: ["Turnos para compartir el laboratorio", "Equipo que se rota en esos turnos"],
    kind: "horario",
    campos: ["Turno para calibrar", "Turno de la mesa de filtración", "Turno de la mesa de titulación", "Turno para anotar", "Turno para guardar"],
    valores: ["Dejar el aparato en cero", "Mesa que filtra primero", "Mesa que titula después", "Anotar la lectura 069", "Guardar el equipo"],
  },
  {
    id: "ref-b-070",
    nombre: "Estado del aparato",
    resumen:
      "Muestra el estado de un aparato antes de dejarlo en una mesa. El estado visible es de muestra.",
    requiere: ["Estados en los que puede estar el aparato", "Estado del aparato en este momento"],
    kind: "estado",
    campos: ["Aparato disponible", "Aparato en uso", "Aparato en revisión"],
    valores: ["Puede salir a una mesa 070", "Lo tiene un equipo", "Espera la revisión de la falla"],
  },
  {
    id: "ref-b-071",
    nombre: "Banco de reactivos",
    resumen:
      "Muestra el aviso del banco de reactivos con el que se puede armar un examen de la materia. El aviso es de muestra y no publica un examen real.",
    requiere: ["Aviso del banco de reactivos", "Examen de ensayo que se podría armar"],
    kind: "aviso",
    campos: ["Banco anunciado", "Materia del aviso", "Uso previsto", "Límite del aviso"],
    valores: ["Banco de la unidad", "Ciencias de la práctica 071", "Armar un examen de ensayo", "No es un examen aplicado"],
  },
  {
    id: "ref-b-072",
    nombre: "Reactivos de muestra",
    resumen:
      "Muestra reactivos de examen, cada uno ligado a la habilidad que pretende mirar. Los enunciados de la lista son de muestra.",
    requiere: ["Reactivos de examen reunidos en la lista", "Habilidad que pretende mirar cada reactivo"],
    kind: "lista",
    campos: [
      "Reactivo de opción",
      "Reactivo de respuesta breve",
      "Reactivo de procedimiento",
      "Reactivo de análisis",
      "Reactivo que se aparta",
    ],
    valores: [
      "Enunciado de ensayo",
      "Define la idea de la práctica",
      "Ordena los pasos del método 072",
      "Interpreta la tabla del reporte",
      "Se parece demasiado a otro",
    ],
  },
  {
    id: "ref-b-073",
    nombre: "Tabla de dificultad",
    resumen:
      "Muestra la tabla que clasifica reactivos según la dificultad que tendrían en un examen de ensayo. Las casillas son de muestra.",
    requiere: ["Dificultad asignada a cada reactivo de la tabla", "Tipo de exigencia que esa dificultad representa"],
    kind: "tabla",
    campos: ["Dificultad del reactivo", "Qué exige responder", "Lugar en el examen"],
    valores: ["Dificultad media 073", "Relacionar el dato con la conclusión", "Va en la parte central"],
  },
  {
    id: "ref-b-074",
    nombre: "Pasos para armar un examen",
    resumen:
      "Muestra los pasos para armar un examen a partir del banco de reactivos. El recorrido es de muestra y no produce un examen oficial.",
    requiere: ["Pasos para armar el examen con el banco", "Reactivos que entran en ese armado"],
    kind: "pasos",
    campos: ["Elegir los reactivos", "Ordenar por dificultad", "Revisar la respuesta esperada", "Cerrar el armado"],
    valores: ["Tomarlos del banco", "De menor a mayor exigencia 074", "Marcar lo que se consideraría correcto", "Examen de ensayo cerrado"],
  },
  {
    id: "ref-b-075",
    nombre: "Ficha del reactivo",
    resumen:
      "Muestra la ficha de un reactivo, con el enunciado, la respuesta esperada y la habilidad. Todo el contenido de la ficha es de muestra.",
    requiere: ["Reactivo que describe la ficha", "Respuesta esperada que lo acompaña"],
    kind: "ficha",
    campos: ["Enunciado del reactivo", "Respuesta esperada", "Habilidad que mira", "Dificultad escrita", "Parte del examen"],
    valores: [
      "Pregunta de ensayo",
      "El filtrado queda en el vaso",
      "Seguir un procedimiento",
      "Exigencia media 075",
      "Segunda parte del examen",
    ],
  },
  {
    id: "ref-b-076",
    nombre: "Formulario de reactivo",
    resumen:
      "Muestra el formulario para redactar un reactivo nuevo y la respuesta que se esperaría. Lo escrito es de muestra y no entra a un examen real.",
    requiere: ["Redacción del reactivo en el formulario", "Respuesta esperada que se escribe junto a él"],
    kind: "formulario",
    campos: ["Enunciado nuevo", "Respuesta esperada", "Habilidad cubierta"],
    valores: ["Qué indica el cambio de color 076", "Hubo un cambio visible en el ensayo", "Interpretar una observación"],
  },
  {
    id: "ref-b-077",
    nombre: "Habilidades que cubre",
    resumen:
      "Muestra las habilidades que un reactivo puede cubrir dentro del examen de la materia. En esta muestra hay una habilidad marcada.",
    requiere: ["Habilidades que el reactivo puede cubrir", "Habilidad marcada para este enunciado"],
    kind: "chips",
    campos: ["Comprender la idea", "Aplicar el procedimiento", "Analizar resultados", "Argumentar la conclusión"],
    valores: ["Reconoce la idea central", "Sigue los pasos de la práctica 077", "Lee la tabla del ensayo", "Sostiene el cierre con datos"],
  },
  {
    id: "ref-b-078",
    nombre: "Nota de que no es un examen oficial",
    resumen:
      "Muestra la nota que aclara que estos reactivos no forman un examen oficial. El texto de la nota es de muestra y limita su uso al ensayo en clase.",
    requiere: [
      "Aclaración de que el banco no es un examen oficial",
      "Uso de ensayo permitido dentro de la clase",
      "Límite para no aplicarlo como evaluación real",
    ],
    kind: "nota",
    campos: ["Qué no representa", "Qué sí se puede hacer", "Quién lo consulta", "Dónde se queda", "Recordatorio de la nota"],
    valores: [
      "No es un examen oficial",
      "Ensayar el armado en clase",
      "Quien imparte la materia",
      "Dentro del aula 078",
      "No se aplica como evaluación real",
    ],
  },
  {
    id: "ref-b-079",
    nombre: "Fechas de aplicación de muestra",
    resumen:
      "Muestra los momentos en que se aplicaría un examen de ensayo, sin fijar día ni mes. El reparto de la pantalla es de muestra.",
    requiere: ["Momentos de aplicación del examen de ensayo", "Conjunto de reactivos que entra en cada momento"],
    kind: "horario",
    campos: ["Ensayo de la unidad", "Repaso de mayor exigencia", "Cierre con examen de ensayo"],
    valores: ["Reactivos de la unidad 079", "Solo los de más exigencia", "Versión completa de ensayo"],
  },
  {
    id: "ref-b-080",
    nombre: "Estado del banco",
    resumen:
      "Muestra el estado del banco de reactivos, del armado a la revisión de los enunciados. El estado es de muestra.",
    requiere: ["Estados del banco de reactivos", "Estado en el que está el banco ahora"],
    kind: "estado",
    campos: ["Banco en armado", "Banco en revisión de enunciados", "Banco listo para ensayo", "Banco apartado"],
    valores: ["Faltan reactivos de análisis", "Se leen los enunciados 080", "Sirve para practicar en clase", "No se usa en esta clase"],
  },
  {
    id: "ref-b-081",
    nombre: "Portafolio de evidencias",
    resumen:
      "Muestra el aviso del portafolio que el grupo irá armando con evidencias de las prácticas. El texto del aviso es de muestra.",
    requiere: ["Aviso del portafolio de evidencias", "Tipo de evidencia con la que se empieza"],
    kind: "aviso",
    campos: ["Portafolio anunciado", "Evidencia de entrada", "Para qué se arma", "Quién lo integra", "Dónde se consulta"],
    valores: [
      "Portafolio de la unidad",
      "Bitácora de la primera práctica",
      "Reunir el trabajo del aula",
      "Cada equipo de mesa 081",
      "En la carpeta de la clase",
    ],
  },
  {
    id: "ref-b-082",
    nombre: "Evidencias incluidas",
    resumen:
      "Muestra las evidencias que ya entran al portafolio, como bitácoras y reportes. La lista es de muestra.",
    requiere: ["Evidencias que ya están incluidas", "Evidencia que el portafolio todavía no tiene"],
    kind: "lista",
    campos: ["Evidencia de práctica", "Evidencia de reporte", "Evidencia que falta"],
    valores: ["Bitácora de mezclas 082", "Reporte de esa misma práctica", "Falta la reflexión"],
  },
  {
    id: "ref-b-083",
    nombre: "Tabla de avances del portafolio",
    resumen:
      "Muestra la tabla de avances del portafolio, evidencia por evidencia. Cada avance de la tabla es de muestra.",
    requiere: ["Avances del portafolio que muestra la tabla", "Evidencia a la que corresponde cada avance"],
    kind: "tabla",
    campos: ["Evidencia del portafolio", "Avance visible", "Qué le falta", "Lectura en el aula"],
    valores: ["Reflexión de la práctica", "Borrador ya integrado 083", "Falta ligarla a un criterio", "Se comenta en clase"],
  },
  {
    id: "ref-b-084",
    nombre: "Pasos para integrar una evidencia",
    resumen:
      "Muestra los pasos para integrar una evidencia al portafolio y anotar por qué entra. El paso activo es de muestra.",
    requiere: ["Pasos para integrar la evidencia al portafolio", "Evidencia que se está incorporando"],
    kind: "pasos",
    campos: ["Elegir la evidencia", "Revisar que esté completa", "Ubicarla en el portafolio", "Escribir por qué entra", "Marcar el avance"],
    valores: [
      "Bitácora elegida",
      "Tiene observación y cierre",
      "Sección de prácticas",
      "Deja ver el trabajo de la mesa 084",
      "Avance actualizado de ensayo",
    ],
  },
  {
    id: "ref-b-085",
    nombre: "Ficha de evidencia",
    resumen:
      "Muestra la ficha de una evidencia, con la práctica de la que sale y el criterio que cubre. Los datos de la ficha son de muestra.",
    requiere: ["Evidencia que describe la ficha", "Criterio de la rúbrica que esa evidencia cubre"],
    kind: "ficha",
    campos: ["Evidencia descrita", "Práctica de origen", "Criterio que cubre"],
    valores: ["Reporte de solubilidad 085", "Práctica de la unidad", "Análisis de resultados"],
  },
  {
    id: "ref-b-086",
    nombre: "Formulario de reflexión",
    resumen:
      "Muestra el formulario donde el equipo escribe la reflexión que acompaña una evidencia. El texto es de muestra y no se envía.",
    requiere: ["Reflexión que se escribe sobre la evidencia", "Evidencia del portafolio a la que responde"],
    kind: "formulario",
    campos: ["Evidencia que se reflexiona", "Qué se aprendió", "Qué se haría distinto", "Duda que queda"],
    valores: ["Bitácora de calor", "Leer con más cuidado el termómetro 086", "Repetir la medición", "Cómo anotar la duda del dato"],
  },
  {
    id: "ref-b-087",
    nombre: "Tipos de evidencia",
    resumen:
      "Muestra los tipos de evidencia que pueden entrar al portafolio de la materia. En esta muestra hay un tipo marcado.",
    requiere: ["Tipos de evidencia que admite el portafolio", "Tipo marcado para esta integración"],
    kind: "chips",
    campos: ["Bitácora de la práctica", "Reporte escrito", "Tabla de resultados", "Reflexión del equipo", "Esquema del montaje"],
    valores: ["Registro de la mesa", "Texto con conclusión", "Datos del ensayo 087", "Qué cambió el equipo", "Dibujo del dispositivo"],
  },
  {
    id: "ref-b-088",
    nombre: "Nota de autoría",
    resumen:
      "Muestra la nota que pide reconocer qué rol del equipo elaboró cada parte de la evidencia. El texto es de muestra y no nombra personas.",
    requiere: ["Nota de autoría que acompaña la evidencia", "Rol del equipo que se reconoce en ella"],
    kind: "nota",
    campos: ["Evidencia con autoría", "Rol que se reconoce", "Límite de la nota"],
    valores: ["Reporte del equipo 088", "Quien escribió la conclusión", "No sustituye a la evidencia"],
  },
  {
    id: "ref-b-089",
    nombre: "Calendario de entregas del portafolio",
    resumen:
      "Muestra el orden de entregas del portafolio a lo largo de la unidad, sin fechas. Ese calendario de ensayo es de muestra.",
    requiere: ["Momentos de entrega del portafolio", "Evidencia que toca entregar en cada momento"],
    kind: "horario",
    campos: ["Entrega de la primera bitácora", "Entrega del reporte central", "Entrega de la reflexión", "Entrega de la corrección"],
    valores: ["Bitácora de apertura", "Reporte de la práctica central 089", "Reflexión de la unidad", "Corrección pedida en clase"],
  },
  {
    id: "ref-b-090",
    nombre: "Estado del portafolio",
    resumen:
      "Muestra el estado del portafolio, desde el armado hasta la revisión de las evidencias. El estado marcado es de muestra.",
    requiere: ["Estados del portafolio de evidencias", "Estado en el que se encuentra el portafolio"],
    kind: "estado",
    campos: [
      "Portafolio apenas iniciado",
      "Portafolio incompleto",
      "Portafolio ya integrado",
      "Portafolio en revisión",
      "Portafolio con comentarios",
    ],
    valores: [
      "Solo hay una bitácora",
      "Falta la reflexión",
      "Las evidencias ya están juntas",
      "Se lee en el aula 090",
      "Hay un comentario por evidencia",
    ],
  },
  {
    id: "ref-b-091",
    nombre: "Coevaluación",
    resumen:
      "Muestra el aviso con el que empieza la coevaluación del trabajo entre equipos. El mensaje es de muestra y pide comentar con respeto.",
    requiere: ["Aviso de inicio de la coevaluación", "Trabajo de equipo que se va a valorar"],
    kind: "aviso",
    campos: ["Trabajo a coevaluar", "Modo del aviso", "Cuidado al comentar"],
    valores: ["Práctica hecha en equipo 091", "Comentario de una mesa a otra", "Hablar del trabajo y no de la persona"],
  },
  {
    id: "ref-b-092",
    nombre: "Preguntas de coevaluación",
    resumen:
      "Muestra las preguntas con las que una mesa valora el trabajo de otra. Cada pregunta de la lista es de muestra.",
    requiere: ["Preguntas que guían la coevaluación", "Aspecto del trabajo que cubre cada pregunta"],
    kind: "lista",
    campos: ["Pregunta sobre el método", "Pregunta sobre los datos", "Pregunta sobre la conclusión", "Pregunta sobre el equipo"],
    valores: [
      "El método se puede seguir",
      "Los datos traen unidad 092",
      "La conclusión usa lo observado",
      "Los roles se notan en la bitácora",
    ],
  },
  {
    id: "ref-b-093",
    nombre: "Tabla de acuerdos del equipo",
    resumen:
      "Muestra los acuerdos que el equipo anota después de escuchar la coevaluación. Las filas de la tabla son de muestra.",
    requiere: [
      "Acuerdos que el equipo anota en la tabla",
      "Comentario de coevaluación que los origina",
      "Evidencia que el acuerdo va a cambiar",
    ],
    kind: "tabla",
    campos: ["Acuerdo del equipo", "Origen en la coevaluación", "Rol que lo atiende", "Evidencia que cambia", "Cierre del acuerdo"],
    valores: [
      "Reescribir la conclusión",
      "Comentario de la otra mesa",
      "Rol de registro",
      "Reporte de la práctica 093",
      "Se revisa en la clase siguiente",
    ],
  },
  {
    id: "ref-b-094",
    nombre: "Pasos de la coevaluación",
    resumen:
      "Muestra los pasos de la coevaluación, desde leer el trabajo de otra mesa hasta dejar el comentario. El paso activo es de muestra.",
    requiere: ["Pasos para llevar la coevaluación", "Trabajo de otra mesa que se está leyendo"],
    kind: "pasos",
    campos: ["Leer el trabajo de otra mesa", "Valorar con la rúbrica", "Dejar el comentario"],
    valores: ["Reporte de la mesa vecina 094", "Mirar criterio por criterio", "Comentario de ensayo"],
  },
  {
    id: "ref-b-095",
    nombre: "Ficha del equipo",
    resumen:
      "Muestra la ficha de un equipo de trabajo, con su mesa, su práctica y el producto que presenta. Los datos son de muestra.",
    requiere: ["Equipo de trabajo que describe la ficha", "Producto de la práctica que ese equipo presenta"],
    kind: "ficha",
    campos: ["Equipo descrito", "Mesa de trabajo", "Práctica que presenta", "Producto del equipo"],
    valores: ["Equipo de ensayo", "Mesa junto a la ventana", "Práctica de densidad 095", "Bitácora y reporte"],
  },
  {
    id: "ref-b-096",
    nombre: "Formulario de coevaluación",
    resumen:
      "Muestra el formulario con el que una mesa deja su coevaluación del trabajo de otra. Lo escrito es de muestra y no se envía.",
    requiere: [
      "Coevaluación que se escribe sobre el otro equipo",
      "Criterio que se mira en el formulario",
      "Tono respetuoso que se pide en el comentario",
    ],
    kind: "formulario",
    campos: ["Equipo valorado", "Criterio mirado", "Lo que se sostiene", "Lo que puede mejorar", "Tono del comentario"],
    valores: [
      "Mesa de titulación",
      "Claridad del procedimiento",
      "El orden se entiende",
      "Falta la unidad en la tabla 096",
      "Comentario respetuoso de ensayo",
    ],
  },
  {
    id: "ref-b-097",
    nombre: "Aspectos a valorar",
    resumen:
      "Muestra los aspectos que se pueden valorar cuando un equipo revisa a otro. En esta muestra hay un aspecto marcado.",
    requiere: ["Aspectos que se pueden valorar entre equipos", "Aspecto marcado en esta ronda"],
    kind: "chips",
    campos: ["Colaboración en la mesa", "Cuidado del material", "Claridad de la evidencia"],
    valores: ["Cada rol se nota en el trabajo 097", "El vidrio volvió limpio", "La bitácora se puede leer"],
  },
  {
    id: "ref-b-098",
    nombre: "Nota de respeto",
    resumen:
      "Muestra la nota que pide centrar la coevaluación en el trabajo y no en las personas. El texto de esa nota es de muestra.",
    requiere: ["Nota de respeto que acompaña la coevaluación", "Límite de lo que el comentario puede señalar"],
    kind: "nota",
    campos: ["Foco del comentario", "Qué se evita", "Ejemplo de tono", "Cierre de la nota"],
    valores: ["Hablar de la evidencia", "No señalar a una persona 098", "Se puede mejorar el cierre", "El respeto forma parte de la ronda"],
  },
  {
    id: "ref-b-099",
    nombre: "Rondas de coevaluación",
    resumen:
      "Muestra las rondas de coevaluación dentro de la clase, de la lectura al acuerdo. El orden de las rondas es de muestra.",
    requiere: ["Rondas en que se organiza la coevaluación", "Actividad de cada ronda dentro de la clase"],
    kind: "horario",
    campos: ["Ronda para leer", "Ronda para comentar", "Ronda para responder", "Ronda para acordar", "Ronda para cerrar la clase"],
    valores: ["Leer el reporte ajeno", "Dejar la valoración", "El equipo contesta 099", "Se anota qué se corrige", "Se cierra la clase"],
  },
  {
    id: "ref-b-100",
    nombre: "Estado de la coevaluación",
    resumen:
      "Muestra el estado de la coevaluación, desde que abre la ronda hasta que cierra el comentario. El estado visible es de muestra.",
    requiere: ["Estados de la coevaluación del equipo", "Estado en el que va la ronda actual"],
    kind: "estado",
    campos: ["Coevaluación sin abrir", "Coevaluación en lectura", "Coevaluación ya cerrada"],
    valores: ["Aún no hay comentarios 100", "Las mesas leen el trabajo", "Los acuerdos ya quedaron"],
  },
];
