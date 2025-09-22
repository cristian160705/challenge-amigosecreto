// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
let amigos = [];

const agregarAmigo = ()=> {
    const input = document.getElementById("amigo");
    const nombre = input.value.trim();

    if (nombre === "") {
        alert("⚠️ Por favor escribe un nombre válido");
        return;
    }

    // Evitar duplicados
    if (amigos.includes(nombre)) {
        alert("⚠️ Ese nombre ya está en la lista");
        return;
    }

    amigos.push(nombre);       // guardo en el array
    input.value = "";          // limpio el input
    actualizarListaAmigos();  
};
const actualizarListaAmigos= ()=>{
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = "";  // limpio la lista antes de volver a pintarla

    amigos.forEach((amigo, index) => {
        const li = document.createElement("li");
        li.textContent = amigo;
        
        // Botón para eliminar amigos de la lista (extra opcional)
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "❌";
        btnEliminar.onclick = () => {
            amigos.splice(index, 1);
            actualizarListaAmigos();
        };

        li.appendChild(btnEliminar);
        lista.appendChild(li);
    });
};
const sortearAmigo=()=>{
    if (amigos.length < 2) {
        alert("⚠️ Debes ingresar al menos 2 amigos para hacer el sorteo");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const amigoSecreto = amigos[indice];

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = `<li>🎉 El amigo secreto es: <strong>${amigoSecreto}</strong></li>`;
};
