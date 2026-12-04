function verifierChamp(id, condition, message) {

    let champ = document.getElementById(id);

    let erreur = document.getElementById("erreur-" + id);

    if (condition === true) {

        erreur.textContent = "";

        champ.setAttribute("aria-invalid", "false");

        return true;

    } else {

        erreur.textContent = message;

        champ.setAttribute("aria-invalid", "true");

        return false;

    }

}
function validerFormulaire() {

    let nom = document.getElementById("nom").value.trim();

    let quantite = document.getElementById("quantite").value.trim();

    let prix = document.getElementById("prix").value.trim();

    let categorie = document.getElementById("categorie").value;

    let exposition = document.getElementById("exposition").value;

    let image = document.getElementById("image").value.trim();


    let regexNom = /^[A-Za-zÀ-ÿ '-]{2,}$/;

    let regexQuantite = /^\d+$/;

    let regexPrix = /^\d+([.,]\d{1,2})?$/;

    let regexImage = /^https?:\/\/[^\s/]+\S*$/i;


    let nomValide = verifierChamp(
        "nom",
        regexNom.test(nom),
        "Nom invalide"
    );

    let quantiteValide = verifierChamp(
        "quantite",
        regexQuantite.test(quantite),
        "La quantité doit être un nombre entier"
    );

    let prixValide = verifierChamp(
        "prix",
        regexPrix.test(prix) && Number(prix.replace(",", ".")) > 0,
        "Le prix doit être positif"
    );

    let categorieValide = verifierChamp(
        "categorie",
        categorie !== "",
        "Choisissez une catégorie"
    );

    let expositionValide = verifierChamp(
        "exposition",
        exposition !== "",
        "Choisissez une exposition"
    );

    let imageValide = verifierChamp(
        "image",
        image === "" || regexImage.test(image),
        "URL invalide"
    );


    return nomValide && quantiteValide && prixValide
        && categorieValide && expositionValide && imageValide;

}