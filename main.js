//Select de todas las columnas

const columnaPendientes = document.querySelector("#pendientes");
const columnaEnProceso = document.querySelector("#proceso");
const columnaCompletadas = document.querySelector("#completadas");
const mensaje = document.querySelector("#mensaje");

//Contadores

const contadorPendientes = document.querySelector("#contador-pendientes");
const contadoEnProceso = document.querySelector("#contador-proceso");
const contadoCompletadas = document.querySelector("#contador-completadas");
const barraProgreso= document.querySelector("#barra-progreso");
const porcentaje= document.querySelector("#porcentaje");

new Sortable(columnaPendientes, {
  group: "shared",
  animation: 150,
  onStart: function (/**Event*/ evt) {
    let listaPendientes = columnaPendientes.getElementsByClassName("tarea");

    contadorPendientes.textContent = listaPendientes.length;
  },
  // Element dragging ended
  onAdd: function (evento) {
    var itemEl = evento.item; // dragged HTMLElement
    mensaje.textContent =
      "La tarea " +
      itemEl.textContent +
      " se ha movido a " +
      itemEl.parentNode.getAttribute("id") +
      ".";

    let listaPendientes = columnaPendientes.getElementsByClassName("tarea");

    contadorPendientes.textContent = listaPendientes.length;
          //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');
  },

  onRemove: function (evento) {
    var itemEl = evento.item; // dragged HTMLElement

      let listaPendientes = columnaPendientes.getElementsByClassName("tarea");

      contadorPendientes.textContent = listaPendientes.length;
          //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');
  },
});

new Sortable(columnaEnProceso, {
  group: "shared",
  animation: 150,

  onStart: function (/**Event*/ evt) {
    listaEnProceso = columnaEnProceso.getElementsByClassName("tarea");

    contadoEnProceso.textContent = listaEnProceso.length ;
  },

  onAdd: function (evento) {
    var itemEl = evento.item; // dragged HTMLElement
    mensaje.textContent =
      "La tarea " +
      itemEl.textContent +
      " se ha movido a " +
      itemEl.parentNode.getAttribute("id") +
      ".";

    let listaEnProceso = columnaEnProceso.getElementsByClassName("tarea");

    contadoEnProceso.textContent = listaEnProceso.length;

          //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');
  },

  onRemove: function (evento) {
    var itemEl = evento.item; // dragged HTMLElement

      let listaEnProceso = columnaEnProceso.getElementsByClassName("tarea");
      contadoEnProceso.textContent = listaEnProceso.length;
          //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');
  },
});

new Sortable(columnaCompletadas, {
  group: "shared",
  animation: 150,

  onStart: function (/**Event*/ evt) {
    let listaCompletadas = columnaCompletadas.getElementsByClassName("tarea");

    contadoCompletadas.textContent = listaCompletadas.length;
  },
  onAdd: function (evento) {
    var itemEl = evento.item; // dragged HTMLElement
    mensaje.textContent =
      "La tarea " +
      itemEl.textContent +
      " se ha movido a " +
      itemEl.parentNode.getAttribute("id") +
      ".";


          let listaCompletadas = columnaCompletadas.getElementsByClassName("tarea");

    contadoCompletadas.textContent = listaCompletadas.length;



          //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');
  },

  onRemove: function (evento) {

      let listaCompletadas = columnaCompletadas.getElementsByClassName("tarea");
      contadoCompletadas.textContent = listaCompletadas.length;
      


      //Barra progreso
let numPendientes = columnaPendientes.getElementsByClassName("tarea").length;
let numEnProceso = columnaEnProceso.getElementsByClassName("tarea").length;
let numCompletadas = columnaCompletadas.getElementsByClassName("tarea").length;
let totalTareas = numPendientes + numEnProceso + numCompletadas;
let resultado = Math.round((numCompletadas / totalTareas) * 100);      
porcentaje.textContent = resultado + "%";
barraProgreso.setAttribute('style', 'width: ' + resultado + '%');

  },



});

