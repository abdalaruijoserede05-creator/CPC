document.getElementById("formCadastro").addEventListener("submit", function (event) {
   
    event.preventDefault();

    const senha = document.getElementById("senha").value;
    const confirmarSenha = document.getElementById("cSenha").value;

   
    if (senha !== confirmarSenha) {
        alert("As senhas não são iguais!");
        return; 
    }

   
    const novoUsuario = {
        nome: document.getElementById("nome").value,
        bi: document.getElementById("bi").value,
        nascimento: document.getElementById("nasc").value,
        endereco: document.getElementById("endereco").value,
        telefone: document.getElementById("tel").value,
        email: document.getElementById("email").value,
        senha: senha
    };

   
    let listaUsuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    

    listaUsuarios.push(novoUsuario);
    
  
    localStorage.setItem("usuarios", JSON.stringify(listaUsuarios));

    alert("Cadastro realizado com sucesso!");
    window.location.href = "Pagina_inicial.html";
});


