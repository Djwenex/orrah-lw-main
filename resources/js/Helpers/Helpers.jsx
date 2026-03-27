export const screenLoaderFadeOutAnimation = () => {
    const chargement = document.getElementById("chargement");
    // flash.loggedIn !== null && window.location.reload();

    chargement.classList.add("to-remove");
    setTimeout(() => {
        chargement.classList.add("removed");
    }, 1000);
};

export const handleGoBack = (e) => {
    e.preventDefault();
    window.history.back();
};

export const handleCloseSubMenu = () => {
    const menuItems = document.querySelectorAll(".navigation > li");
    menuItems.forEach((menuItem, index) => {
        // menuItem.classList.contains("open") &&
        // menuItem.classList.remove("open");
    });
};

export const capitalize = (string) => {
    return string.charAt(0).toUpperCase() + string.slice(1);
};

export const lowercasing = (string) => {
    return string.toLowerCase();
};

/** For scrolling to top of pages on each rendering */
export const scrollToTop = () => {
    window.scrollTo({
        top: 0,
        left: 0,
        behavior: "smooth",
    });
};

export const renderAccountType = (value) => {
    switch (value) {
        case "client":
            return "cust__badge__client";
            break;
        case "prospect":
            return "cust__badge__prospect";
            break;
        case "fournisseur":
            return "cust__badge__fournisseur";
            break;
        case "divers":
            return "cust__badge__divers";
            break;
        default:
            break;
    }
};

export const renderArticleType = (value) => {
    switch (value) {
        case "produit":
            return "cust__badge__produit";
            break;
        case "service":
            return "cust__badge__service";
            break;
        default:
            break;
    }
};

export const showArticleType = (value) => {
    return {
        produit: "produit",
        service: "service",
    }[value];
};

export const showArticlePublished = (value = null) => {
    return {
        1:      "published",
        null:   "waiting__approval",
        0:      "unpublished",
        // unpublished:    "unpublished",
    }[value];
};

export const showArticleStatus = (value) => {
    return {
        publish:        "publish",
        draft:          "draft",
        private:        "private",
        "draft-auto":   "private (a)",
        // unpublished:    "unpublished",
    }[value];
};

export const showScolarisation = (niveau) => {
    return {
        primaire: "primaire",
        secondaire: "secondaire",
        "non-scolarise": "non scolarise",
    }[niveau];
};

export const showCurrencyPosition = (value) => {
    return {
        l: "Gauche",
        r: "Droite",
    }[value];
};

export const showWidthMode = (value) => {
    return {
        defaut: "container-fluid",
        fluide: "container-fluid",
        fixee: "container",
    }[value];
};

export const showCBType = (value) => {
    return {
        banque: "Compte bancaire",
        caisse: "Caisse",
    }[value];
};

export const showProfileTab = (value) => {
    return {
        "profil.index": "profil",
        "profil.preferences": "settings",
    }[value];
};

export const showVictimeTab = (value) => {
    return {
        "victimes.show": "famille",
        "victimes.show.plaintes": "plaintes",
        "victimes.show.membres": "famille",
    }[value];
};

export const parseToDateObject = (date) => {
    // example MySQL DATETIME
    const dateTime = date;

    let dateTimeParts = dateTime.split(/[- :]/); // regular expression split that creates array with: year, month, day, hour, minutes, seconds values
    dateTimeParts[1]--; // monthIndex begins with 0 for January and ends with 11 for December so we need to decrement by one

    return new Date(...dateTimeParts); // our Date object
};

// export const showRefDate = (format_date) => {
//     return {
//         "profil.index"          : "profil",
//         "profil.preferences"    : "settings",
//     }[format_date];
// };

