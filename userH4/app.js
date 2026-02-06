let productos = [];
const apiUrl = 'https://jsonplaceholder.typicode.com/posts';

const nombreInput = document.getElementById('nombre');
const precioInput = document.getElementById('precio');
const agregarBtn = document.getElementById('agregar');
const sincronizarBtn = document.getElementById('sincronizar');
const limpiarBtn = document.getElementById('limpiar');
const lista = document.getElementById('lista');
const mensaje = document.getElementById('mensaje');
const estado = document.getElementById('estado');

function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.style.display = 'block';
    mensaje.style.background = tipo === 'error' ? '#ffcccc' : '#ccffcc';
    setTimeout(() => {
        mensaje.style.display = 'none';
    }, 3000);
}

function cargarLocal() {
    const datos = localStorage.getItem('productos');
    if (datos) {
        productos = JSON.parse(datos);
        mostrarProductos();
        console.log('Cargados desde Local Storage:', productos.length);
    }
}

function guardarLocal() {
    localStorage.setItem('productos', JSON.stringify(productos));
    console.log('Guardado en Local Storage');
}

function mostrarProductos() {
    lista.innerHTML = '';
    
    productos.forEach((producto, indice) => {
        const li = document.createElement('li');
        li.className = 'item';
        
        li.innerHTML = `
            <div>
                <strong>${producto.nombre}</strong>
                <br>
                $${producto.precio}
            </div>
            <button class="eliminar" data-id="${indice}">Eliminar</button>
        `;
        
        lista.appendChild(li);
    });
    
    document.querySelectorAll('.eliminar').forEach(boton => {
        boton.addEventListener('click', function() {
            const id = parseInt(this.getAttribute('data-id'));
            eliminarProducto(id);
        });
    });
}

function agregarProducto() {
    const nombre = nombreInput.value.trim();
    const precio = parseFloat(precioInput.value);
    
    if (!nombre || isNaN(precio) || precio <= 0) {
        mostrarMensaje('Datos inválidos', 'error');
        return;
    }
    
    const nuevo = {
        id: Date.now(),
        nombre: nombre,
        precio: precio
    };
    
    productos.push(nuevo);
    nombreInput.value = '';
    precioInput.value = '';
    
    guardarLocal();
    mostrarProductos();
    mostrarMensaje('Producto agregado', 'exito');
    console.log('Producto agregado:', nuevo);
}

function eliminarProducto(indice) {
    if (indice >= 0 && indice < productos.length) {
        const eliminado = productos.splice(indice, 1)[0];
        guardarLocal();
        mostrarProductos();
        mostrarMensaje('Producto eliminado', 'exito');
        console.log('Producto eliminado:', eliminado);
    }
}

async function sincronizarApi() {
    try {
        estado.textContent = 'Conectando...';
        
        const respuesta = await fetch(apiUrl);
        if (!respuesta.ok) throw new Error('Error API');
        
        const datosApi = await respuesta.json();
        console.log('API:', datosApi);
        
        estado.textContent = `Conectado: Sí (${datosApi.length})`;
        mostrarMensaje('Sincronizado con API', 'exito');
        
    } catch (error) {
        estado.textContent = 'Conectado: No';
        mostrarMensaje('Error conectando a API', 'error');
        console.error('Error API:', error);
    }
}

function limpiarTodo() {
    if (confirm('¿Borrar todos los productos?')) {
        productos = [];
        localStorage.removeItem('productos');
        mostrarProductos();
        mostrarMensaje('Todos los productos eliminados', 'exito');
        console.log('Local Storage limpiado');
    }
}
agregarBtn.addEventListener('click', agregarProducto);
sincronizarBtn.addEventListener('click', sincronizarApi);
limpiarBtn.addEventListener('click', limpiarTodo);
window.addEventListener('DOMContentLoaded', cargarLocal);
window.addEventListener('DOMContentLoaded', sincronizarApi);