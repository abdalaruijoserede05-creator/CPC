const btn = document.getElementById("entrarBtn");

btn.addEventListener("click", () => {
   
    localStorage.setItem("visitou", "true");

  
    window.location.href = "Pagina_de_login.html";
}); window.location.href
