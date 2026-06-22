const { useState } = React;
const elemento = React.createElement;

function CampoFormulario({ texto, nombre, tipo, valor, alCambiar, minimo, maximo, paso }) {
  return elemento(
    "label",
    null,
    texto,
    elemento("input", {
      name: nombre,
      type: tipo,
      value: valor,
      onChange: alCambiar,
      min: minimo,
      max: maximo,
      step: paso,
      required: true
    })
  );
}

function FormularioPersona({ alAgregar }) {
  const datosIniciales = {
    nombre: "",
    apellido: "",
    edad: "",
    altura: "",
    peso: ""
  };
  const [datos, setDatos] = useState(datosIniciales);

  function actualizarCampo(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
  }

  function enviarFormulario(evento) {
    evento.preventDefault();

    const persona = {
      id: Date.now(),
      nombre: datos.nombre.trim(),
      apellido: datos.apellido.trim(),
      edad: Number(datos.edad),
      altura: Number(datos.altura),
      peso: Number(datos.peso)
    };

    if (!persona.nombre || !persona.apellido || persona.altura <= 0 || persona.peso <= 0) {
      return;
    }

    alAgregar(persona);
    setDatos(datosIniciales);
  }

  const campos = [
    { texto: "Nombre", nombre: "nombre", tipo: "text" },
    { texto: "Apellido", nombre: "apellido", tipo: "text" },
    { texto: "Edad", nombre: "edad", tipo: "number", minimo: "1", maximo: "120" },
    {
      texto: "Altura (metros)",
      nombre: "altura",
      tipo: "number",
      minimo: "0.5",
      maximo: "2.5",
      paso: "0.01"
    },
    {
      texto: "Peso (kg)",
      nombre: "peso",
      tipo: "number",
      minimo: "1",
      maximo: "500",
      paso: "0.1"
    }
  ];

  return elemento(
    "section",
    { className: "panel" },
    elemento("h2", null, "Cargar persona"),
    elemento(
      "form",
      { className: "formulario-persona", onSubmit: enviarFormulario },
      ...campos.map((campo) =>
        elemento(CampoFormulario, {
          key: campo.nombre,
          ...campo,
          valor: datos[campo.nombre],
          alCambiar: actualizarCampo
        })
      ),
      elemento("button", { type: "submit" }, "Agregar persona")
    )
  );
}

function FilaPersona({ persona, alQuitar }) {
  const imc = (persona.peso / (persona.altura * persona.altura)).toFixed(2);

  return elemento(
    "tr",
    null,
    elemento("td", null, persona.nombre),
    elemento("td", null, persona.apellido),
    elemento("td", null, persona.edad),
    elemento("td", null, `${persona.altura.toFixed(2)} m`),
    elemento("td", null, `${persona.peso.toFixed(1)} kg`),
    elemento("td", null, imc),
    elemento(
      "td",
      null,
      elemento(
        "button",
        {
          className: "boton-eliminar",
          type: "button",
          onClick: function () {
            alQuitar(persona.id);
          }
        },
        "Quitar"
      )
    )
  );
}

function TablaPersonas({ personas, alQuitar }) {
  const encabezados = ["Nombre", "Apellido", "Edad", "Altura", "Peso", "IMC", "Acción"];

  const contenido = personas.length === 0
    ? elemento(
        "tr",
        { className: "fila-vacia" },
        elemento("td", { colSpan: 7 }, "Todavía no hay personas cargadas.")
      )
    : personas.map((persona) =>
        elemento(FilaPersona, {
          key: persona.id,
          persona: persona,
          alQuitar: alQuitar
        })
      );

  return elemento(
    "section",
    { className: "panel" },
    elemento("h2", null, "Personas registradas"),
    elemento(
      "div",
      { className: "tabla-contenedor" },
      elemento(
        "table",
        null,
        elemento(
          "thead",
          null,
          elemento(
            "tr",
            null,
            ...encabezados.map((encabezado) =>
              elemento("th", { key: encabezado }, encabezado)
            )
          )
        ),
        elemento("tbody", null, contenido)
      )
    )
  );
}

function Aplicacion() {
  const [personas, setPersonas] = useState([]);

  function agregarPersona(persona) {
    setPersonas((personasActuales) => [...personasActuales, persona]);
  }

  function quitarPersona(id) {
    setPersonas((personasActuales) =>
      personasActuales.filter((persona) => persona.id !== id)
    );
  }

  return elemento(
    React.Fragment,
    null,
    elemento(FormularioPersona, { alAgregar: agregarPersona }),
    elemento(TablaPersonas, { personas: personas, alQuitar: quitarPersona })
  );
}

const raiz = ReactDOM.createRoot(document.querySelector("#raiz"));
raiz.render(elemento(Aplicacion));
