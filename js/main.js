/* Interactions du site : menu, diaporama, recherche et publications */

document.addEventListener("DOMContentLoaded", () => {
  activerMenuMobile();
  activerMenusDeroulants();
  activerDiaporama();
  activerRecherche();
  activerFiltresPublications();
  activerRetourHaut();
});

/* Ouvre et ferme la navigation sur les petits écrans. */
function activerMenuMobile() {
  const bouton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-navigation");

  bouton.addEventListener("click", () => {
    const ouvert = navigation.classList.toggle("open");
    bouton.setAttribute("aria-expanded", String(ouvert));
  });

  navigation.querySelectorAll("a").forEach((lien) => {
    lien.addEventListener("click", () => {
      navigation.classList.remove("open");
      bouton.setAttribute("aria-expanded", "false");
    });
  });
}

/* Rend les sous-menus accessibles au clic, notamment sur téléphone. */
function activerMenusDeroulants() {
  document.querySelectorAll(".nav-trigger").forEach((bouton) => {
    bouton.addEventListener("click", () => {
      const groupe = bouton.closest(".nav-group");
      const ouvert = groupe.classList.toggle("open");
      bouton.setAttribute("aria-expanded", String(ouvert));
    });
  });
}

/* Fait défiler les trois images de présentation. */
function activerDiaporama() {
  const diapositives = [...document.querySelectorAll(".hero-slide")];
  const indicateurs = [...document.querySelectorAll(".hero-dot")];
  const precedent = document.querySelector(".hero-prev");
  const suivant = document.querySelector(".hero-next");
  const zone = document.querySelector(".hero");
  let position = 0;
  let minuterie;

  function afficherDiapositive(index) {
    position = (index + diapositives.length) % diapositives.length;

    diapositives.forEach((diapositive, i) => {
      diapositive.classList.toggle("is-active", i === position);
    });

    indicateurs.forEach((indicateur, i) => {
      indicateur.classList.toggle("active", i === position);
    });
  }

  function demarrerDefilement() {
    clearInterval(minuterie);
    minuterie = setInterval(() => afficherDiapositive(position + 1), 6500);
  }

  precedent.addEventListener("click", () => {
    afficherDiapositive(position - 1);
    demarrerDefilement();
  });

  suivant.addEventListener("click", () => {
    afficherDiapositive(position + 1);
    demarrerDefilement();
  });

  indicateurs.forEach((indicateur, index) => {
    indicateur.addEventListener("click", () => {
      afficherDiapositive(index);
      demarrerDefilement();
    });
  });

  zone.addEventListener("mouseenter", () => clearInterval(minuterie));
  zone.addEventListener("mouseleave", demarrerDefilement);
  demarrerDefilement();
}

/* Affiche la fenêtre de recherche et permet de rejoindre une rubrique. */
function activerRecherche() {
  const fenetre = document.querySelector(".search-overlay");
  const champ = document.querySelector("#siteSearch");
  const ouvrir = document.querySelector(".search-open");
  const fermer = document.querySelector(".search-close");

  function ouvrirRecherche() {
    fenetre.classList.add("open");
    fenetre.setAttribute("aria-hidden", "false");
    champ.focus();
  }

  function fermerRecherche() {
    fenetre.classList.remove("open");
    fenetre.setAttribute("aria-hidden", "true");
  }

  ouvrir.addEventListener("click", ouvrirRecherche);
  fermer.addEventListener("click", fermerRecherche);

  fenetre.addEventListener("click", (evenement) => {
    if (evenement.target === fenetre) fermerRecherche();
  });

  document.addEventListener("keydown", (evenement) => {
    if (evenement.key === "Escape") fermerRecherche();
    if (evenement.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      evenement.preventDefault();
      ouvrirRecherche();
    }
  });

  champ.addEventListener("keydown", (evenement) => {
    if (evenement.key !== "Enter") return;

    const terme = champ.value.trim().toLocaleLowerCase("fr");
    if (!terme) return;

    const rubriques = [...document.querySelectorAll("main section")];
    const resultat = rubriques.find((rubrique) =>
      rubrique.textContent.toLocaleLowerCase("fr").includes(terme)
    );

    if (resultat) {
      fermerRecherche();
      resultat.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      champ.setCustomValidity("Aucune rubrique correspondante sur cette page.");
      champ.reportValidity();
      champ.setCustomValidity("");
    }
  });
}

/* Filtre les cartes de publications par thème et par mots-clés. */
function activerFiltresPublications() {
  const boutons = [...document.querySelectorAll(".publication-tab")];
  const champ = document.querySelector("#publicationSearch");
  const cartes = [...document.querySelectorAll(".publication-card")];
  let categorieActive = "all";

  function filtrerCartes() {
    const terme = champ.value.trim().toLocaleLowerCase("fr");

    cartes.forEach((carte) => {
      const bonneCategorie = categorieActive === "all" || carte.dataset.category === categorieActive;
      const contientTerme = carte.textContent.toLocaleLowerCase("fr").includes(terme);
      carte.hidden = !(bonneCategorie && contientTerme);
    });
  }

  boutons.forEach((bouton) => {
    bouton.addEventListener("click", () => {
      categorieActive = bouton.dataset.category;

      boutons.forEach((element) => {
        const actif = element === bouton;
        element.classList.toggle("active", actif);
        element.setAttribute("aria-selected", String(actif));
      });

      filtrerCartes();
    });
  });

  champ.addEventListener("input", filtrerCartes);
}

/* Affiche le bouton de retour en haut après un peu de défilement. */
function activerRetourHaut() {
  const bouton = document.querySelector(".back-to-top");

  window.addEventListener("scroll", () => {
    bouton.classList.toggle("visible", window.scrollY > 500);
  });

  bouton.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}
