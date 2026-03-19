const formPosto = document.getElementById("formPosto");

formPosto.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nomePosto").value;
    const bairro = document.getElementById("bairroPosto").value;
    const descricao = document.getElementById("descricaoPosto").value;

    let pedidosPosto = JSON.parse(localStorage.getItem("pedidosPosto")) || [];

    const novoPedido = {
        id: Date.now(),
        nome: nome,
        bairro: bairro,
        descricao: descricao,
        status: "Pendente",
        statusClass: "pendente",
        data: new Date().toLocaleDateString()
    };

    pedidosPosto.push(novoPedido);

    localStorage.setItem("pedidosPosto", JSON.stringify(pedidosPosto));

    alert("Pedido de posto enviado com sucesso!");

    formPosto.reset();
});