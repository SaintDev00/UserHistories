const productos = {
    producto1: {id: "P001", nombre: "Laptop", precio: 1000},
    producto2: {id: "P002", nombre: "Mouse", precio: 20},
    producto3: {id: "P003", nombre: "Teclado", precio: 50}
};

console.log("=== PRODUCTOS ===");
for (let clave in productos) {
    let p = productos[clave];
    console.log(`${p.id}: ${p.nombre} - $${p.precio}`);
}

console.log("\n=== SET ===");
let numeros = [1, 2, 2, 3, 4, 4, 5];
console.log("Array: " + numeros);

let miSet = new Set(numeros);
console.log("Set: " + [...miSet]);

miSet.add(6);
console.log("Agregar 6: " + [...miSet]);

console.log("¿Tiene 3? " + miSet.has(3));

miSet.delete(2);
console.log("Borrar 2: " + [...miSet]);

console.log("Recorrer Set:");
for (let num of miSet) {
    console.log("Número: " + num);
}

console.log("\n=== MAP ===");
let miMap = new Map();

miMap.set("Electrónica", "Laptop");
miMap.set("Accesorios", "Mouse");

console.log("Map completo:");
miMap.forEach((valor, clave) => {
    console.log(`${clave}: ${valor}`);
});

console.log("\n=== VALIDACIÓN ===");
for (let clave in productos) {
    let p = productos[clave];
    if (!p.id || !p.nombre || p.precio <= 0) {
        console.log(" Error en producto: " + clave);
    } else {
        console.log(" Producto OK: " + p.nombre);
    }
}

console.log("\n=== RESUMEN ===");
console.log("Productos: " + Object.keys(productos).length);
console.log("Set size: " + miSet.size);
console.log("Map size: " + miMap.size);