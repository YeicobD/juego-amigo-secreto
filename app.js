// 1- Crear un array para almacenar los nombres

let amigos = [];

// 2- Implementar una funcion para agregar amigos.

function agregarAmigo() {
    let input = document.getElementById('amigo');  //Obtener campo de entrada
    let nombre = input.value.trim()  // Obtener el valor y eliminar espacios en blanco
    //condicional para evitar agregar nombres vacíos
    if (nombre === "") {
        alert("Por favor, ingresa un nombre");
        return; // Salir si el campo está vacío
    }


    amigos.push(nombre); // Agregar el nombre al array
    console.log(amigos); // Mostrar el array en la consola

    actualizarLista(); // Actualizar la lista en pantalla
    limpiarCampo(); // Limpiar el campo de entrada
}
// 3- Implementar una funcion para limpiar el campo de entrada

function limpiarCampo() {
    document.getElementById('amigo').value = ''; // Limpiar el campo de entrada
     // Limpiar el área de resultado
}

// 4- Actualizar la lista de amigos en pantalla
function actualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = ''; // Limpiar la lista actual

    amigos.forEach(amigo => {
        lista.innerHTML += `<li>${amigo}</li>`; // Agregar cada amigo como un elemento de lista
    });

}

//5- Funcion para sortear los amigos

function sortearAmigo() {
    if (amigos.length === 0) {
        document.getElementById('resultado').innerHTML = "No hay amigos para sortear."; // Mostrar mensaje si no hay amigos
        return;
    }
    // Generar un índice aleatorio y obtener el amigo correspondiente
    let indiceAleatorio = Math.floor(Math.random() * amigos.length);
    let amigoSorteado = amigos[indiceAleatorio];

    document.getElementById('resultado').innerHTML = `🎉 Tu amigo secreto es: <b>${amigoSorteado}</b>`;
}

