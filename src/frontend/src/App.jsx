
import { useState, useEffect } from 'react';
import {iniciarSesion, cerrarSesion, registrarUsuario} from './supabase/auth';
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
  const [mostrarRegistro, setMostrarRegistro] = useState(false);
  const [nombreRegistro, setNombreRegistro] = useState("");
  const [apellidoRegistro, setApellidoRegistro] = useState("");
  const [correoRegistro, setCorreoRegistro] = useState("");
  const [telefonoRegistro, setTelefonoRegistro] = useState("");
  const [contrasenaRegistro, setContrasenaRegistro] = useState("");
  const [repetirContrasena, setRepetirContrasena] = useState("");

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
  //Registrar
  async function registrar() {
        setMostrarRegistro(true);
  }
  // Completar el registro de un nuevo usuario
  async function completarRegistro(evento) {
    evento.preventDefault();

    setMensaje("");

  // Comprobar que las contraseñas coinciden
    if (contrasenaRegistro !== repetirContrasena) {
      setMensaje("Las contraseñas no coinciden.");
      return;
    }

    // Comprobar la longitud de la contraseña
    if (contrasenaRegistro.length < 8) {
      setMensaje("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    setCargando(true);

    try {

      // Enviar los datos a Supabase
      const { data, error } = await registrarUsuario(
        nombreRegistro,
        apellidoRegistro,
        correoRegistro,
        telefonoRegistro,
        contrasenaRegistro
      );

      // Comprobar si existe algún error
      if (error) {
        setMensaje("Error al registrarse: " + error.message);
        return;
      }

      // Preparar el inicio de sesión
      setCorreo(correoRegistro);

      // Limpiar los campos del formulario
      setNombreRegistro("");
      setApellidoRegistro("");
      setCorreoRegistro("");
      setTelefonoRegistro("");
      setContrasenaRegistro("");
      setRepetirContrasena("");

      // Volver a la página de inicio de sesión
      setMostrarRegistro(false);

      if (data.session) {
        setMensaje("");
      } else {
        setMensaje("Revisa tu correo para confirmar tu cuenta.");
      }

    } catch (error) {

      setMensaje("Error de conexión con Supabase.");

    } finally {

      setCargando(false);

    }
  }
  const estilos = {

    // PÁGINA DE LOGIN

    pagina: {
      minHeight: "100vh",
      backgroundColor: "#111312",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      color: "#e5e7e6",
      boxSizing: "border-box",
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
      color: "#e5e7e6",
      border: "none",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "600",
      marginTop: "5px",
      cursor: "pointer",
    },

    botonRegistro: {
      width: "100%",
      padding: "13px",
      backgroundColor: "#ffffff00",
      color: "#e5e7e6",
      border: "none",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "500",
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

    //Pagina Registro

    paginaRegistro: {
      minHeight: "100vh",
      backgroundColor: "#111312",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      padding: "20px",
      fontFamily: "Arial, sans-serif",
      color: "#e5e7e6",
      boxSizing: "border-box",
    },

    // PANEL PRINCIPAL

    paginaPanel: {
      minHeight: "100vh",
      backgroundColor: "#111312",
      display: "flex",
      flexDirection: "column",
      fontFamily: "Arial, sans-serif",
      color: "#e5e7e6",
    },

    cabecera: {
      width: "100%",
      minHeight: "82px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      gap: "20px",
      backgroundColor: "#1a1d1b",
      borderBottom: "1px solid #2b302d",
      padding: "15px 35px",
      boxSizing: "border-box",
    },

    tituloCabecera: {
      margin: 0,
      fontSize: "24px",
      fontWeight: "600",
      color: "#f0f2f1",
    },

    zonaUsuario: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },

    perfil: {
      width: "43px",
      height: "43px",
      borderRadius: "50%",
      backgroundColor: "#35443b",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "21px",
    },

    datosUsuario: {
      display: "flex",
      flexDirection: "column",
      gap: "4px",
    },

    nombreUsuario: {
      fontSize: "14px",
      color: "#e5e7e6",
      fontWeight: "600",
    },

    rolUsuario: {
      fontSize: "12px",
      color: "#929a95",
    },

    botonLogout: {
      backgroundColor: "transparent",
      color: "#789783",
      border: "1px solid #343a36",
      borderRadius: "8px",
      padding: "11px 17px",
      fontSize: "13px",
      fontWeight: "600",
      cursor: "pointer",
      marginLeft: "12px",
    },

    cuerpo: {
      display: "flex",
      flex: 1,
      minHeight: "calc(100vh - 82px)",
    },

    menu: {
      width: "250px",
      minWidth: "250px",
      backgroundColor: "#151816",
      borderRight: "1px solid #2b302d",
      padding: "30px 16px",
      boxSizing: "border-box",
    },

    opcionMenu: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      gap: "15px",
      padding: "15px 17px",
      marginBottom: "8px",
      backgroundColor: "transparent",
      color: "#c5cbc7",
      border: "none",
      borderRadius: "8px",
      fontSize: "15px",
      textAlign: "left",
      cursor: "pointer",
    },

    opcionActiva: {
      backgroundColor: "#35443b",
      color: "#e5e7e6",
    },

    iconoMenu: {
      fontSize: "19px",
      width: "22px",
      textAlign: "center",
    },

    contenidoPrincipal: {
      flex: 1,
      padding: "40px",
      boxSizing: "border-box",
      minWidth: 0,
    },

    tituloPrincipal: {
      fontSize: "28px",
      fontWeight: "600",
      margin: "0 0 12px 0",
      color: "#f0f2f1",
    },

    textoPrincipal: {
      color: "#929a95",
      fontSize: "15px",
      marginBottom: "32px",
      lineHeight: "1.6",
    },

    tarjetas: {
      display: "grid",
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
      gap: "22px",
    },

    tarjetaAccion: {
      backgroundColor: "#1a1d1b",
      border: "1px solid #2b302d",
      borderRadius: "13px",
      padding: "24px",
      display: "flex",
      alignItems: "center",
      gap: "25px",
      minHeight: "270px",
      boxSizing: "border-box",
    },

    imagenAnimal: {
      width: "42%",
      minHeight: "220px",
      borderRadius: "9px",
      backgroundColor: "#252c28",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "85px",
      flexShrink: 0,
    },

    contenidoTarjeta: {
      flex: 1,
      minWidth: 0,
    },

    iconoTarjeta: {
      width: "55px",
      height: "55px",
      borderRadius: "50%",
      backgroundColor: "#27332c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "27px",
      marginBottom: "22px",
    },

    tituloTarjeta: {
      fontSize: "22px",
      fontWeight: "600",
      color: "#f0f2f1",
      margin: "0 0 14px 0",
    },

    textoTarjeta: {
      fontSize: "15px",
      color: "#929a95",
      lineHeight: "1.6",
      marginBottom: "25px",
    },

    botonTarjeta: {
      backgroundColor: "#789783",
      color: "#111312",
      border: "none",
      borderRadius: "8px",
      padding: "13px 22px",
      fontSize: "14px",
      fontWeight: "600",
      cursor: "pointer",
    },

    piePanel: {
      textAlign: "center",
      color: "#707873",
      fontSize: "12px",
      marginTop: "55px",
    },
  };

  // PANEL DE GESTIÓN

  if (usuario) {
    return (
      <div style={estilos.paginaPanel}>

        {/* CABECERA SUPERIOR */}

        <header style={estilos.cabecera}>

          <div>
            <h1 style={estilos.tituloCabecera}>
              PetRescue Manager
            </h1>

            <p style={{ color: "#929a95", margin: "5px 0 0 0", fontSize: "13px" }}>
              Gestión de tu protectora
            </p>
          </div>

          <div style={estilos.zonaUsuario}>

            <div style={estilos.perfil}>
              
            </div>

            <div style={estilos.datosUsuario}>
              <span style={estilos.nombreUsuario}>
                {usuario.email}
              </span>

              <span style={estilos.rolUsuario}>
                Usuario registrado
              </span>
            </div>

            <button
              onClick={logout}
              style={estilos.botonLogout}
            >
              Cerrar sesión
            </button>

          </div>

        </header>

        {/* CUERPO DE LA APLICACIÓN */}

        <div style={estilos.cuerpo}>

          {/* MENÚ LATERAL */}

          <aside style={estilos.menu}>

            <button
              type="button"
              style={{ ...estilos.opcionMenu, ...estilos.opcionActiva }}
            >
              <span style={estilos.iconoMenu}></span>
              Inicio
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Animales
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Adopciones
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Donaciones
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Solicitudes
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Voluntarios
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Citas
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Mi protectora
            </button>

            <button type="button" style={estilos.opcionMenu}>
              <span style={estilos.iconoMenu}></span>
              Configuración
            </button>
      
          </aside>

          {/* CONTENIDO CENTRAL */}

          <main style={estilos.contenidoPrincipal}>

            <h2 style={estilos.tituloPrincipal}>
              Panel principal
            </h2>

            <p style={estilos.textoPrincipal}>
              Bienvenido a tu espacio de gestión. Aquí puedes administrar
              todas las áreas de tu protectora.
            </p>

            <div style={estilos.tarjetas}>

              {/* TARJETA ADOPTAR */}

              <div style={estilos.tarjetaAccion}>

                <div style={estilos.imagenAnimal}>
                  
                </div>

                <div style={estilos.contenidoTarjeta}>

                  <div style={estilos.iconoTarjeta}>
                    
                  </div>

                  <h3 style={estilos.tituloTarjeta}>
                    Adoptar un animal
                  </h3>

                  <p style={estilos.textoTarjeta}>
                    Descubre animales que buscan un hogar lleno de amor.
                  </p>

                  <button
                    type="button"
                    style={estilos.botonTarjeta}
                  >
                    Ver animales
                  </button>

                </div>

              </div>

              {/* TARJETA DONACIONES */}

              <div style={estilos.tarjetaAccion}>

                <div style={estilos.imagenAnimal}>
                  
                </div>

                <div style={estilos.contenidoTarjeta}>

                  <div style={estilos.iconoTarjeta}>
                    
                  </div>

                  <h3 style={estilos.tituloTarjeta}>
                    Hacer una donación
                  </h3>

                  <p style={estilos.textoTarjeta}>
                    Tu apoyo nos ayuda a seguir cuidando y salvando vidas.
                  </p>

                  <button
                    type="button"
                    style={estilos.botonTarjeta}
                  >
                    Donar ahora
                  </button>

                </div>

              </div>

            </div>

            <p style={estilos.piePanel}>
              PetRescue Manager · 2026
            </p>

          </main>

        </div>

      </div>
    );
  }
  // PÁGINA DE REGISTRO

  // PÁGINA DE REGISTRO
  if (mostrarRegistro) {
    return (
      <div style={estilos.paginaRegistro}>
        <div style={estilos.tarjeta}>
          <div style={estilos.contenido}>

            <h1 style={{ textAlign: "center", ...estilos.subtitulo }}>
              Crear una cuenta
            </h1>

            <p style={estilos.descripcion}>
              Regístrate para acceder a PetRescue Manager.
            </p>

            <form onSubmit={completarRegistro}>

              <label style={estilos.etiqueta}>Nombre</label>
              <input
                type="text"
                placeholder="Introduce tu nombre"
                style={estilos.input}
                value={nombreRegistro}
                onChange={(e) => setNombreRegistro(e.target.value)}
                required
              />

              <label style={estilos.etiqueta}>Apellido</label>
              <input
                type="text"
                placeholder="Introduce tu apellido"
                style={estilos.input}
                value={apellidoRegistro}
                onChange={(e) => setApellidoRegistro(e.target.value)}
                required
              />

              <label style={estilos.etiqueta}>Correo electrónico</label>
              <input
                type="email"
                placeholder="nombre@gmail.com"
                style={estilos.input}
                value={correoRegistro}
                onChange={(e) => setCorreoRegistro(e.target.value)}
                required
              />

              <label style={estilos.etiqueta}>Número de teléfono</label>
              <input
                type="tel"
                placeholder="Introduce tu teléfono"
                style={estilos.input}
                value={telefonoRegistro}
                onChange={(e) => setTelefonoRegistro(e.target.value)}
                pattern='[0-9]{9}'
                maxLength={9}
                minLength={9}
                required
              />

              <label style={estilos.etiqueta}>Contraseña</label>
              <input
                type="password"
                placeholder="Introduce tu contraseña"
                style={estilos.input}
                value={contrasenaRegistro}
                onChange={(e) => setContrasenaRegistro(e.target.value)}
                required
              />

              <label style={estilos.etiqueta}>Repite la contraseña</label>
              <input
                type="password"
                placeholder="Introduce tu contraseña de nuevo"
                style={estilos.input}
                value={repetirContrasena}
                onChange={(e) => setRepetirContrasena(e.target.value)}
                required
              />

              {mensaje && (
                <p style={estilos.error}>{mensaje}</p>
              )}

            <button
                type="submit"
                style={estilos.boton}
                disabled={cargando}
              >
                {cargando ? "Registrando..." : "Registrarte"}
            </button>

            </form>

            <button
              type="button"
              onClick={() => {
                setMostrarRegistro(false);
                setMensaje("");
              }}
              style={estilos.botonRegistro}
            >
              ¿Ya tienes cuenta? Inicia Sesion
            </button>

          </div>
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
          
          <button
              onClick={registrar}  
              style={estilos.botonRegistro}
              disabled={cargando}
            >
              {cargando ? "Conectando..." : "¿No tienes cuenta? Registrate"}
            </button>

        </div>

        <p style={estilos.pie}>
          PetRescue Manager · 2026
        </p>

      </div>

    </div>
  );
}

export default App;

