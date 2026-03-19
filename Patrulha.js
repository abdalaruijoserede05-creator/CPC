const formPatrulha = document.getElementById("formPatrulha");

formPatrulha.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nomePatrulha").value;
    const bairro = document.getElementById("bairroPatrulha").value;
    const descricao = document.getElementById("descricaoPatrulha").value;

    let pedidosPatrulha = JSON.parse(localStorage.getItem("pedidosPatrulha")) || [];

    const novoPedido = {
        id: Date.now(),
        nome: nome,
        bairro: bairro,
        descricao: descricao,
        status: "Pendente",
        statusClass: "pendente",
        data: new Date().toLocaleDateString()
    };

    pedidosPatrulha.push(novoPedido);

    localStorage.setItem("pedidosPatrulha", JSON.stringify(pedidosPatrulha));

    alert("Pedido de patrulha enviado com sucesso!");

    formPatrulha.reset();
});
