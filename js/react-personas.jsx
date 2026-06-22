const { useState } = React;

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

  return (
    <section className="panel">
      <h2>Cargar persona</h2>
      <form className="formulario-persona" onSubmit={enviarFormulario}>
        <label>
          Nombre
          <input
            name="nombre"
            type="text"
            value={datos.nombre}
            onChange={actualizarCampo}
            required
          />
        </label>

        <label>
          Apellido
          <input
            name="apellido"
            type="text"
            value={datos.apellido}
            onChange={actualizarCampo}
            required
          />
        </label>

        <label>
          Edad
          <input
            name="edad"
            type="number"
            min="1"
            max="120"
            value={datos.edad}
            onChange={actualizarCampo}
            required
          />
        </label>

        <label>
          Altura (metros)
          <input
            name="altura"
            type="number"
            min="0.5"
            max="2.5"
            step="0.01"
            value={datos.altura}
            onChange={actualizarCampo}
            required
          />
        </label>

        <label>
          Peso (kg)
          <input
            name="peso"
            type="number"
            min="1"
            max="500"
            step="0.1"
            value={datos.peso}
            onChange={actualizarCampo}
            required
          />
        </label>

        <button type="submit">Agregar persona</button>
      </form>
    </section>
  );
}

function TablaPersonas({ personas, alQuitar }) {
  function calcularImc(peso, altura) {
    return (peso / (altura * altura)).toFixed(2);
  }

  return (
    <section className="panel">
      <h2>Personas registradas</h2>
      <div className="tabla-contenedor">
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Apellido</th>
              <th>Edad</th>
              <th>Altura</th>
              <th>Peso</th>
              <th>IMC</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {personas.length === 0 ? (
              <tr className="fila-vacia">
                <td colSpan="7">Todavía no hay personas cargadas.</td>
              </tr>
            ) : (
              personas.map((persona) => (
                <tr key={persona.id}>
                  <td>{persona.nombre}</td>
                  <td>{persona.apellido}</td>
                  <td>{persona.edad}</td>
                  <td>{persona.altura.toFixed(2)} m</td>
                  <td>{persona.peso.toFixed(1)} kg</td>
                  <td>{calcularImc(persona.peso, persona.altura)}</td>
                  <td>
                    <button
                      className="boton-eliminar"
                      type="button"
                      onClick={() => alQuitar(persona.id)}
                    >
                      Quitar
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Aplicacion() {
  const [personas, setPersonas] = useState([]);

  function agregarPersona(persona) {
    setPersonas([...personas, persona]);
  }

  function quitarPersona(id) {
    setPersonas(personas.filter((persona) => persona.id !== id));
  }

  return (
    <>
      <FormularioPersona alAgregar={agregarPersona} />
      <TablaPersonas personas={personas} alQuitar={quitarPersona} />
    </>
  );
}

const raiz = ReactDOM.createRoot(document.querySelector("#raiz"));
raiz.render(<Aplicacion />);
