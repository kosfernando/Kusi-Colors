// Cargar inventario y vendidos al entrar
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("tablaInventario")) cargarInventario();
    if (document.getElementById("tablaVendidos")) cargarVendidos();
    
    // Event listener para el formulario de registro
    const form = document.getElementById("formRegistro");
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            registrarProducto();
        });
    }
    
    // Event listener para búsqueda en inventario
    const searchInventario = document.getElementById("searchInventario");
    if (searchInventario) {
        searchInventario.addEventListener("input", buscarInventario);
    }
    
    // Event listener para búsqueda en vendidos
    const searchVendidos = document.getElementById("searchVendidos");
    if (searchVendidos) {
        searchVendidos.addEventListener("input", buscarVendidos);
    }
});

// Función para mostrar notificaciones personalizadas
function mostrarNotificacion(mensaje, tipo = "exito") {
    // Crear el elemento de notificación
    const notif = document.createElement("div");
    notif.className = `notificacion ${tipo}`;
    
    // Determinar el ícono según el tipo
    let icono = "✓";
    if (tipo === "alerta") icono = "⚠️";
    else if (tipo === "info") icono = "🗑️";
    
    notif.innerHTML = `
        <span class="notif-icon">${icono}</span>
        <span class="notif-texto">${mensaje}</span>
    `;
    
    document.body.appendChild(notif);
    
    // Animación de entrada
    setTimeout(() => notif.classList.add("mostrar"), 10);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notif.classList.remove("mostrar");
        setTimeout(() => notif.remove(), 400);
    }, 3000);
}

// Registrar producto
function registrarProducto() {
    let producto = document.getElementById("producto").value.trim();
    let tipo = document.getElementById("tipo").value.trim();
    let precio = document.getElementById("precio").value.trim();

    if (producto === "" || tipo === "" || precio === "") {
        mostrarNotificacion("⚠️ Completa todos los campos", "alerta");
        return;
    }

    let item = {
        producto,
        tipo,
        precio: parseFloat(precio),
        fecha: new Date().toLocaleDateString()
    };

    let inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    inventario.push(item);
    localStorage.setItem("inventario", JSON.stringify(inventario));

    mostrarNotificacion(`✨ ${producto} registrado en Kusi Colors!`, "exito");
    
    // Limpiar formulario
    document.getElementById("producto").value = "";
    document.getElementById("tipo").value = "";
    document.getElementById("precio").value = "";
}

// Cargar inventario
function cargarInventario() {
    let inventario = JSON.parse(localStorage.getItem("inventario")) || [];
    let tbody = document.querySelector("#tablaInventario tbody");
    tbody.innerHTML = "";

    if (inventario.length === 0) {
        tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No hay productos en inventario</td></tr>';
        return;
    }

    inventario.forEach((item, index) => {
        let fila = `
            <tr>
                <td>${item.producto}</td>
                <td>${item.tipo || 'N/A'}</td>
                <td>S/. ${item.precio.toFixed(2)}</td>
                <td>
                    <button class="btn-vendido" onclick="vender(${index})">✓ Vendido</button>
                    <button class="btn-eliminar" onclick="eliminarInventario(${index})">✗ Eliminar</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

// Eliminar del inventario
function eliminarInventario(i) {
    let inventario = JSON.parse(localStorage.getItem("inventario"));
    const productoEliminado = inventario[i].producto;
    inventario.splice(i, 1);
    localStorage.setItem("inventario", JSON.stringify(inventario));
    cargarInventario();
    mostrarNotificacion(`🗑️ ${productoEliminado} eliminado del inventario`, "info");
}

// Mover a vendidos
function vender(i) {
    let inventario = JSON.parse(localStorage.getItem("inventario"));
    let vendidos = JSON.parse(localStorage.getItem("vendidos")) || [];

    let productoVendido = {...inventario[i]};
    productoVendido.fechaVenta = new Date().toLocaleDateString();
    
    vendidos.push(productoVendido);
    inventario.splice(i, 1);

    localStorage.setItem("inventario", JSON.stringify(inventario));
    localStorage.setItem("vendidos", JSON.stringify(vendidos));

    cargarInventario();
    mostrarNotificacion(`💰 ${productoVendido.producto} marcado como vendido!`, "exito");
}

// Cargar vendidos
function cargarVendidos() {
    let vendidos = JSON.parse(localStorage.getItem("vendidos")) || [];
    let tbody = document.querySelector("#tablaVendidos tbody");
    tbody.innerHTML = "";

    if (vendidos.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;">No hay productos vendidos</td></tr>';
        return;
    }

    vendidos.forEach((item, index) => {
        let fila = `
            <tr>
                <td>${item.producto}</td>
                <td>${item.tipo || 'N/A'}</td>
                <td>S/. ${item.precio.toFixed(2)}</td>
                <td>${item.fechaVenta || item.fecha}</td>
                <td>
                    <button class="btn-eliminar" onclick="eliminarVendido(${index})">✗ Eliminar</button>
                </td>
            </tr>
        `;
        tbody.innerHTML += fila;
    });
}

// Buscar inventario
function buscarInventario() {
    let texto = document.getElementById("searchInventario").value.toLowerCase();
    let filas = document.querySelectorAll("#tablaInventario tbody tr");

    filas.forEach(f => {
        f.style.display = f.innerText.toLowerCase().includes(texto) ? "" : "none";
    });
}

// Buscar vendidos
function buscarVendidos() {
    let texto = document.getElementById("searchVendidos").value.toLowerCase();
    let filas = document.querySelectorAll("#tablaVendidos tbody tr");

    filas.forEach(f => {
        f.style.display = f.innerText.toLowerCase().includes(texto) ? "" : "none";
    });
}

// Eliminar vendido
function eliminarVendido(i) {
    let vendidos = JSON.parse(localStorage.getItem("vendidos"));
    const productoEliminado = vendidos[i].producto;
    vendidos.splice(i, 1);
    localStorage.setItem("vendidos", JSON.stringify(vendidos));
    cargarVendidos();
    mostrarNotificacion(`🗑️ ${productoEliminado} eliminado de vendidos`, "info");
}