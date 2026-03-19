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
        const contacto = document.getElementById("contacto");

        ;

        if (!tipo) {
            alert("Dados incorretos!");
            return;
        }

        const novaDenuncia = {
            tipo: tipo.value,
            descricao: descricao.value,
            contacto: contacto.value,
            data: new Date().toLocaleDateString(),
            hora: new Date().toLocaleTimeString(),

        };

       

        let denuncias;

        try {
            denuncias = JSON.parse(localStorage.getItem("denuncias")) || [];
        } catch (erro) {
          
            localStorage.removeItem("denuncias");
            denuncias = [];
        }

        denuncias.push(novaDenuncia);

        localStorage.setItem("denuncias", JSON.stringify(denuncias));

       

        alert("Denuncia Enviada com sucesso!");

        form.reset();

        window.location.href = "Minhas_denuncias.html"
    });

});