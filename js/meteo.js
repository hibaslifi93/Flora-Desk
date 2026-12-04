async function chercherMeteo(pay) {

    const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(pay)}&count=1&language=fr`);

    if (!response.ok) {
        throw new Error("Erreur de connexion");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("Ville introuvable");
    }

    const ville = data.results[0];

    const latitude = ville.latitude;

    const longitude = ville.longitude;

    const cordonnes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m,precipitation,precipitation_probability`);

    if (!cordonnes.ok) {
        throw new Error("Erreur de chargement de la météo");
    }

    const donnes = await cordonnes.json();

    console.log(donnes);

    return {
        ville: ville.name,
        region: ville.admin1,
        temperature: donnes.current.temperature_2m,
        precipitation: donnes.current.precipitation,
        probabilite: donnes.current.precipitation_probability,
        vent: donnes.current.wind_speed_10m
    };

}


async function afficherMeteo(event) {

    event.preventDefault();

    let pay = document.getElementById("ville").value.trim();

    let chargement = document.getElementById("chargement-meteo");

    let erreur = document.getElementById("erreur-meteo");

    chargement.hidden = false;

    erreur.hidden = true;

    try {

        let meteo = await chercherMeteo(pay);

        console.log(meteo);

        document.getElementById("temperature").textContent =
            meteo.temperature + " °C";

        document.getElementById("vent").textContent =
            meteo.vent + " km/h";
        document.getElementById("precipitations").textContent =
            meteo.probabilite + " %";

        afficherConseil(meteo);

    } catch (error) {

        erreur.textContent = error.message;

        erreur.hidden = false;

        document.getElementById("temperature").textContent = "-- °C";

        document.getElementById("vent").textContent = "-- km/h";

        document.getElementById("precipitations").textContent = "-- %";
        document.getElementById("conseil-meteo").textContent =
            "Météo indisponible";

    }

    chargement.hidden = true;

}


function afficherConseil(meteo) {

    let conseil = document.getElementById("conseil-meteo");

    if (meteo.temperature <= 2) {

        conseil.textContent =
            "Risque de gel : protéger les plantes fragiles.";

    } else if (meteo.temperature >= 35) {

        conseil.textContent =
            "Forte chaleur : surveiller l'hydratation.";

    } else if (meteo.vent >= 40) {

        conseil.textContent =
            "Vent fort : protéger les jeunes plants.";

    } else if (meteo.precipitation > 0 || meteo.probabilite >= 60) {

        conseil.textContent =
            "Risque de pluie : réduire l'arrosage extérieur.";

    } else {

        conseil.textContent =
            "Conditions normales : arrosage habituel.";

    }

}