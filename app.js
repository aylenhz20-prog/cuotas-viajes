// Lista fija de alumnos: los nombres se cambian acá.
var alumnos = [
  { nombre: "Aylen", pagado: 0 },
  { nombre: "Bruno", pagado: 0 },
  { nombre: "Carla", pagado: 0 },
  { nombre: "Diego", pagado: 0 },
  { nombre: "Elena", pagado: 0 },
  { nombre: "Federico", pagado: 0 }
];

var costo = 120000;
var historial = [];

function pesos(numero) {
  return numero.toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 2
  });
}

function saldoDe(alumno) {
  return Math.max(0, costo - alumno.pagado);
}

function estadoDe(alumno) {
  return saldoDe(alumno) > 0 ? "Debe" : "Al día";
}

function dibujarTabla() {
  var cuerpo = document.getElementById("tabla");
  cuerpo.innerHTML = "";

  alumnos.forEach(function (alumno) {
    var saldo = saldoDe(alumno);
    var fila = document.createElement("tr");

    fila.innerHTML =
      "<td>" + alumno.nombre + "</td>" +
      "<td>" + pesos(costo) + "</td>" +
      "<td>" + pesos(alumno.pagado) + "</td>" +
      "<td" + (saldo > 0 ? ' class="debe"' : "") + ">" + pesos(saldo) + "</td>" +
      "<td>" + estadoDe(alumno) + "</td>";

    cuerpo.appendChild(fila);
  });
}

function dibujarResumen() {
  var recaudado = 0;
  var pendiente = 0;
  var conDeuda = 0;

  alumnos.forEach(function (alumno) {
    recaudado = recaudado + alumno.pagado;
    pendiente = pendiente + saldoDe(alumno);
    if (saldoDe(alumno) > 0) {
      conDeuda = conDeuda + 1;
    }
  });

  document.getElementById("resumen").innerHTML =
    "<strong>Recaudado:</strong> " + pesos(recaudado) + "<br>" +
    "<strong>Pendiente:</strong> " + pesos(pendiente) + "<br>" +
    "<strong>Alumnos con deuda:</strong> " + conDeuda;
}

function dibujarTodo() {
  dibujarTabla();
  dibujarResumen();
  dibujarHistorial();
}

function dibujarHistorial() {
  var lista = document.getElementById("historial");
  lista.innerHTML = "";

  if (historial.length === 0) {
    var vacio = document.createElement("li");
    vacio.textContent = "Todavía no hay pagos registrados.";
    lista.appendChild(vacio);
    return;
  }

  historial.forEach(function (pago) {
    var item = document.createElement("li");
    item.textContent =
      pago.fecha.toLocaleString("es-AR", { dateStyle: "short", timeStyle: "short" }) +
      " — " + pago.nombre + ": " + pesos(pago.monto);
    lista.appendChild(item);
  });
}

function cargarAlumnosEnSelect() {
  var select = document.getElementById("alumno");

  alumnos.forEach(function (alumno, indice) {
    var opcion = document.createElement("option");
    opcion.value = indice;
    opcion.textContent = alumno.nombre;
    select.appendChild(opcion);
  });
}

document.getElementById("costo").addEventListener("input", function () {
  costo = Number(this.value) || 0;
  dibujarTodo();
});

document.getElementById("form-pago").addEventListener("submit", function (evento) {
  evento.preventDefault();

  var indice = Number(document.getElementById("alumno").value);
  var monto = Number(document.getElementById("monto").value);
  var alumno = alumnos[indice];

  if (!monto || monto <= 0) {
    alert("Escribí un monto mayor a cero.");
    return;
  }

  var saldo = saldoDe(alumno);

  if (saldo === 0) {
    alert(alumno.nombre + " ya está al día.");
    return;
  }

  if (monto > saldo) {
    alert(
      "El monto supera el saldo de " + alumno.nombre + " (" + pesos(saldo) + "). " +
      "Se registra solo el saldo pendiente."
    );
    monto = saldo;
  }

  alumno.pagado = alumno.pagado + monto;
  historial.unshift({ nombre: alumno.nombre, monto: monto, fecha: new Date() });
  document.getElementById("monto").value = "";
  dibujarTodo();
});

cargarAlumnosEnSelect();
dibujarTodo();
