const listaPosto = document.getElementById("listaPosto");
const listaPatrulha = document.getElementById("listaPatrulha");

let pedidosPosto = JSON.parse(localStorage.getItem("pedidosPosto")) || [];
let pedidosPatrulha = JSON.parse(localStorage.getItem("pedidosPatrulha")) || [];


function criarCard(pedido, index, tipo) {

    const div = document.createElement("div");
    div.classList.add("card");

    div.innerHTML = `
        <h3>${pedido.nome}</h3>
        <p><strong>Bairro:</strong> ${pedido.bairro}</p>
        <p><strong>Descrição:</strong> ${pedido.descricao}</p>
        <p class="status ${pedido.statusClass}">
            Status: ${pedido.status}
        </p>
        <button class="btn-andamento">Em andamento</button>
        <button class="btn-resolvido">Resolvido</button>
    `;

    const btnAndamento = div.querySelector(".btn-andamento");
    const btnResolvido = div.querySelector(".btn-resolvido");

    btnAndamento.addEventListener("click", () => {
        atualizarStatus(index, tipo, "Em andamento", "andamento");
    });

    btnResolvido.addEventListener("click", () => {
        atualizarStatus(index, tipo, "Resolvido", "resolvido");
    });

    return div;
}


function atualizarStatus(index, tipo, novoStatus, classe) {

    if (tipo === "posto") {
        pedidosPosto[index].status = novoStatus;
        pedidosPosto[index].statusClass = classe;
        localStorage.setItem("pedidosPosto", JSON.stringify(pedidosPosto));
    } else {
        pedidosPatrulha[index].status = novoStatus;
        pedidosPatrulha[index].statusClass = classe;
        localStorage.setItem("pedidosPatrulha", JSON.stringify(pedidosPatrulha));
    }

    location.reload();
}


function mostrarPedidos() {

    listaPosto.innerHTML = "";
    listaPatrulha.innerHTML = "";

    pedidosPosto.forEach((pedido, index) => {
        if (!pedido.status) {
            pedido.status = "Pendente";
            pedido.statusClass = "pendente";
        }
        listaPosto.appendChild(criarCard(pedido, index, "posto"));
    });

    pedidosPatrulha.forEach((pedido, index) => {
        if (!pedido.status) {
            pedido.status = "Pendente";
            pedido.statusClass = "pendente";
        }
        listaPatrulha.appendChild(criarCard(pedido, index, "patrulha"));
    });
}

mostrarPedidos();

document.addEventListener("DOMContentLoaded", function () {

let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];

let container = document.getElementById("listaDenuncias");

denuncias.forEach(function (d, index) {

let card = document.createElement("div");
card.classList.add("card-denuncia");

if (!d.status) {
d.status = "Pendente";
}

card.innerHTML = `
<h3>${d.tipo}</h3>

<p><strong>Descrição:</strong> ${d.descricao}</p>

<p><strong>Contacto:</strong> ${d.contacto}</p>

<p><strong>Data:</strong> ${d.data}</p>

<p><strong>Hora:</strong> ${d.hora}</p>

<p class="status" >Status: ${d.status}</p>

<button class="Andamento">Em andamento</button>

<button class="Resolvido">Resolvido</button>
`;

container.appendChild(card);

let status = card.querySelector(".status");

card.querySelector(".Andamento").addEventListener("click", function () {

d.status = "Em andamento";

status.textContent = "Status: Em andamento";

localStorage.setItem("denuncias", JSON.stringify(denuncias));

});

card.querySelector(".Resolvido").addEventListener("click", function () {

d.status = "Resolvido";

status.textContent = "Status: Resolvido";

localStorage.setItem("denuncias", JSON.stringify(denuncias));

});

});

});

