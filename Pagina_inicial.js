let nome = localStorage.getItem("nomeUsuario");
let n = document.getElementById("n")

if (nome) {

    n.innerText = "Bem Vindo " + nome;
}


let tabela = document.getElementById("tabelaDenuncias");

if (tabela) {

    let lista = JSON.parse(localStorage.getItem("denuncias")) || [];
    let ultTrs = lista.slice(-3).reverse();

       tabela.innerHTML = ""

    ultTrs.forEach(function (item) {

        tabela.innerHTML += `
            <tr>
                <td>${item.numero}</td>
                <td>${item.data}</td>
                <td>${item.status}</td>
                <td>${item.descricao}</td>
            </tr>
        `;
    });
}