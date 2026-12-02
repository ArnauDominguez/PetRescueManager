import { useState, useEffect } from 'react';
import { iniciarSesion, cerrarSesion } from './supabase/auth';
import { obtenerAnimales } from './supabase/animales';
import { supabase } from './supabase/conexion';

function App() {

  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [usuario, setUsuario] = useState(null);
  const [animales, setAnimales] = useState([]);
  const [cargando, setCargando] = useState(false);
  const [errorAnimales, setErrorAnimales] = useState("");

  // Comprobar si existe una sesión iniciada
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUsuario(data.session?.user ?? null);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (evento, sesion) => {
        setUsuario(sesion?.user ?? null);
      }
    );

    return () => data.subscription.unsubscribe();
  }, []);

  // Iniciar sesión
  async function login(evento) {
    evento.preventDefault();

    setMensaje("");
    setCargando(true);

    try {
      const { error } = await iniciarSesion(correo, contrasena);

      if (error) {
        setMensaje("No se ha podido iniciar sesión: " + error.message);
      } else {
        setContrasena("");
      }
    } catch (error) {
      setMensaje("Error de conexión con Supabase.");
    } finally {
      setCargando(false);
    }
  }

  // Consultar animales
  async function cargarAnimales() {
    setErrorAnimales("");

    const { data, error } = await obtenerAnimales();

    if (error) {
      setErrorAnimales(error.message);
    } else {
      setAnimales(data);
    }
  }

  useEffect(() => {
    if (usuario) {
      cargarAnimales();
    } else {
      setAnimales([]);
    }
  }, [usuario]);

  // Cerrar sesión
  async function logout() {
    const { error } = await cerrarSesion();

    if (error) {
      setErrorAnimales(error.message);
    } else {
      setCorreo("");
      setContrasena("");
      setMensaje("");
    }
  }

  const estilos = {
    pagina: {
      minHeight: "100vh",
      backgroundColor: "#111312",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      color: "#e5e7e6",
    },

    paginaPanel: {
      minHeight: "100vh",
      backgroundColor: "#111312",
      display: "flex",
      flexDirection: "column",
      fontFamily: "Arial, sans-serif",
      color: "#e5e7e6",
    },

    tarjeta: {
      width: "100%",
      maxWidth: "390px",
    },

    titulo: {
      fontSize: "32px",
      fontWeight: "600",
      letterSpacing: "0.3px",
    },

    contenido: {
      backgroundColor: "#1a1d1b",
      border: "1px solid #2b302d",
      borderRadius: "14px",
      padding: "32px",
    },

    subtitulo: {
      fontSize: "24px",
      fontWeight: "600",
      marginBottom: "10px",
      color: "#f0f2f1",
    },

    descripcion: {
      color: "#929a95",
      fontSize: "14px",
      lineHeight: "1.6",
      marginBottom: "30px",
    },

    etiqueta: {
      display: "block",
      fontSize: "13px",
      color: "#c5cbc7",
      marginBottom: "9px",
    },

    input: {
      width: "100%",
      padding: "13px",
      backgroundColor: "#121514",
      border: "1px solid #343a36",
      borderRadius: "8px",
      color: "#e5e7e6",
      outline: "none",
      fontSize: "14px",
      marginBottom: "22px",
      boxSizing: "border-box",
    },

    boton: {
      width: "100%",
      padding: "13px",
      backgroundColor: "#789783",
      color: "#111312",
      border: "none",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "600",
      marginTop: "5px",
      cursor: "pointer",
    },

    pie: {
      textAlign: "center",
      color: "#707873",
      fontSize: "12px",
      marginTop: "25px",
    },

    error: {
      color: "#e88b8b",
      fontSize: "13px",
      textAlign: "center",
      marginTop: "15px",
    },

    panel: {
      width: "100%",
      maxWidth: "1000px",
      margin: "0 auto",
      padding: "30px 20px",
      boxSizing: "border-box",
    },

    cabecera: {
      width: "100%",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
      gap: "16px",
      backgroundColor: "#1a1d1b",
      borderBottom: "1px solid #2b302d",
      padding: "18px 28px",
      boxSizing: "border-box",
    },

    tituloCabecera: {
      margin: 0,
      fontSize: "22px",
      fontWeight: "600",
      letterSpacing: "0.3px",
      color: "#f0f2f1",
    },

    tabla: {
      width: "100%",
      borderCollapse: "collapse",
      marginTop: "20px",
      textAlign: "left",
    },

    celda: {
      padding: "15px",
      borderBottom: "1px solid #343a36",
    },
  };

  // PANEL DE GESTIÓN

  if (usuario) {
    return (
      <div style={estilos.paginaPanel}>
        <header style={estilos.cabecera}>
          <div>
            <h1 style={estilos.tituloCabecera}>PetRescue Manager</h1>
            <p style={{ color: "#929a95", margin: "4px 0 0 0", fontSize: "13px" }}>
              Sesión iniciada: {usuario.email}
            </p>
          </div>

          <button
            onClick={logout}
            style={{ ...estilos.boton, width: "auto", marginTop: 0, padding: "10px 18px" }}
          >
            Cerrar sesión
          </button>
        </header>

        <div style={estilos.panel}>
          <div style={estilos.contenido}>
            <h2>Panel de gestión</h2>

            <p style={{ color: "#929a95" }}>
              Gestión de animales de la protectora.
            </p>

            <h3>Animales registrados: {animales.length}</h3>

            <button
              onClick={cargarAnimales}
              style={{ ...estilos.boton, width: "auto" }}
            >
              Actualizar animales
            </button>

            {errorAnimales && (
              <p style={estilos.error}>{errorAnimales}</p>
            )}

            <div style={{ overflowX: "auto" }}>
              <table style={estilos.tabla}>
                <thead>
                  <tr style={{ color: "#789783" }}>
                    <th style={estilos.celda}>Nombre</th>
                    <th style={estilos.celda}>Especie</th>
                    <th style={estilos.celda}>Raza</th>
                    <th style={estilos.celda}>Edad</th>
                    <th style={estilos.celda}>Estado</th>
                  </tr>
                </thead>

                <tbody>
                  {animales.map((animal) => (
                    <tr key={animal.id}>
                      <td style={estilos.celda}>{animal.nombre}</td>
                      <td style={estilos.celda}>{animal.especie}</td>
                      <td style={estilos.celda}>{animal.raza}</td>
                      <td style={estilos.celda}>{animal.edad}</td>
                      <td style={estilos.celda}>{animal.estado}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

          </div>

          <p style={estilos.pie}>
            PetRescue Manager · 2026
          </p>
        </div>
      </div>
    );
  }

  // PÁGINA DE INICIO DE SESIÓN

  return (
    <div style={estilos.pagina}>
      <div style={estilos.tarjeta}>

        <div style={{ marginBottom: "30px", textAlign: "center" }}>
          <span style={estilos.titulo}>
            PetRescue Manager
          </span>
        </div>

        <div style={estilos.contenido}>

          <h1 style={{ textAlign: "center", ...estilos.subtitulo }}>
            Bienvenido
          </h1>

          <p style={{ textAlign: "center", ...estilos.descripcion }}>
            Accede al espacio de gestión de tu protectora.
          </p>

          <form onSubmit={login}>

            <label style={estilos.etiqueta}>
              Correo electrónico
            </label>

            <input
              type="email"
              placeholder="nombre@gmail.com"
              style={estilos.input}
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />

            <label style={estilos.etiqueta}>
              Contraseña
            </label>

            <input
              type="password"
              placeholder="Introduce tu contraseña"
              style={estilos.input}
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
              required
            />

            <button
              type="submit"
              style={estilos.boton}
              disabled={cargando}
            >
              {cargando ? "Conectando..." : "Iniciar sesión"}
            </button>

            {mensaje && (
              <p style={estilos.error}>{mensaje}</p>
            )}

          </form>

        </div>

        <p style={estilos.pie}>
          PetRescue Manager · 2026
        </p>

      </div>
    </div>
  );
}

export default App;