export const showReference = (
    racine,
    separateur = "",
    format_date = "",
    compteur_longueur,
    compteur_valeur,
    ordre
) => {
    return {
        "racine-numero": `${racine}${
            separateur === "none" ? "" : separateur
        }${compteur_valeur.toString().padStart(compteur_longueur, "0")}`,
        "numero-racine": `${compteur_valeur
            .toString()
            .padStart(compteur_longueur, "0")}${
            separateur === "none" ? "" : separateur
        }${racine}`,
        "racine-date-numero": `${racine}${
            separateur === "none" ? "" : separateur
        }${showDateForReference(format_date)}${
            format_date === "none"
                ? ""
                : separateur === "none"
                ? ""
                : separateur
        }${compteur_valeur.toString().padStart(compteur_longueur, "0")}`,
        "racine-numero-date": `${racine}${
            separateur === "none" ? "" : separateur
        }${compteur_valeur.toString().padStart(compteur_longueur, "0")}${
            format_date === "none"
                ? ""
                : separateur === "none"
                ? ""
                : separateur
        }${showDateForReference(format_date)}`,
        "date-racine-numero": `${showDateForReference(format_date)}${
            format_date === "none"
                ? ""
                : separateur === "none"
                ? ""
                : separateur
        }${racine}${separateur === "none" ? "" : separateur}${compteur_valeur
            .toString()
            .padStart(compteur_longueur, "0")}`,
        "date-numero-racine": `${showDateForReference(format_date)}${
            format_date === "none"
                ? ""
                : separateur === "none"
                ? ""
                : separateur
        }${compteur_valeur.toString().padStart(compteur_longueur, "0")}${
            separateur === "none" ? "" : separateur
        }${racine}`,
    }[ordre];
};

export const leftFill = (number) => {
    return number.toString().padStart(2, "0");
};

export const shortenYear = (year) => {
    // return year.split(2);
    return year.toString().slice(2);
    // return year.toString().padEnd(2, "");
    // return last4Digits.toString().padStart(2, "0");
    // return last4Digits;
};

export const showDate = (date) => {
    // return year.split(2);
    return date
        ? `${date.getFullYear()}-${leftFill(date.getMonth() + 1)}-${leftFill(
              date.getDate()
          )}`
        : null;
    // return year.toString().padEnd(2, "");
    // return last4Digits.toString().padStart(2, "0");
    // return last4Digits;
};

export const showDateNaissance = (date) => {
    // return year.split(2);
    return date
        ? `${date.getFullYear()}-${leftFill(date.getMonth() + 1)}-${leftFill(
              date.getDate()
          )}`
        : null;
    // return year.toString().padEnd(2, "");
    // return last4Digits.toString().padStart(2, "0");
    // return last4Digits;
};

