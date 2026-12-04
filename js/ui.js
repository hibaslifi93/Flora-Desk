const boutonMenu=document.getElementById("bouton-menu");
const navigation=document.getElementById("navigation");
function basculerMenu(){
    const estouvert=navigation.classList.toggle("ouvert");
    boutonMenu.setAttribute("aria-expanded",estouvert);
    boutonMenu.setAttribute("aria-label",
      estouvert ? "Fermer le menu" : "Ouvrir le menu"
);
}
boutonMenu.addEventListener("click",basculerMenu);
navigation.querySelectorAll("a").forEach(function(lien){
    lien.addEventListener("click",function()
{
    navigation.classList.remove("ouvert");
    boutonMenu.setAttribute("aria-expanded","false");
    boutonMenu.setAttribute("aria-label","ouvrir le menu");
});

});
let afficherTout = false;
function afficherPlantes(liste) {

    let conteneur = document.getElementById("liste-plantes");

    let modele = document.getElementById("modele-plante");

    conteneur.innerHTML = "";
     let listeVide = document.getElementById("liste-vide");

if (liste.length === 0) {

    listeVide.hidden = false;

} else {

    listeVide.hidden = true;

}
let plantesVisibles;

if (afficherTout === true) {
    plantesVisibles = liste;
} else {
    plantesVisibles = liste.slice(0, 4);
}

document.getElementById("bouton-plus").hidden = liste.length <= 4;

plantesVisibles.forEach(function(plante) {

        let carte = modele.content.cloneNode(true);

        carte.querySelector(".nom-plante").textContent = plante.name;

        carte.querySelector(".nom-scientifique").textContent = plante.scientificName;

        carte.querySelector(".categorie").textContent = plante.category;

        carte.querySelector(".exposition").textContent = plante.exposition;

        carte.querySelector(".quantite").textContent = plante.quantity;

        carte.querySelector(".prix").textContent = plante.price + " DH";
               let photo = carte.querySelector(".photo-plante");

            if (plante.image && plante.image.trim() !== "") {
               photo.src = plante.image;
                photo.alt = plante.name;
            } else {
                photo.hidden = true;
           }
           let badge = carte.querySelector(".stock-critique");

                 if (plante.quantity <= 5) {
                       badge.hidden = false;
                } else {
                 badge.hidden = true;
              }
        let boutonSupprimer = carte.querySelector(".supprimer");

            boutonSupprimer.addEventListener("click", function() {

    supprimerPlante(plante.id);

});
       let boutonModifier = carte.querySelector(".modifier");

          boutonModifier.addEventListener("click", function() {

    modifierPlante(plante.id);

});


        conteneur.appendChild(carte);

    });

   
}
function calculerStatistiques() {

    let references = plantes.length;

    let quantite = plantes.reduce(function(acc, plante) {
        return acc + plante.quantity;
    }, 0);

    let valeur = plantes.reduce(function(acc, plante) {
        return acc + plante.quantity * plante.price;
    }, 0);

    document.getElementById("total-references").textContent = references;

    document.getElementById("total-quantite").textContent = quantite;

    document.getElementById("total-valeur").textContent = valeur + " DH";

}

