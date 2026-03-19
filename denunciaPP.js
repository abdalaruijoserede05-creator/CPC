document.addEventListener("DOMContentLoaded", function () {

    const sim = document.getElementById("sim");
    const nao = document.getElementById("nao");
    const contacto = document.getElementById("contacto");

    nao.addEventListener("change", function () {
        if (nao.checked) {
            contacto.style.display = "block";
        }
    });

    sim.addEventListener("change", function () {
        if (sim.checked) {
            contacto.style.display = "none";
        }
    });

});
document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector("form");


    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const tipo = document.getElementById("tipo");
        const descricao = document.getElementById("descricao")
        const sim = document.getElementById("sim")
        const nao = document.getElementById("nao")
        const contacto = document.getElementById("contacto");

        ;
    
        if (!tipo || !descricao) {
            alert("Dadosincorretos!");
            return;
        }

        const novaDenuncia = {
            
            tipo: tipo.value,
            descricao: descricao.value,
            contacto: contacto.value,
            data: new Date().toLocaleDateString(),
            hora: new Date().toLocaleTimeString(),

        };

        console.log("Objeto criado:", novaDenuncia);

        let denuncias;

        try {
            denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];
        } catch (erro) {
            console.log("Erro no parse. Limpando storage...");
            localStorage.removeItem("denuncias");
            denuncias = [];
        }

        denuncias.push(novaDenuncia);

        localStorage.setItem("denuncias", JSON.stringify(denuncias));

        console.log("Array final:", denuncias);

        alert("Denuncia Enviada com sucesso!");

        form.reset();

        window.location.href = "Minhas_denuncias.html"
    });

});