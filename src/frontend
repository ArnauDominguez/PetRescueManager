function App() {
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
  };

  return (
    <div style={estilos.pagina}>
      <div style={estilos.tarjeta}>

        <div style={{ marginBottom: "30px", textAlign: "center" }}>

          <span style={estilos.titulo}>
            PetRescue Manager
          </span>
        </div>

        <div style={estilos.contenido}>

          <h1 style={{textAlign: "center", ...estilos.subtitulo}}>
            Bienvenido
          </h1>

          <p style={{ textAlign: "center", ...estilos.descripcion }}>
            Accede al espacio de gestión de tu protectora.
          </p>

          <form>

            <label style={estilos.etiqueta}>
              Correo electrónico
            </label>

            <input
              type="email"
              placeholder="nombre@protectora.com"
              style={estilos.input}
            />

            <label style={estilos.etiqueta}>
              Contraseña
            </label>

            <input
              type="password"
              placeholder="Introduce tu contraseña"
              style={estilos.input}
            />

            <button
              type="button"
              style={estilos.boton}
            >
              Iniciar sesión
            </button>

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
