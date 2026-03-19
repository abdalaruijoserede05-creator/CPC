document.addEventListener("DOMContentLoaded", function () {

    const container = document.getElementById("listaDenuncias");

    if (!container) {
        console.error("Div 'listaDenuncias' não encontrada!");
        return;
    }

    let denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];

    if (denuncias.length === 0) {
        container.innerHTML = "<p>Nenhuma denúncia feita ainda.</p>";
        return;
    }

    container.innerHTML = "";

    denuncias.forEach(function (denuncia) {
        const div = document.createElement("div");
        div.innerHTML = `
           
            <p><strong>Tipo:</strong> ${denuncia.tipo}</p>
            <p><strong>Data:</strong> ${denuncia.data}</p>
            <p><strong>Hora:</strong> ${denuncia.hora}</p>
             <p><strong>Contacto:</strong> ${denuncia.contacto}</p>
            <p><strong>Descrição:</strong> ${denuncia.descricao}</p>
             <br><hr><br>
        `;
        container.appendChild(div);
    });



});