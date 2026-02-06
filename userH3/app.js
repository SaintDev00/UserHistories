let notas = [];
const inputNota = document.getElementById('inputNota');
const btnAgregar = document.getElementById('btnAgregar');
const listaNotas = document.getElementById('listaNotas');
const alerta = document.getElementById('alerta');
const contador = document.getElementById('contador');

function cargarNotas() {
    const datos = localStorage.getItem('notas');
    if (datos) {
        notas = JSON.parse(datos);
        console.log('Notas cargadas:', notas.length);
        mostrarNotas();
    }
}

function guardarNotas() {
    localStorage.setItem('notas', JSON.stringify(notas));
    console.log('Notas guardadas:', notas);
}

function mostrarNotas() {
    listaNotas.innerHTML = '';
    contador.textContent = notas.length;
    
    notas.forEach((nota, indice) => {
        const item = document.createElement('li');
        item.className = 'nota';
        
        const texto = document.createElement('span');
        texto.className = 'texto';
        texto.textContent = nota;
        
        const btnEliminar = document.createElement('button');
        btnEliminar.className = 'btnEliminar';
        btnEliminar.textContent = 'Eliminar';
        
        btnEliminar.onclick = function() {
            eliminarNota(indice);
        };
        
        item.appendChild(texto);
        item.appendChild(btnEliminar);
        listaNotas.appendChild(item);
    });
}

function agregarNota() {
    const texto = inputNota.value.trim();
    
    if (!texto) {
        alerta.style.display = 'block';
        return;
    }
    
    alerta.style.display = 'none';
    notas.push(texto);
    inputNota.value = '';
    inputNota.focus();
    
    guardarNotas();
    mostrarNotas();
    console.log('Nota agregada:', texto);
}

function eliminarNota(indice) {
    const notaEliminada = notas[indice];
    notas.splice(indice, 1);
    
    guardarNotas();
    mostrarNotas();
    console.log('Nota eliminada:', notaEliminada);
}

btnAgregar.addEventListener('click', agregarNota);

inputNota.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        agregarNota();
    }
});

window.addEventListener('DOMContentLoaded', cargarNotas);