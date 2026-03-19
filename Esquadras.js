const esquadrasNampula = [
    { name: "1ª Esquadra da PRM", bairro: "matadouro", lat: -15.1160412, lng: 39.2600741 },
    { name: "Segunda Esquadra PRM", bairro: "napipine", lat: -15.1160412, lng: 39.2600741 },
    { name: "Posto Policial CSN", bairro: "napipine", lat: -15.141098, lng: 39.2937291 },
    { name: "Posto Policial Av. das FPLM", bairro: "napipine", lat: -15.141098, lng: 39.2937291 },
    { name: "Polícia controle de velocidade", bairro: "central", lat: -15.05728, lng: 39.60557 },
    { name: "Posto Policial da central", bairro: "central", lat: -15.11504, lng: 39.25957 },
    { name: "Posto Policial Napipine", bairro: "napipine", lat: -15.141098, lng: 39.2937291 },
    { name: "3ª Esquadra da PRM", bairro: "muatala", lat: -15.11557, lng: 39.26653 },
    { name: "5ª Esquadra", bairro: "napipine", lat: -15.1160412, lng: 39.2600741 },
    { name: "Posto Policial Napipine", bairro: "napipine", lat: -15.141098, lng: 39.2937291 },
    { name: "2ª Esquadra", bairro: "muatala", lat: -15.12000, lng: 39.27000 },
    { name: "4ª Esquadra da PRM", bairro: "muatala", lat: -15.11557, lng: 39.26653 },
    { name: "Posto Policial Namicopo", bairro: "namicopo", lat: -15.13000, lng: 39.28000 },
    { name: "Esquadra Central", bairro: "central", lat: -15.1160412, lng: 39.2600741 },
    { name: "Comando Provincial", bairro: "central", lat: -15.11504, lng: 39.25957 },
    { name: "Posto Policial Carrupeia", bairro: "carrupeia", lat: -15.15000, lng: 39.30000 },
    { name: "Posto Policial Muhala", bairro: "muhala", lat: -15.14000, lng: 39.27000 },
    { name: "Posto Policial Marrere", bairro: "marrere", lat: -15.17000, lng: 39.31000 },
    { name: "Posto Policial Natikiri", bairro: "natikiri", lat: -15.18000, lng: 39.29000 }
];


const cardsContainer = document.getElementById("cardsContainer");
const mapIframe = document.getElementById("mapIframe");
const searchInput = document.querySelector(".pesquisa input");
const searchButton = document.querySelector(".pesquisa button");


esquadrasNampula.forEach((del, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
   
    if (index >= 4 ) card.style.display = "none"; 

    card.innerHTML = `
        <h3>${del.name}</h3>
        <p>Bairro: ${del.bairro}</p>
        <button class="map-btn">Ver no mapa</button>
    `;
    cardsContainer.appendChild(card);

   
    const btn = card.querySelector(".map-btn");
    btn.addEventListener("click", () => {
        mapIframe.src = `https://www.google.com/maps?q=${del.lat},${del.lng}&output=embed`;
    });
});


searchButton.addEventListener("click", () => {

    const query = searchInput.value.trim().toLowerCase();
    let found = false;

    const allCards = document.querySelectorAll(".card");
    allCards.forEach((card, index) => {
        const del = esquadrasNampula[index];
        if (!del) return;

        if (del.name.toLowerCase().includes(query) || del.bairro.toLowerCase().includes(query)) {
            card.style.display = "block";
            mapIframe.src = `https://www.google.com/maps?q=${del.lat},${del.lng}&output=embed`;
            found = true;
        } else {
            card.style.display =  "none"; 
        }
    });

    if (!found) alert("Nenhuma esquadra encontrada para esse bairro");
});