export const showDateTime = (date) => {
    // return year.split(2);
    return date
        ? `${date.getFullYear()}-${leftFill(date.getMonth() + 1)}-${leftFill(
              date.getDate()
          )} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        : null;
    // return year.toString().padEnd(2, "");
    // return last4Digits.toString().padStart(2, "0");
    // return last4Digits;
};

export const showUTCDateTime = (date) => {
    // return year.split(2);
    return date
        ? `${date.getFullYear()}-${leftFill(date.getMonth() + 1)}-${leftFill(
              date.getDate()
          )} ${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
        : null;
    // return year.toString().padEnd(2, "");
    // return last4Digits.toString().padStart(2, "0");
    // return last4Digits;
};

export const showDateForReference = (format_date = "") => {
    let dateN = new Date();
    return {
        "year-month-day": `${dateN.getUTCFullYear()}${leftFill(
            dateN.getUTCMonth() + 1
        )}${leftFill(dateN.getUTCDate())}`,
        "year-month-day-short": `${shortenYear(
            dateN.getUTCFullYear()
        )}${leftFill(dateN.getUTCMonth() + 1)}${leftFill(dateN.getUTCDate())}`,
        "day-month-year": `${leftFill(dateN.getUTCDate())}${leftFill(
            dateN.getUTCMonth() + 1
        )}${dateN.getUTCFullYear()}`,
        "month-day-year": `${leftFill(dateN.getUTCMonth() + 1)}${leftFill(
            dateN.getUTCDate()
        )}${dateN.getUTCFullYear()}`,
        "year-month": `${dateN.getUTCFullYear()}${leftFill(
            dateN.getUTCMonth() + 1
        )}`,
        "year-month-short": `${shortenYear(dateN.getUTCFullYear())}${leftFill(
            dateN.getUTCMonth() + 1
        )}`,
        "month-year": `${leftFill(
            dateN.getUTCMonth() + 1
        )}${dateN.getUTCFullYear()}`,
        "month-year-short": `${leftFill(dateN.getUTCMonth() + 1)}${shortenYear(
            dateN.getUTCFullYear()
        )}`,
        year: `${dateN.getUTCFullYear()}`,
        "year-short": `${shortenYear(dateN.getUTCFullYear())}`,
        none: `${""}`,
    }[format_date];
};

export const delayForDev = (promise) => {
    return new Promise((resolve) => {
        // setTimeout(resolve, 1000);
        setTimeout(resolve, 1000);
        resolve;
    }).then(() => promise);
};

export const separateurs = [
    {
        id: 13,
        value: "-",
        label: `${"'-'"} - ${"Tiret haut"}`,
    },
    {
        id: 12,
        value: "_",
        label: `${"'_'"} - ${"Tiret bas"}`,
    },
    // {
    //     id: 11,
    //     value: " ",
    //     label: `${"' '"} - ${"Espace"}`,
    // },
    {
        id: 3,
        value: ".",
        label: `${"'.'"} - ${"Point"}`,
    },
    {
        id: 4,
        value: ":",
        label: `${"':'"} - ${"Deux points"}`,
    },
    {
        id: 10,
        value: ",",
        label: `${"','"} - ${"Virgule"}`,
    },
    {
        id: 9,
        value: ";",
        label: `${"';'"} - ${"Point-virgule"}`,
    },
    {
        id: 0,
        value: "/",
        label: `${"'/'"} - ${"Barre oblique"}`,
    },
    {
        id: 1,
        value: "|",
        label: `${"'|'"} - ${"Bare verticale"}`,
    },
    {
        id: 2,
        value: "#",
        label: `${"'#'"} - ${"Diese"}`,
    },
    {
        id: 5,
        value: "none",
        label: `${"''"} - ${"Aucun"}`,
    },
];

export const formatsDate = [
    {
        id: 1,
        value: "year-month-day",
        label: "year, month, day (YYYYMMDD)",
    },
    {
        id: 2,
        value: "year-month-day-short",
        label: "year, month, day (YYMMDD)",
    },
    {
        id: 3,
        value: "day-month-year",
        label: "day, month, year (DDMMYYYY)",
    },
    {
        id: 4,
        value: "month-day-year",
        label: "month, day, year (MMDDYYYY)",
    },
    {
        id: 5,
        value: "year-month",
        label: "year, month (YYYYMM)",
    },
    {
        id: 6,
        value: "year-month-short",
        label: "year, month (YYMM)",
    },
    {
        id: 7,
        value: "month-year",
        label: "month, year (MMYYYY)",
    },
    {
        id: 8,
        value: "month-year-short",
        label: "month, year (MMYY)",
    },
    {
        id: 9,
        value: "year",
        label: "year (YYYY)",
    },
    {
        id: 10,
        value: "year-short",
        label: "year (YY)",
    },
    {
        id: 11,
        value: "none",
        label: "None",
    },
];

export const longueursCompteur = [
    {
        id: 1,
        value: 1,
        label: 1,
    },
    {
        id: 2,
        value: 2,
        label: 2,
    },
    {
        id: 3,
        value: 3,
        label: 3,
    },
    {
        id: 4,
        value: 4,
        label: 4,
    },
    {
        id: 5,
        value: 5,
        label: 5,
    },
    {
        id: 6,
        value: 6,
        label: 6,
    },
];

export const ordres = [
    {
        id: 1,
        value: "racine-numero",
        label: "[root][number]",
    },

    {
        id: 2,
        value: "racine-date-numero",
        label: "[root][date][number]",
    },
    {
        id: 3,
        value: "racine-numero-date",
        label: "[root][number][date]",
    },
    {
        id: 4,
        value: "numero-racine",
        label: "[number][root]",
    },
    {
        id: 5,
        value: "date-racine-numero",
        label: "[date][root][number]",
    },
    {
        id: 6,
        value: "date-numero-racine",
        label: "[date][number][root]",
    },
];

export const perPages = [
    {
        id: 13,
        value: 1,
        label: 1,
    },
    {
        id: 12,
        value: 2,
        label: 2,
    },
    {
        id: 11,
        value: 3,
        label: 3,
    },
    {
        id: 10,
        value: 4,
        label: 4,
    },
    {
        id: 9,
        value: 5,
        label: 5,
    },
    {
        id: 0,
        value: 10,
        label: 10,
    },
    {
        id: 1,
        value: 15,
        label: 15,
    },
    {
        id: 2,
        value: 30,
        label: 30,
    },
    {
        id: 3,
        value: 50,
        label: 50,
    },
    {
        id: 4,
        value: 100,
        label: 100,
    },

    {
        id: 5,
        value: 250,
        label: 250,
    },
    {
        id: 6,
        value: 400,
        label: 400,
    },
    {
        id: 7,
        value: 500,
        label: 500,
    },
    {
        id: 8,
        value: 1000,
        label: 1000,
    },
];

// export const showLienParente = (sexe) => {
//     return {
//         m: "Compte bancaire",
//         f: "Caisse",
//     }[sexe];
// };

export const showLienParente = (lien, sexe) => {
    return {
        "mere-pere": {
            m: "Pere",
            f: "Mere",
            mme: "Mere",
            "": "Mere/Pere",
        }[sexe],
        "tante-oncle": {
            m: "Oncle",
            f: "Tante",
            mme: "Tante",
            "": "Tante/Oncle",
        }[sexe],
        "cousine-cousin": {
            m: "Cousin",
            f: "Cousine",
            mme: "Cousine",
            "": "Cousine/Cousin",
        }[sexe],
        "soeur-frere": {
            m: "Frere",
            f: "Soeur",
            mme: "Soeur",
            "": "Soeur/Frere",
        }[sexe],
        "grands-parents": {
            m: "Grand-Pere",
            f: "Grand-Mere",
            mme: "Grand-Mere",
            "": "Grand-Mere/Grand-Pere",
        }[sexe],
        aucun: "Aucun",
    }[lien];
};

// "tante-oncle", "cousine-cousin", "soeur-frere", "grands-parents", "aucun";
// 'monoparentale', 'biparentale', 'adoption', 'autres'

export const showSexe = (sexe) => {
    return {
        m: "Masculin",
        f: "Féminin",
        mme: "Féminin",
        "m-f": "Masculin et féminin",
    }[sexe];
};

export const showAuthorAge = (age) => {
    return {
        adulte: "Adulte",
        mineur: "Mineur",
        "mineur-adulte": "Mineur et adulte",
    }[age];
};

// export const niveauxEtudes = [
//     {
//         id: 6,
//         value: "primaire",
//         label: "Primaire",
//     },
//     {
//         id: 1,
//         value: "secondaire",
//         label: "Secondaire",
//     },

//     {
//         id: 3,
//         value: "non-scolarise",
//         label: "Non scolarise",
//     },

// ];
export const typesFamille = [
    {
        id: 6,
        value: "monoparentale",
        label: "monoparentale",
    },
    {
        id: 1,
        value: "biparentale",
        label: "biparentale",
    },

    {
        id: 3,
        value: "adoption",
        label: "adoption",
    },
    {
        id: 5,
        value: "autres",
        label: "Autres",
    },
];

export const typesArticle = [
    {
        id: 6,
        value: "post",
        label: "Article",
    },
    {
        id: 1,
        value: "podcast",
        label: "Podcast",
    },

    {
        id: 3,
        value: "video",
        label: "Video",
    },
    {
        id: 5,
        value: "live",
        label: "Live",
    },
];

export const liensParente = (sexe = "") => [
    {
        id: 6,
        value: "mere-pere",
        label: showLienParente("mere-pere", sexe),
        // label: sexeMerePereParent(sexe),
    },
    {
        id: 1,
        value: "tante-oncle",
        label: showLienParente("tante-oncle", sexe),
    },

    {
        id: 3,
        value: "soeur-frere",
        label: showLienParente("soeur-frere", sexe),
    },
    {
        id: 2,
        value: "cousine-cousin",
        label: showLienParente("cousine-cousin", sexe),
    },

    {
        id: 4,
        value: "grands-parents",
        label: showLienParente("grands-parents", sexe),
    },
    {
        id: 5,
        value: "aucun",
        label: "Aucun",
    },
];

export const dummyAuthor = () => {
    return {
        au_id: "",
        au_civilite: "",
        au_lien_auteur_victime: [],
        au_lien_inconnu: false,
        au_sexe: "",
        au_age: "",
        au_nom: "",
        au_profession_principale: "",
        au_profession_principale_inconnue: false,
        au_mail: "",
        au_mobile: "",
        au_fixe: "",
        au_adresse: "",
    };
};

// Aujourd'hui
// Cette semaine
// Ce mois
// Cette année

// Semaine à date
// Mois à date
// Annee à date

// Semaine précédente
// Mois précédent
// Année précédente

// 7 derniers jours
// 30 derniers jours
// Tout
// Personnalisée

export const dateRangeOptions = [
    {
        id: 1,
        value: "today",
        label: "Aujourd'hui",
    },

    {
        id: 2,
        value: "this-week",
        label: "Cette semaine",
    },
    {
        id: 3,
        value: "this-month",
        label: "Ce mois",
    },
    {
        id: 4,
        value: "this-year",
        label: "Cette année",
    },
    {
        id: 5,
        value: "week-to-date",
        label: "Semaine à date",
    },
    {
        id: 6,
        value: "month-to-date",
        label: "Mois à date",
    },
    {
        id: 6,
        value: "custom",
        label: "Personnalisée",
    },
];
