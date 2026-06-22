const materias = [
  { nombre: "Programación", profesor: "Laura Gómez", nivel: 1 },
  { nombre: "Base de Datos", profesor: "Martín Pérez", nivel: 2 },
  { nombre: "Matemática", profesor: "Ana López", nivel: 1 },
  { nombre: "Redes", profesor: "Carlos Díaz", nivel: 3 },
  { nombre: "Sistemas Operativos", profesor: "Sofía Ruiz", nivel: 2 },
  { nombre: "Desarrollo Web", profesor: "Diego Torres", nivel: 2 }
];

const contenedorTarjetas = document.querySelector("#contenedor-tarjetas");
const botonOrdenar = document.querySelector("#boton-ordenar");
let ordenAscendente = true;

function mostrarMaterias(lista) {
  contenedorTarjetas.innerHTML = "";

  lista.forEach(function (materia) {
    const tarjeta = document.createElement("article");
    tarjeta.className = "tarjeta-materia";
    tarjeta.innerHTML = `
      <h3>${materia.nombre}</h3>
      <p>Profesor/a: ${materia.profesor}</p>
      <p class="nivel">Nivel ${materia.nivel}</p>
    `;
    contenedorTarjetas.appendChild(tarjeta);
  });
}

function ordenarMaterias() {
  const materiasOrdenadas = [...materias].sort(function (a, b) {
    if (ordenAscendente) {
      return a.nombre.localeCompare(b.nombre);
    }
    return b.nombre.localeCompare(a.nombre);
  });

  mostrarMaterias(materiasOrdenadas);
  ordenAscendente = !ordenAscendente;
  botonOrdenar.textContent = ordenAscendente
    ? "Ordenar de A a Z"
    : "Ordenar de Z a A";
}

botonOrdenar.addEventListener("click", ordenarMaterias);
mostrarMaterias(materias);
