// ============================================
// Evaluación Final - Módulo 4
// Clase que administra usuarios desde JSONPlaceholder
// usando XMLHttpRequest
// ============================================

const ENDPOINT_USUARIOS = "https://jsonplaceholder.typicode.com/users";

class GestorUsuarios {
  // El constructor pide la data mediante XMLHttpRequest apenas se crea
  // el objeto, y la guarda dentro de la clase (this.usuarios) para
  // que los demás métodos puedan usarla sin volver a pedirla.
  constructor(url) {
    this.url = url;
    this.usuarios = []; // aquí quedará almacenada la data

    this.cargarUsuarios();
  }

  // Petición mediante XMLHttpRequest (tal como pide el enunciado,
  // en vez de fetch()).
  cargarUsuarios() {
    const xhr = new XMLHttpRequest();

    xhr.open("GET", this.url, true);

    // Cuando la petición cambia de estado, revisamos si ya terminó (4)
    // y si fue exitosa (status 200)
    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4 && xhr.status === 200) {
        this.usuarios = JSON.parse(xhr.responseText);
        console.log("Usuarios cargados desde la API:", this.usuarios);
        this.avisarDatosListos();
      } else if (xhr.readyState === 4) {
        console.error("Error al obtener los usuarios. Status:", xhr.status);
      }
    };

    xhr.send();
  }

  // Pequeño aviso visual para saber cuándo ya se puede usar la clase
  avisarDatosListos() {
    const pill = document.querySelector("#statusPill");
    if (pill) {
      pill.textContent = `Datos listos (${this.usuarios.length} usuarios)`;
      pill.classList.add("listo");
    }
  }

  // Método auxiliar interno: busca un usuario por su "name" exacto
  buscarPorNombre(nombre) {
    return this.usuarios.find(
      (usuario) => usuario.name.toLowerCase() === nombre.toLowerCase()
    );
  }

  // -----------------------------------------------------------
  // 1) Listar los nombres de todos los usuarios
  // -----------------------------------------------------------
  listarNombres() {
    const nombres = this.usuarios.map((usuario) => usuario.name);

    console.log("Nombres de todos los usuarios:", nombres);
    return nombres;
  }

  // -----------------------------------------------------------
  // 2) Pedir nombre por prompt y mostrar info básica
  //    (username y correo)
  // -----------------------------------------------------------
  mostrarInfoBasica() {
    const nombre = prompt("Escribe el nombre completo del usuario:");
    const usuario = this.buscarPorNombre(nombre);

    if (!usuario) {
      console.warn(`No se encontró un usuario llamado "${nombre}"`);
      return `No se encontró un usuario llamado "${nombre}"`;
    }

    const resultado =
      `Usuario: ${usuario.name}\n` +
      `Username: ${usuario.username}\n` +
      `Correo: ${usuario.email}`;

    console.log(resultado);
    return resultado;
  }

  // -----------------------------------------------------------
  // 3) Pedir nombre por prompt y listar su dirección completa
  // -----------------------------------------------------------
  listarDireccion() {
    const nombre = prompt("Escribe el nombre completo del usuario:");
    const usuario = this.buscarPorNombre(nombre);

    if (!usuario) {
      console.warn(`No se encontró un usuario llamado "${nombre}"`);
      return `No se encontró un usuario llamado "${nombre}"`;
    }

    const direccion = usuario.address;

    const resultado =
      `Dirección de ${usuario.name}:\n` +
      `Calle: ${direccion.street}\n` +
      `Suite: ${direccion.suite}\n` +
      `Ciudad: ${direccion.city}\n` +
      `Código postal: ${direccion.zipcode}\n` +
      `Latitud: ${direccion.geo.lat}\n` +
      `Longitud: ${direccion.geo.lng}`;

    console.log(resultado);
    return resultado;
  }

  // -----------------------------------------------------------
  // 4) Pedir nombre por prompt y listar info avanzada
  //    (teléfono, sitio web, compañía completa)
  // -----------------------------------------------------------
  mostrarInfoAvanzada() {
    const nombre = prompt("Escribe el nombre completo del usuario:");
    const usuario = this.buscarPorNombre(nombre);

    if (!usuario) {
      console.warn(`No se encontró un usuario llamado "${nombre}"`);
      return `No se encontró un usuario llamado "${nombre}"`;
    }

    const compania = usuario.company;

    const resultado =
      `Información avanzada de ${usuario.name}:\n` +
      `Teléfono: ${usuario.phone}\n` +
      `Sitio web: ${usuario.website}\n` +
      `Compañía - Nombre: ${compania.name}\n` +
      `Compañía - Frase clave: ${compania.catchPhrase}\n` +
      `Compañía - Rubro (bs): ${compania.bs}`;

    console.log(resultado);
    return resultado;
  }

  // -----------------------------------------------------------
  // 5) Listar todas las compañías junto a su catchphrase
  // -----------------------------------------------------------
  listarCompanias() {
    const companias = this.usuarios.map(
      (usuario) => `${usuario.company.name} — "${usuario.company.catchPhrase}"`
    );

    console.log("Compañías y sus frases clave:", companias);
    return companias;
  }

  // -----------------------------------------------------------
  // 6) Listar los nombres de todos los usuarios ordenados
  //    alfabéticamente
  // -----------------------------------------------------------
  listarNombresOrdenados() {
    const nombresOrdenados = this.usuarios
      .map((usuario) => usuario.name)
      .sort((a, b) => a.localeCompare(b));

    console.log("Nombres ordenados alfabéticamente:", nombresOrdenados);
    return nombresOrdenados;
  }
}

// -----------------------------------------------------------
// Instanciamos la clase: esto dispara automáticamente el
// XMLHttpRequest dentro del constructor
// -----------------------------------------------------------
const gestor = new GestorUsuarios(ENDPOINT_USUARIOS);

// -----------------------------------------------------------
// Conexión de cada botón con su método correspondiente.
// Cada botón imprime el resultado también en pantalla (#salida)
// además de la consola.
// -----------------------------------------------------------
const salidaEl = document.querySelector("#salida");

function mostrarEnPantalla(contenido) {
  if (Array.isArray(contenido)) {
    salidaEl.textContent = contenido.join("\n");
  } else {
    salidaEl.textContent = contenido;
  }
}

document.querySelector("#btnListar").addEventListener("click", () => {
  mostrarEnPantalla(gestor.listarNombres());
});

document.querySelector("#btnBasica").addEventListener("click", () => {
  mostrarEnPantalla(gestor.mostrarInfoBasica());
});

document.querySelector("#btnDireccion").addEventListener("click", () => {
  mostrarEnPantalla(gestor.listarDireccion());
});

document.querySelector("#btnAvanzada").addEventListener("click", () => {
  mostrarEnPantalla(gestor.mostrarInfoAvanzada());
});

document.querySelector("#btnCompanias").addEventListener("click", () => {
  mostrarEnPantalla(gestor.listarCompanias());
});

document.querySelector("#btnOrdenados").addEventListener("click", () => {
  mostrarEnPantalla(gestor.listarNombresOrdenados());
});
