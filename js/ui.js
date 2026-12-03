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

