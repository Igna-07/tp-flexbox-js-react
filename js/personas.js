const formulario = document.querySelector("#formulario-persona");
const cuerpoTabla = document.querySelector("#cuerpo-tabla");
const personas = [];

function calcularImc(peso, altura) {
  return (peso / (altura * altura)).toFixed(2);
}

function mostrarPersonas() {
  cuerpoTabla.innerHTML = "";

  if (personas.length === 0) {
    cuerpoTabla.innerHTML = `
      <tr class="fila-vacia">
        <td colspan="7">Todavía no hay personas cargadas.</td>
      </tr>
    `;
    return;
  }

  personas.forEach(function (persona, indice) {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${persona.nombre}</td>
      <td>${persona.apellido}</td>
      <td>${persona.edad}</td>
      <td>${persona.altura.toFixed(2)} m</td>
      <td>${persona.peso.toFixed(1)} kg</td>
      <td>${calcularImc(persona.peso, persona.altura)}</td>
      <td>
        <button class="boton-eliminar" type="button" data-indice="${indice}">
          Quitar
        </button>
      </td>
    `;
    cuerpoTabla.appendChild(fila);
  });
}

function agregarPersona(evento) {
  evento.preventDefault();

  const datos = new FormData(formulario);
  const persona = {
    nombre: datos.get("nombre").trim(),
    apellido: datos.get("apellido").trim(),
    edad: Number(datos.get("edad")),
    altura: Number(datos.get("altura")),
    peso: Number(datos.get("peso"))
  };

  if (!persona.nombre || !persona.apellido || persona.altura <= 0 || persona.peso <= 0) {
    return;
  }

  personas.push(persona);
  mostrarPersonas();
  formulario.reset();
  document.querySelector("#nombre").focus();
}

function quitarPersona(evento) {
  const boton = evento.target.closest(".boton-eliminar");

  if (!boton) {
    return;
  }

  const indice = Number(boton.dataset.indice);
  personas.splice(indice, 1);
  mostrarPersonas();
}

formulario.addEventListener("submit", agregarPersona);
cuerpoTabla.addEventListener("click", quitarPersona);
