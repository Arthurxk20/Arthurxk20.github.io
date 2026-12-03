// Carrousel de la page d'accueil : navigation manuelle et défilement contrôlable.
(() => {
    const carrousel = document.querySelector("#accueil-carrousel");
    if (!carrousel) return;

    const images = [...carrousel.querySelectorAll(".accueil-slide")];
    const points = [...carrousel.querySelectorAll(".accueil-point")];
    const compteur = carrousel.querySelector(".accueil-compteur");
    const boutonPause = carrousel.querySelector(".accueil-pause");
    const boutonPrecedent = carrousel.querySelector('[data-direction="precedente"]');
    const boutonSuivant = carrousel.querySelector('[data-direction="suivante"]');
    const mouvementReduit = window.matchMedia("(prefers-reduced-motion: reduce)");

    let indexActif = 0;
    let minuterie = null;
    let pauseManuelle = mouvementReduit.matches;

    // Affiche une image, met à jour son texte alternatif et le point actif.
    function afficherImage(nouvelIndex) {
        indexActif = (nouvelIndex + images.length) % images.length;

        images.forEach((image, index) => {
            const active = index === indexActif;
            image.classList.toggle("is-active", active);
            image.setAttribute("aria-hidden", String(!active));
        });

        points.forEach((point, index) => {
            const active = index === indexActif;
            point.classList.toggle("is-active", active);
            if (active) {
                point.setAttribute("aria-current", "true");
            } else {
                point.removeAttribute("aria-current");
            }
        });

        compteur.textContent = `${String(indexActif + 1).padStart(2, "0")} / ${String(images.length).padStart(2, "0")}`;
    }

    // Arrête le défilement tant que l'utilisateur lit ou utilise les commandes.
    function arreterDefilement() {
        window.clearInterval(minuterie);
        minuterie = null;
    }

    // Le défilement automatique est désactivé si l'utilisateur préfère moins d'animations.
    function lancerDefilement() {
        if (pauseManuelle || mouvementReduit.matches || document.hidden || minuterie || carrousel.matches(":hover") || carrousel.contains(document.activeElement)) return;
        minuterie = window.setInterval(() => afficherImage(indexActif + 1), 6000);
    }

    function allerA(index) {
        afficherImage(index);
        arreterDefilement();
        lancerDefilement();
    }

    boutonPrecedent.addEventListener("click", () => allerA(indexActif - 1));
    boutonSuivant.addEventListener("click", () => allerA(indexActif + 1));

    points.forEach((point) => {
        point.addEventListener("click", () => allerA(Number(point.dataset.index)));
    });

    boutonPause.addEventListener("click", () => {
        pauseManuelle = !pauseManuelle;
        boutonPause.textContent = pauseManuelle ? "Lecture" : "Pause";
        boutonPause.setAttribute(
            "aria-label",
            pauseManuelle ? "Reprendre le défilement" : "Mettre en pause le défilement"
        );

        if (pauseManuelle) arreterDefilement();
        else lancerDefilement();
    });

    // Met en pause au survol ou lorsque le clavier entre dans les commandes.
    carrousel.addEventListener("pointerenter", arreterDefilement);
    carrousel.addEventListener("pointerleave", lancerDefilement);
    carrousel.addEventListener("focusin", arreterDefilement);
    carrousel.addEventListener("focusout", (event) => {
        if (!carrousel.contains(event.relatedTarget)) lancerDefilement();
    });

    // Suspend l'animation quand l'onglet n'est pas visible.
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) arreterDefilement();
        else lancerDefilement();
    });

    // Si la préférence d'animation change pendant la visite, on s'y adapte.
    mouvementReduit.addEventListener?.("change", (event) => {
        if (event.matches) {
            pauseManuelle = true;
            boutonPause.hidden = true;
            arreterDefilement();
        } else {
            pauseManuelle = false;
            boutonPause.hidden = false;
            boutonPause.textContent = "Pause";
            lancerDefilement();
        }
    });

    if (mouvementReduit.matches) {
        boutonPause.hidden = true;
    } else {
        lancerDefilement();
    }
})();
