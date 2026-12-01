const pantalla = document.querySelector("#pantalla");
const botonesNumero = document.querySelectorAll("[data-numero]");
const botonesOperador = document.querySelectorAll("[data-operador]");
const botonesAccion = document.querySelectorAll("[data-accion]");

let numeroActual = "0";
let numeroAnterior = null;
let operadorActual = null;
let reiniciarPantalla = false;


function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "Error";
  }
  return a / b;
}


function calcular(a, b, operador) {
  switch (operador) {
    case "+":
      return sumar(a, b);
    case "-":
      return restar(a, b);
    case "*":
      return multiplicar(a, b);
    case "/":
      return dividir(a, b);
    default:
      return b;
  }
}

function actualizarPantalla() {
  pantalla.value = numeroActual;
}

function agregarNumero(numero) {
  if (numeroActual === "Error") {
    limpiarCalculadora();
  }
  if (numeroActual === "0" || reiniciarPantalla) {
    numeroActual = numero;
    reiniciarPantalla = false;
  } else {
    numeroActual += numero;
  }
  actualizarPantalla();
}

function agregarPunto() {
  if (reiniciarPantalla) {
    numeroActual = "0";
    reiniciarPantalla = false;
  }
  if (!numeroActual.includes(".")) {
    numeroActual += ".";
  }
  actualizarPantalla();
}

function elegirOperador(operador) {
  if (numeroActual === "Error") return;

  if (operadorActual !== null && !reiniciarPantalla) {
    resolverOperacion();
  }
  numeroAnterior = parseFloat(numeroActual);
  operadorActual = operador;
  reiniciarPantalla = true;
}

function resolverOperacion() {
  if (operadorActual === null || numeroAnterior === null) return;

  const resultado = calcular(numeroAnterior, parseFloat(numeroActual), operadorActual);

  if (resultado === "Error") {
    numeroActual = "Error";
  } else {
   
    numeroActual = String(Math.round(resultado * 1e10) / 1e10);
  }

  operadorActual = null;
  numeroAnterior = null;
  reiniciarPantalla = true;
  actualizarPantalla();
}

function limpiarCalculadora() {
  numeroActual = "0";
  numeroAnterior = null;
  operadorActual = null;
  reiniciarPantalla = false;
  actualizarPantalla();
}

function borrarUltimo() {
  if (numeroActual === "Error" || reiniciarPantalla) {
    limpiarCalculadora();
    return;
  }
  numeroActual = numeroActual.length > 1 ? numeroActual.slice(0, -1) : "0";
  actualizarPantalla();
}


botonesNumero.forEach(function (boton) {
  boton.addEventListener("click", function () {
    agregarNumero(boton.dataset.numero);
  });
});

botonesOperador.forEach(function (boton) {
  boton.addEventListener("click", function () {
    elegirOperador(boton.dataset.operador);
  });
});

botonesAccion.forEach(function (boton) {
  boton.addEventListener("click", function () {
    const accion = boton.dataset.accion;
    if (accion === "limpiar") limpiarCalculadora();
    if (accion === "borrar") borrarUltimo();
    if (accion === "punto") agregarPunto();
    if (accion === "igual") resolverOperacion();
  });
});


const formTarea = document.querySelector("#formTarea");
const inputTarea = document.querySelector("#inputTarea");
const listaTareas = document.querySelector("#listaTareas");
const mensajeTareas = document.querySelector("#mensajeTareas");
const contadorTareas = document.querySelector("#contadorTareas");

let tareas = [
  { id: 1, texto: "Estudiar JavaScript", completada: false },
  { id: 2, texto: "Terminar el proyecto", completada: false }
];
let siguienteId = 3;

function agregarTarea(texto) {
  const nuevaTarea = {
    id: siguienteId,
    texto: texto,
    completada: false
  };
  siguienteId++;
  tareas.push(nuevaTarea);
  mostrarTareas();
}

function eliminarTarea(id) {
  tareas = tareas.filter(function (tarea) {
    return tarea.id !== id;
  });
  mostrarTareas();
}

function completarTarea(id) {
  tareas.forEach(function (tarea) {
    if (tarea.id === id) {
      tarea.completada = !tarea.completada;
    }
  });
  mostrarTareas();
}

function actualizarContador() {
  const total = tareas.length;
  const hechas = tareas.filter(function (tarea) {
    return tarea.completada;
  }).length;

  if (total === 0) {
    contadorTareas.textContent = "No hay tareas. ¡Agregá una!";
  } else {
    contadorTareas.textContent = hechas + " de " + total + " tareas completadas";
  }
}

function mostrarTareas() {
  listaTareas.innerHTML = "";

  tareas.forEach(function (tarea) {
    const li = document.createElement("li");
    li.classList.add("tarea");
    if (tarea.completada) {
      li.classList.add("completada");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = tarea.completada;
    checkbox.setAttribute("aria-label", "Marcar como completada");
    checkbox.addEventListener("change", function () {
      completarTarea(tarea.id);
    });

    const span = document.createElement("span");
    span.classList.add("texto-tarea");
    span.textContent = tarea.texto;

    const botonEliminar = document.createElement("button");
    botonEliminar.classList.add("btn-eliminar");
    botonEliminar.textContent = "Eliminar";
    botonEliminar.addEventListener("click", function () {
      eliminarTarea(tarea.id);
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(botonEliminar);
    listaTareas.appendChild(li);
  });

  actualizarContador();
}

formTarea.addEventListener("submit", function (evento) {
  evento.preventDefault();
  const texto = inputTarea.value.trim();

  if (texto === "") {
    mensajeTareas.textContent = "Por favor, escribí una tarea antes de agregar.";
    return;
  }

  mensajeTareas.textContent = "";
  agregarTarea(texto);
  inputTarea.value = "";
  inputTarea.focus();
});

mostrarTareas();


const imagenPrincipal = document.querySelector("#imagenPrincipal");
const descripcionImagen = document.querySelector("#descripcionImagen");
const contenedorMiniaturas = document.querySelector("#miniaturas");


const imagenes = [
  { src: "img/montaña.svg", descripcion: "Atardecer en la montaña" },
  { src: "img/rio.svg", descripcion: "Océano" },
  { src: "img/bosque.svg", descripcion: "Bosque de pinos" },
  { src: "img/sol.svg", descripcion: "Desierto al amanecer" },
  { src: "img/luna.svg", descripcion: "Noche estrellada" }
];

function mostrarImagen(indice) {
  const imagen = imagenes[indice];


  imagenPrincipal.classList.add("cambiando");
  setTimeout(function () {
    imagenPrincipal.src = imagen.src;
    imagenPrincipal.alt = imagen.descripcion;
    descripcionImagen.textContent = imagen.descripcion;
    imagenPrincipal.classList.remove("cambiando");
  }, 250);


  const miniaturas = document.querySelectorAll(".miniaturas img");
  miniaturas.forEach(function (mini, i) {
    mini.classList.toggle("activa", i === indice);
  });
}

function crearMiniaturas() {
  imagenes.forEach(function (imagen, indice) {
    const mini = document.createElement("img");
    mini.src = imagen.src;
    mini.alt = "Miniatura: " + imagen.descripcion;
    mini.tabIndex = 0;
    mini.addEventListener("click", function () {
      mostrarImagen(indice);
    });
    mini.addEventListener("keydown", function (evento) {
      if (evento.key === "Enter") mostrarImagen(indice);
    });
    contenedorMiniaturas.appendChild(mini);
  });
}

crearMiniaturas();
mostrarImagen(0);
