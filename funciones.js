// Arreglo donde se guardan los productos
let inventario = JSON.parse(localStorage.getItem("inventario")) || [];

// Mostrar productos al abrir la página
mostrarProductos();

// Agregar producto
function agregarProducto() {
  const codigo = document.getElementById("codigo").value;
  const producto = document.getElementById("producto").value;
  const categoria = document.getElementById("categoria").value;
  const cantidad = document.getElementById("cantidad").value;
  const precio = document.getElementById("precio").value;
  if (
    codigo === "" ||
    producto === "" ||
    categoria === "" ||
    cantidad === "" ||
    precio === ""
  ) {
    alert("Complete todos los campos.");
    return;
  }

  inventario.push({
    codigo,
    producto,
    categoria,
    cantidad: Number(cantidad),
    precio: Number(precio),
  });

  guardarDatos();

  document.getElementById("codigo").value = "";
  document.getElementById("producto").value = "";
  document.getElementById("categoria").value = "";
  document.getElementById("cantidad").value = "";
  document.getElementById("precio").value = "";

  mostrarProductos();
}

// Mostrar productos
function mostrarProductos() {
  const tabla = document.getElementById("tablaInventario");
  tabla.innerHTML = "";
  inventario.forEach((item, indice) => {
    tabla.innerHTML += `
        <tr>
            <td>${item.codigo}</td>
            <td>${item.producto}</td>
            <td>${item.categoria}</td>
            <td>${item.cantidad}</td>
            <td>${item.precio}</td>
            <td>
                <button class="editar" onclick="editarProducto(${indice})">Editar</button>
                <button class="eliminar" onclick="eliminarProducto(${indice})">Eliminar</button>
            </td>
        </tr>
        `;
  });
  actualizarEstadisticas();
}

// Eliminar
function eliminarProducto(indice) {
  if (confirm("¿Desea eliminar este producto?")) {
    inventario.splice(indice, 1);
    guardarDatos();
    mostrarProductos();
  }
}

// Editar
function editarProducto(indice) {
  let nuevoNombre = prompt("Nuevo nombre:", inventario[indice].producto);
  if (nuevoNombre != null && nuevoNombre != "") {
    inventario[indice].producto = nuevoNombre;
    guardarDatos();
    mostrarProductos();
  }
}

// Buscar
function buscarProducto() {
  let filtro = document.getElementById("buscar").value.toLowerCase();
  let filas = document.querySelectorAll("#tablaInventario tr");
  filas.forEach((fila) => {
    let texto = fila.textContent.toLowerCase();
    fila.style.display = texto.includes(filtro) ? "" : "none";
  });
}

// Estadísticas
function actualizarEstadisticas() {
  document.getElementById("totalProductos").textContent = inventario.length;
  let stockBajo = inventario.filter((p) => p.cantidad <= 5).length;
  document.getElementById("stockBajo").textContent = stockBajo;
}

// Guardar
function guardarDatos() {
  localStorage.setItem("inventario", JSON.stringify(inventario));
}
