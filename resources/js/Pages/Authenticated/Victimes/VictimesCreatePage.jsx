import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useRef,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { useLaravelReactI18n } from "laravel-react-i18n";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import Select from "react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";

import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    capitalize,
    lowercasing,
    scrollToTop,
    showReference,
    liensParente,
    typesFamille,
    showDateNaissance,
} from "@/Helpers/Helpers";
import ContactRow from "@/Components/Compte/Contact/ContactRow";
import Container from "@/Components/Main/Container";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";
import MembreFamilleRow from "@/Components/Mineur/MembreFamilleRow";
import { addDays, subDays } from "date-fns";
// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Ajouter une victime";
const subTitle = "Ajouter une victime";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdPlaignants = [
    {
        text: "Dossiers",
        // "link" : "clients.create"
    },
    {
        text: "Victimes",
        link: "dossiers.victimes.index",
    },
];

const VictimesCreatePage = ({ auth, modeLargeur }) => {
    const { t } = useLaravelReactI18n();
    const flash = usePage().props.flash;
    const dataPays = usePage().props.pays;
    const dataVulnerabilites = usePage().props.vulnerabilites;
    const dataGroupes = usePage().props.groupes;

    const dataCollaborateurs = usePage().props.collaborateurs;
    const dataRoles = usePage().props.roles;

    const numerotationsVictimes = usePage().props.numerotationsVictimes;

    const nomRef = useRef();
    const [isProfessionalAccount, setProfessionalAccount] = useState(false);
    const [isDeliveryAddressSameAsBilling, setIsDeliveryAddressSameAsBilling] =
        useState(true);

    const [isOldActualAdressSame, setIsOldActualAdressSame] = useState(true);

    const [visibiliteCompte, setVisibiliteCompte] = useState("all");

    const [startDate, setStartDate] = useState(null);
    // const [startDate, setStartDate] = useState(new Date());

    // const [numerotations, ] = useState(
    //     numerotationsComptes.map(({ id, groupe_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: groupe_nom,
    //     }))
    // );

    const [pays, setPays] = useState(
        dataPays.map(({ id, name, code, p_statut, p_default }, index) => ({
            index,
            id,
            default: p_default,
            statut: p_statut,
            value: id,
            label: `${name} (${code})`,
        }))
    );

    const [dVulnerabilites, setDVulnerabilites] = useState(
        dataVulnerabilites.map(({ id, vulnerabilite, v_statut }, index) => ({
            index,
            id,
            // default: p_default,
            statut: v_statut,
            value: id,
            label: `${vulnerabilite}`,
        }))
    );

    const [nationalites, setNationalites] = useState(
        dataPays
            .filter((p) => p.p_statut === 1)
            .map(({ id, name, nationalite, p_statut, p_default }, index) => ({
                index,
                id,
                default: p_default,
                statut: p_statut,
                value: id,
                label: capitalize(t(nationalite)),
            }))
    );

    const [groupes, setGroupes] = useState(
        dataGroupes.map(({ id, groupe_nom }, index) => ({
            index,
            id,
            value: id,
            label: groupe_nom,
        }))
    );

    const [collaborateurs, setCollaborateurs] = useState(
        dataCollaborateurs.map(
            ({ id, name, user_nom, user_prenom }, index) => ({
                index,
                id: id,
                value: id,
                label: `${user_nom} ${user_prenom}`,
            })
        )
    );

    const [roles, setRoles] = useState(
        dataRoles.map(({ id, role_designation }, index) => ({
            index,
            id,
            value: id,
            label: role_designation,
        }))
    );

    const [contacts, setContacts] = useState([]);

    const [vulnerabilites, setVulnerabilites] = useState([]);

    const [membres, setMembres] = useState([]);
    // const [membres, setMembres] = useState([
    //     {
    //         fm_civilite: "m",
    //         fm_lien_parente: "mere-pere",
    //         fm_nom: "",
    //         fm_prenom: "",
    //         fm_fonction: "",
    //         fm_mail: "",
    //         fm_mobile: "",
    //         fm_fixe: "",
    //         fm_adresse: "",
    //         fm_responsable: false,
    //         fm_decede: false,
    //     },
    //     {
    //         fm_civilite: "mme",
    //         fm_lien_parente: "mere-pere",
    //         fm_nom: "",
    //         fm_prenom: "",
    //         fm_fonction: "",
    //         fm_mail: "",
    //         fm_mobile: "",
    //         fm_fixe: "",
    //         fm_adresse: "",
    //         fm_responsable: false,
    //         fm_decede: false,
    //     },
    // ]);

    const [familyType, setFamilyType] = useState("");

    const [numerotation, setNumerotation] = useState(
        numerotationsVictimes.filter((n) => n.n_entite === "victime")[0]
    );

    const genres = [
        {
            id: "m",
            value: "m",
            label: "Masculin",
        },
        {
            id: "f",
            value: "f",
            label: "Féminin",
        },
    ];

    const niveauxEtudes = [
        {
            id: 6,
            value: "primaire",
            label: t("Primaire"),
        },
        {
            id: 1,
            value: "secondaire",
            label: t("Secondaire"),
        },

        {
            id: 3,
            value: "non-scolarise",
            label: t("non scolarise"),
        },
    ];

    const [isOpen, setIsOpen] = useState(false);

    // let [entityId, setEntityId] = useState("");
    // let [entityName, setEntityName] = useState("");

    // let [racine, setRacine] = useState("");
    // let [formatDate, setFormatDate] = useState("");
    // let [separator, setSeparator] = useState("");
    // let [compteurValeur, setCompteurValeur] = useState("");
    // let [compteurLength, setCompteurLength] = useState("");
    // let [ordre, setOrdre] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();

        nomRef.current.focus();
        // return () => console.log(breadcumdClients);
        // console.log("Contacts: ", data.contacts);

        // setGroupes(
        // 	dataGroupes.map(({id, groupe_nom}, index) => ({
        // 		index,
        // 		id,
        // 		value: id,
        // 		label: groupe_nom,
        // 	}))
        // );

        registerLocale("fr", fr);
    }, []);

    useEffect(() => {
        setData("vic_date_naiss", showDateNaissance(startDate));
    }, [startDate]);

    const initialData = {
        // vic_type: typesCompte[0].value,
        // vic_professionnel: isProfessionalAccount,

        vic_nom: "",
        vic_prenom: "",
        vic_reference: showReference(
            numerotation.racine,
            numerotation.separateur,
            numerotation.format_date,
            numerotation.compteur_longueur,
            numerotation.compteur_valeur,
            numerotation.ordre
        ),

        vic_genre: "",

        // vic_date_naiss: "",
        vic_date_naiss: showDateNaissance(startDate),

        vic_ln_ville: "",
        vic_nationalite: nationalites.filter((p) => p.default === 1)[0].value,

        // vic_groupe_sanguin: "",

        // vic_groupe: "",

        vic_portable: "",
        vic_fixe: "",
        vic_fax: "",

        // vic_mail: "",
        // vic_siteweb: "",
        // vic_secteur_activite_id: "",
        // vic_taille: "",

        // contacts: contacts,

        // vic_adresse_facturation_livraison_same: isDeliveryAddressSameAsBilling,
        vic_adresse_actuelle_ancienne_same: isOldActualAdressSame,

        vic_adresse: "",
        vic_code_postal: "",
        vic_pays: pays.filter((p) => p.default === 1)[0].value,
        vic_ville: "",

        vic_anc_adresse: "",
        vic_anc_code_postal: "",
        vic_anc_pays: "",
        vic_anc_ville: "",

        vic_famille: familyType,
        vic_famille_autres: "",

        vic_niv_etude: "",
        vic_etablissement_sco: "",
        vic_etablissement_adresse: "",

        membres: membres,
        vic_vulnerabilites: vulnerabilites,

        vic_visibilite: visibiliteCompte,
    };

    const { data, setData, post, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    // let numerotation = numerotationsComptes.filter(n => n.n_entite === data.vic_type);

    // useEffect(() => {
    //     setData("vic_professionnel", isProfessionalAccount);
    // }, [isProfessionalAccount]);

    useEffect(() => {
        setData("vic_famille", familyType);
    }, [familyType]);

    // useEffect(() => {
    //     setData(
    //         "vic_adresse_facturation_livraison_same",
    //         isDeliveryAddressSameAsBilling
    //     );
    // }, [isDeliveryAddressSameAsBilling]);

    // useEffect(() => {
    //     setData("contacts", contacts);
    //     console.log("Contacts after rfsh: ", data.contacts);
    // }, [contacts]);

    useEffect(() => {
        setData("membres", membres);
        // console.log("Membres after modif: ", data.membres);

        // Removing class animations
        let sctMembres = document.querySelectorAll(".sct__item__ctn");
        sctMembres.forEach((sct) => {
            sct.classList.remove("row__deleting");
        });
    }, [membres]);

    useEffect(() => {
        setData("vic_vulnerabilites", vulnerabilites);
        // console.log("Membres after modif: ", data.membres);
    }, [vulnerabilites]);

    useEffect(() => {
        setData("vic_visibilite", visibiliteCompte);
        // console.log("Membres after modif: ", data.membres);
    }, [visibiliteCompte]);

    // useEffect(() => {
    //     setNumerotation(numerotationsComptes.filter(n => n.n_entite === data.vic_type)[0]);
    // }, [numerotationsComptes]);

    // numerotationsComptes.filter(n => n.n_entite === typesCompte[0].value)[0]

    useEffect(() => {
        setNumerotation(
            numerotationsVictimes.filter((n) => n.n_entite === "victime")[0]
        );
    }, [numerotationsVictimes]);

    useEffect(() => {
        setData(
            "vic_reference",
            showReference(
                numerotation.racine,
                numerotation.separateur,
                numerotation.format_date,
                numerotation.compteur_longueur,
                numerotation.compteur_valeur,
                numerotation.ordre
            )
        );
        // console.log("Contacts after rfsh: ", data.contacts);
    }, [numerotation]);

    useEffect(() => {
        setData("vic_adresse_actuelle_ancienne_same", isOldActualAdressSame);
    }, [isOldActualAdressSame]);

    // console.log("Contacts out useEffect: ", data.contacts);

    const handleAddVictime = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        console.log(data);
        post(route("dossiers.victimes.store"), {
            preserveScroll: true,
            // wasSuccessful: () => console.log("Seems good so far"),
            // recentlySuccessful: () => console.log("Seems good so far"),
        });

        // console.log(hasErrors, errors);
        // if (hasErrors) {
        //     console.log(errors["contacts.0.contact_prenom"]);
        //     flash.error = "There are errors, check inputs";
        // }
    };

    const handleAnnulerAjoutCompte = (e) => {
        e.preventDefault();
        // alert(window.location.history());
    };

    const handleChangeProfessionalAccount = (e) => {
        setProfessionalAccount(
            (isProfessionalAccount) => !isProfessionalAccount
        );
    };

    const handleDeliveryAdressSameAsBilling = (e) => {
        setIsDeliveryAddressSameAsBilling(
            (isDeliveryAddressSameAsBilling) => !isDeliveryAddressSameAsBilling
        );
        // setIsOldActualAdressSame(
        //     (isOldActualAdressSame) => !isOldActualAdressSame
        // );
    };

    const handleToggleOldActualAdressSame = (e) => {
        setIsOldActualAdressSame(
            (isOldActualAdressSame) => !isOldActualAdressSame
        );
    };

    const handleChangeFamilyType = (familyType) => {
        setFamilyType(familyType);
    };

    const handleAddMember = (e) => {
        e.preventDefault();

        let newMemberAdded = {
            fm_genre: "",
            fm_lien_parente: "",
            fm_nom: "",
            fm_prenom: "",
            fm_fonction: "",
            fm_mail: "",
            fm_mobile: "",
            fm_fixe: "",
            fm_adresse: "",
            fm_responsable: false,
            fm_decede: false,
        };

        const newMembersArray = [...membres];
        newMembersArray.push(newMemberAdded);
        setMembres(newMembersArray);
        // setData('contacts', contacts);
    };

    // const handleChangeCompteInputs = (e) => {
    //     e.preventDefault();

    //     const name = e.target.name;
    //     setData(name, e.currentTarget.value);
    // };

    const handleChangeContactInputs = (e, index) => {
        console.log(e);

        const name = e.target.name;

        const newContactsArray = [...contacts];
        // newContactsArray[index][name] = name === 'contact_civilite' ? e.value : e.currentTarget.value;
        newContactsArray[index][name] = e.currentTarget.value;
        setContacts(newContactsArray);
        console.log("Event ok in fctn");
    };

    const handleChangeMemberInputs = (e, index) => {
        console.log(e);

        const name = e.target.name;

        const newMembersArray = [...membres];
        // newContactsArray[index][name] = name === 'contact_civilite' ? e.value : e.currentTarget.value;
        newMembersArray[index][name] = e.currentTarget.value;
        setContacts(newMembersArray);
        console.log("Event ok in fctn");
    };

    const handleChangeContactCivilite = (e, index) => {
        console.log(e, index);

        // const name = e.target.name;

        const newContactsArray = [...contacts];
        newContactsArray[index].contact_civilite = e.value;
        setContacts(newContactsArray);
        // console.log("Event ok in fctn");
    };

    const handleChangeVulnerabilites = (e) => {
        // console.log(e.map(vul => vul.value));

        // const name = e.target.name;

        const vulnerabilitesArray = [...e.map((vul) => vul.value)];
        // newContactsArray[index].contact_civilite = e.value;
        setVulnerabilites(vulnerabilitesArray);
        console.log("VulnerabilitesArray :", vulnerabilitesArray);
    };

    const handleChangeMemberCivilite = (e, index) => {
        console.log(e, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];
        newMembersArray[index].fm_genre = e.value;
        setMembres(newMembersArray);
        // router.reload([liensParente]);
        // console.log("Event ok in fctn");
    };

    const handleChangeMemberLienParente = (e, index) => {
        console.log(e, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];
        newMembersArray[index].fm_lien_parente = e.value;
        setMembres(newMembersArray);
        // router.reload([liensParente]);
        // console.log("Event ok in fctn");
    };

    const handleChangeParental = (e, index) => {
        console.log(e, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];
        newMembersArray[index].fm_lien_parente = e.value;
        setMembres(newMembersArray);
        // console.log("Event ok in fctn");
    };

    const handleChangeRespStatus = (e, index) => {
        // e.preventDefault();
        // console.log(respStatus, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];

        // Set all responsable field to false before we continue
        // newMembersArray.map((m, index)=> m.index)

        for (let index = 0; index < newMembersArray.length; index++) {
            newMembersArray[index].fm_responsable = false;
        }

        newMembersArray[index].fm_responsable = Boolean(e.target.checked);
        setMembres(newMembersArray);
        // router.reload([liensParente]);
        // console.log("Event ok in fctn");
    };

    const handleChangeDeathStatus = (e, index) => {
        // e.preventDefault();
        // e.target.checked
        // console.log("From onChange", deathStatus, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];
        newMembersArray[index].fm_decede = Boolean(e.target.checked);
        setMembres(newMembersArray);
        // router.reload([liensParente]);
        // console.log("Event ok in fctn");
    };

    const handleRemoveMemberRow = (e, index) => {
        e.preventDefault();
        // let idSct = "";

        // For animation on deleting
        // idSct = `sct__member__${index}`;
        document
            .getElementById(`sct__item__${index}`)
            .classList.add("row__deleting");

        const newMembersArray = [...membres];
        newMembersArray.splice(index, 1);

        setTimeout(() => {
            setMembres(newMembersArray);
        }, 300);
    };

    const handleChangeVisibiliteCompte = (visibilite) => {
        setVisibiliteCompte(visibilite);
    };

    const handleClickNumerotationSetting = (e) => {
        e.preventDefault();
        setIsOpen(true);
    };

    const closeModal = (e) => {
        e.preventDefault();
        // setNumerotation(numerotationsComptes.filter(n => n.n_entite === e.value)[0]);
        // router.reload({only: [numerotationsComptes]});
        setIsOpen(false);
    };

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <NumerotationDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    entityId={numerotation.id}
                    entityName={numerotation.n_entite}
                    racine={numerotation.racine}
                    formatDate={numerotation.format_date}
                    separator={numerotation.separateur}
                    compteurValeur={numerotation.compteur_valeur}
                    compteurLength={numerotation.compteur_longueur}
                    ordre={numerotation.ordre}
                    onCloseModal={closeModal}
                />
            )}
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddVictime}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div className="cust-card-header">
                                        {/* <h5>Ajouter un client</h5> */}
                                        <p
                                            style={{
                                                marginBottom: "0",
                                                fontWeight: "450",
                                            }}
                                        >
                                            Les champs marqués d'un
                                            ast&eacute;risque (
                                            <span className="__ast">*</span>)
                                            sont obligatoires.
                                        </p>
                                        {/* <hr /> */}
                                    </div>

                                    <div className="cust-card-body cust-shadow d-flex flex-column">
                                        <div className="ctn__test d-flex">
                                            <div className="col-md-8 p-0">
                                                {/* <div className="colg-lg-6"> */}

                                                {/* <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_type">
                                                                Type de compte{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="vic_type"
                                                                name="vic_type"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                options={
                                                                    typesCompte
                                                                }
                                                                defaultValue={
                                                                    typesCompte[0]
                                                                }
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                    le type de compte"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Type
                                                                            de
                                                                            compte
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={
                                                                    handleChangeCompteType
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div> */}

                                                {/* <div className="form-row d-flex">
                                                    <div className="form-group d-flex align-items-center">
                                                        <label className="switch">
                                                            <input
                                                                id="vic_professionnel"
                                                                name="vic_professionnel"
                                                                type="checkbox"
                                                                checked={
                                                                    data.vic_professionnel
                                                                }
                                                                onChange={
                                                                    handleChangeProfessionalAccount
                                                                }
                                                            />
                                                            <span className="slider round icon-check3"></span>
                                                        </label>
                                                        <label
                                                            className="lbl-brand mb-0 ms-10px"
                                                            htmlFor="vic_professionnel"
                                                        >
                                                            Compte professionnel
                                                        </label>
                                                    </div>
                                                </div>
                                                <hr /> */}

                                                <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Informations sur la victime{" "}
                                                    {/* <span className="__ast">*</span> */}
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            isProfessionalAccount
                                                                ? "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                                : "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="vic_nom">
                                                                Nom{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="vic_nom"
                                                                name="vic_nom"
                                                                ref={nomRef}
                                                                className={
                                                                    errors.vic_nom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Nom de la victime"
                                                                }
                                                                value={
                                                                    data.vic_nom
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_nom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_nom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_nom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_prenom">
                                                                Pr&eacute;nom{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="vic_prenom"
                                                                name="vic_prenom"
                                                                className={
                                                                    errors.vic_prenom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Prénom de la victime"
                                                                }
                                                                value={
                                                                    data.vic_prenom
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_prenom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_prenom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_prenom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {auth.permissions.includes(
                                                    "parametres.dossiers.victimes.numerotation.index"
                                                ) && (
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                            <div className="form-group">
                                                                <label htmlFor="vic_reference">
                                                                    Référence{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    id="vic_reference"
                                                                    name="vic_reference"
                                                                    // ref={nomRef}
                                                                    value={
                                                                        data.vic_reference
                                                                    }
                                                                    placeholder={`ex: ${initialData.vic_reference}`}
                                                                    className={
                                                                        errors.vic_reference
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "vic_reference",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                    // disabled
                                                                />
                                                                {errors.vic_reference && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.vic_reference
                                                                        }
                                                                    </span>
                                                                )}
                                                                <button
                                                                    type="button"
                                                                    onClick={
                                                                        handleClickNumerotationSetting
                                                                    }
                                                                    className="victime_reference__btn"
                                                                >
                                                                    {`Paramétrer la
                                                                numérotation des victimes`}
                                                                    {/* {`Paramétrer la
                                                                numérotation de
                                                                ${data.vic_type}`} */}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="form-row d-flex align-items-baseline">
                                                    <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_genre">
                                                                Sexe{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="vic_genre"
                                                                name="vic_genre"
                                                                className={`custom-select-container ${
                                                                    errors.vic_genre &&
                                                                    `input-error`
                                                                }`}
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={genres}
                                                                // defaultValue={
                                                                //     typesCompte[0]
                                                                // }
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Genre
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_genre",
                                                                        e.value
                                                                    )
                                                                }
                                                                // isMulti={allowedMultiCategorie}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {errors.vic_genre && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_genre
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 p-0 d-flex flex-column">
                                                        <label
                                                            className=""
                                                            htmlFor=""
                                                        >
                                                            Date de naissance{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>

                                                        <div className="input-group d-flex c-w-100">
                                                            <DatePicker
                                                                name="date"
                                                                id="date"
                                                                // excludeDates={[
                                                                //     { date: addDays(new Date(), 1) }
                                                                // ]}
                                                                // showTimeSelect
                                                                fixedHeight
                                                                placeholderText="Date de naissance, ex: 1/1/1970"
                                                                // showTimeSelect
                                                                dateFormat="dd/MM/yyyy"
                                                                // dateFormat="MMMM d, yyyy h:mm aa"
                                                                style={{
                                                                    width: "100%",
                                                                }}
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.vic_date_naiss &&
                                                                    "input-error"
                                                                }`}
                                                                selected={
                                                                    startDate
                                                                }
                                                                onChange={(
                                                                    date
                                                                ) => [
                                                                    setStartDate(
                                                                        date
                                                                    ),
                                                                ]}
                                                                locale="fr"
                                                                maxDate={
                                                                    new Date()
                                                                }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    className={`input-brand-sm br-xs ${
                                                                        errors.vic_date_naiss &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-calendar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* <div id="error-birthday-ctn"></div> */}
                                                        {errors.vic_date_naiss && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.vic_date_naiss
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                {/* <div className="form-row d-flex align-items-baseline">
                                                    {!isProfessionalAccount && (
                                                        <div
                                                            className={
                                                                "col-md-6 col-sm-6 col-xs-12 p-0 me-10px"
                                                            }
                                                        >
                                                            <div className="form-group">
                                                                <label htmlFor="vic_groupe_sanguin">
                                                                    Groupe
                                                                    sanguin
                                                                </label>
                                                                <Select
                                                                    id="vic_groupe_sanguin"
                                                                    name="vic_groupe_sanguin"
                                                                    className="custom-select-container"
                                                                    classNamePrefix="custom-select"
                                                                    classNames={{
                                                                        control:
                                                                            (
                                                                                state
                                                                            ) =>
                                                                                state.isFocused
                                                                                    ? "is__focused"
                                                                                    : "",
                                                                    }}
                                                                    options={
                                                                        groupesSanguinCompte
                                                                    }
                                                                    isSearchable
                                                                    placeholder="S&eacute;lectionner
                                                                    le groupe sanguin"
                                                                    loadingMessage={() =>
                                                                        "Recherche..."
                                                                    }
                                                                    noOptionsMessage={() => (
                                                                        <>
                                                                            <span>
                                                                                Groupe
                                                                                sanguin
                                                                                non
                                                                                trouvé.
                                                                            </span>{" "}
                                                                        </>
                                                                    )}
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "vic_groupe_sanguin",
                                                                            e.value
                                                                        )
                                                                    }
                                                                />
                                                            </div>
                                                        </div>
                                                    )}

                                                    <div
                                                        className={
                                                            isProfessionalAccount
                                                                ? "col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced"
                                                                : "col-md-6 col-sm-6 col-xs-12 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                Groupes de
                                                                compte
                                                            </label>
                                                            <Select
                                                                id="vic_groupe"
                                                                name="vic_groupe"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                options={
                                                                    groupes
                                                                }
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                    le groupe de compte"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Groupe
                                                                            de
                                                                            compte
                                                                            non
                                                                            trouvé.{" "}
                                                                            <Link
                                                                                preserveScroll
                                                                                href={route(
                                                                                    "parametres.comptes.groupes.create"
                                                                                )}
                                                                            >
                                                                                Ajouter
                                                                            </Link>
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_groupe",
                                                                        e.value
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div> */}

                                                <hr />
                                                {/* <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Lieu de naissance{" "}
                                                </h5> */}
                                                <div className="form-row d-flex align-items-baseline">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 col-xs-12 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="vic_ln_ville">
                                                                Lieu de
                                                                naissance
                                                            </label>
                                                            <input
                                                                id="vic_ln_ville"
                                                                name="vic_ln_ville"
                                                                type="text"
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.vic_ln_ville &&
                                                                    "input-error"
                                                                }`}
                                                                value={
                                                                    data.vic_ln_ville
                                                                }
                                                                placeholder="Lieu de naissance"
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_ln_ville",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_ln_ville && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_ln_ville
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 col-xs-12 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                Nationalité
                                                            </label>
                                                            <Select
                                                                id="vic_nationalite"
                                                                name="vic_nationalite"
                                                                className={`custom-select-container ${
                                                                    errors.vic_nationalite &&
                                                                    `input-error`
                                                                }`}
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                options={
                                                                    nationalites
                                                                }
                                                                defaultValue={nationalites.filter(
                                                                    (p) =>
                                                                        p.default ===
                                                                        1
                                                                )}
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                    le groupe de compte"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Nationalité
                                                                            non
                                                                            trouvée.{" "}
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_nationalite",
                                                                        e.value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_nationalite && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_nationalite
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* {!isProfessionalAccount && (
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                            <div className="form-group">
                                                                <label htmlFor="">
                                                                    Profession
                                                                </label>
                                                                <input
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="text"
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                )} */}

                                                <div className="col-md-12 p-0">
                                                    <hr />
                                                </div>

                                                {/* <div className="col-md-8 p-0"> */}
                                                <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Adresse actuelle{" "}
                                                    {/* <span className="__ast">*</span> */}
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_adresse">
                                                                Adresse{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <textarea
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.vic_adresse &&
                                                                    "input-error"
                                                                }`}
                                                                name="vic_adresse"
                                                                id="vic_adresse"
                                                                value={
                                                                    data.vic_adresse
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_adresse",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="4"
                                                                placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.vic_adresse && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_adresse
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_code_postal">
                                                                Code postal
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.vic_code_postal
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="vic_code_postal"
                                                                id="vic_code_postal"
                                                                placeholder={
                                                                    "Code postal du "
                                                                }
                                                                value={
                                                                    data.vic_code_postal
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_code_postal",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_code_postal && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_code_postal
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_pays">
                                                                Pays{" "}
                                                                {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                            </label>
                                                            <Select
                                                                id="vic_pays"
                                                                name="vic_pays"
                                                                className={`custom-select-container ${
                                                                    errors.vic_pays &&
                                                                    `input-error`
                                                                }`}
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={pays}
                                                                defaultValue={pays.filter(
                                                                    (p) =>
                                                                        p.default ===
                                                                        1
                                                                )}
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Pays
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_pays",
                                                                        e.value
                                                                    )
                                                                }
                                                                // isMulti={allowedMultiCategorie}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {errors.vic_pays && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_pays
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_ville">
                                                                Ville{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.vic_ville
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="vic_ville"
                                                                id="vic_ville"
                                                                placeholder={
                                                                    "Ville"
                                                                }
                                                                value={
                                                                    data.vic_ville
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_ville",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_ville && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_ville
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* </div> */}

                                                <hr />
                                                <div className="form-row d-flex">
                                                    <div className="form-group d-flex align-items-center">
                                                        <label className="switch">
                                                            <input
                                                                id="vic_adresse_actuelle_ancienne_same"
                                                                name="vic_adresse_actuelle_ancienne_same"
                                                                type="checkbox"
                                                                checked={
                                                                    data.vic_adresse_actuelle_ancienne_same
                                                                }
                                                                onChange={
                                                                    handleToggleOldActualAdressSame
                                                                }
                                                            />
                                                            <span className="slider round icon-check3"></span>
                                                        </label>
                                                        <label
                                                            className="lbl-brand mb-0 ms-10px"
                                                            htmlFor="vic_adresse_actuelle_ancienne_same"
                                                        >
                                                            L'ancienne adresse
                                                            de la victime est la
                                                            même que celle
                                                            d'actuelle
                                                        </label>
                                                    </div>
                                                </div>

                                                {!isOldActualAdressSame && (
                                                    <>
                                                        <hr />

                                                        {/* <div className="col-md-8 p-0"> */}
                                                        <h5
                                                            style={{
                                                                color: "var(--color-txt)",
                                                                marginTop: "0",
                                                            }}
                                                        >
                                                            Adresse antérieure{" "}
                                                            {/* <span className="__ast">*</span> */}
                                                        </h5>
                                                        <div className="form-row d-flex">
                                                            <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                <div className="form-group">
                                                                    <label htmlFor="vic_anc_adresse">
                                                                        Adresse{" "}
                                                                        {/* <span className="__ast">*</span> */}
                                                                    </label>
                                                                    <textarea
                                                                        className={`input-brand-sm form-control br-xs ${
                                                                            errors.vic_anc_adresse &&
                                                                            "input-error"
                                                                        }`}
                                                                        name="vic_anc_adresse"
                                                                        id="vic_anc_adresse"
                                                                        value={
                                                                            data.vic_anc_adresse
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "vic_anc_adresse",
                                                                                e
                                                                                    .currentTarget
                                                                                    .value
                                                                            )
                                                                        }
                                                                        cols="30"
                                                                        rows="4"
                                                                        placeholder="Adresse de facturation"
                                                                    ></textarea>
                                                                    {errors.vic_anc_adresse && (
                                                                        <span className="error-msg">
                                                                            {
                                                                                errors.vic_anc_adresse
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                                <div className="form-group">
                                                                    <label htmlFor="vic_anc_code_postal">
                                                                        Code
                                                                        postal
                                                                    </label>
                                                                    <input
                                                                        className={
                                                                            errors.vic_anc_code_postal
                                                                                ? "input-brand-sm form-control br-xs input-error"
                                                                                : "input-brand-sm form-control br-xs"
                                                                        }
                                                                        type="text"
                                                                        name="vic_anc_code_postal"
                                                                        id="vic_anc_code_postal"
                                                                        placeholder={
                                                                            "Code postal"
                                                                        }
                                                                        value={
                                                                            data.vic_anc_code_postal
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "vic_anc_code_postal",
                                                                                e
                                                                                    .currentTarget
                                                                                    .value
                                                                            )
                                                                        }
                                                                    />
                                                                    {errors.vic_anc_code_postal && (
                                                                        <span className="error-msg">
                                                                            {
                                                                                errors.vic_anc_code_postal
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div className="form-row d-flex">
                                                            <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                                <div className="form-group">
                                                                    <label htmlFor="vic_anc_pays">
                                                                        Pays{" "}
                                                                        {/* <span className="__ast">
                                                            *
                                                        </span> */}
                                                                    </label>
                                                                    <Select
                                                                        id="vic_anc_pays"
                                                                        name="vic_anc_pays"
                                                                        className={`custom-select-container ${
                                                                            errors.vic_anc_pays &&
                                                                            `input-error`
                                                                        }`}
                                                                        classNamePrefix="custom-select"
                                                                        classNames={{
                                                                            control:
                                                                                (
                                                                                    state
                                                                                ) =>
                                                                                    state.isFocused
                                                                                        ? "is__focused"
                                                                                        : "",
                                                                        }}
                                                                        // ref={selectFournisseursInputRef}
                                                                        options={
                                                                            pays
                                                                        }
                                                                        defaultValue={pays.filter(
                                                                            (
                                                                                p
                                                                            ) =>
                                                                                p.default ===
                                                                                1
                                                                        )}
                                                                        // defaultValue={
                                                                        //     typesCompte[0]
                                                                        // }
                                                                        // isClearable
                                                                        isSearchable
                                                                        placeholder="S&eacute;lectionner
                                                            le secteur d'activité"
                                                                        loadingMessage={() =>
                                                                            "Recherche..."
                                                                        }
                                                                        noOptionsMessage={() => (
                                                                            <>
                                                                                <span>
                                                                                    Pays
                                                                                    non
                                                                                    trouvé.
                                                                                </span>{" "}
                                                                            </>
                                                                        )}
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "vic_anc_pays",
                                                                                e.value
                                                                            )
                                                                        }
                                                                        // isMulti={allowedMultiCategorie}
                                                                        // onSelectResetsInput={
                                                                        //     true
                                                                        // }
                                                                    />
                                                                    {errors.vic_anc_pays && (
                                                                        <span className="error-msg">
                                                                            {
                                                                                errors.vic_anc_pays
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                                <div className="form-group">
                                                                    <label htmlFor="vic_anc_ville">
                                                                        Ville
                                                                    </label>
                                                                    <input
                                                                        className={
                                                                            errors.vic_anc_ville
                                                                                ? "input-brand-sm form-control br-xs input-error"
                                                                                : "input-brand-sm form-control br-xs"
                                                                        }
                                                                        type="text"
                                                                        name="vic_anc_ville"
                                                                        id="vic_anc_ville"
                                                                        placeholder={
                                                                            "Ville"
                                                                        }
                                                                        value={
                                                                            data.vic_anc_ville
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "vic_anc_ville",
                                                                                e
                                                                                    .currentTarget
                                                                                    .value
                                                                            )
                                                                        }
                                                                    />
                                                                    {errors.vic_anc_ville && (
                                                                        <span className="error-msg">
                                                                            {
                                                                                errors.vic_anc_ville
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}

                                                {/* </div> */}

                                                {/* <hr />

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_portable">
                                                                Portable
                                                            </label>
                                                            <input
                                                                name="vic_portable"
                                                                id="vic_portable"
                                                                className={
                                                                    errors.vic_portable
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Mobile du " +
                                                                    lowercasing(
                                                                        data.vic_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.vic_portable
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_portable",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_portable && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_portable
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_fixe">
                                                                Fixe
                                                            </label>
                                                            <input
                                                                name="vic_fixe"
                                                                id="vic_fixe"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder={
                                                                    "Fixe du " +
                                                                    lowercasing(
                                                                        data.vic_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.vic_fixe
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_fixe",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                Fax
                                                            </label>
                                                            <input
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                name="vic_fax"
                                                                id="vic_fax"
                                                                placeholder={
                                                                    "Fax du " +
                                                                    lowercasing(
                                                                        data.vic_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.vic_fax
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_fax",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div> */}

                                                <hr />

                                                <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Situation scolaire{" "}
                                                    {/* <span className="__ast">*</span> */}
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_type">
                                                                Niveau d'etudes{" "}
                                                                {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                            </label>
                                                            <Select
                                                                id="vic_niv_etude"
                                                                name="vic_niv_etude"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={
                                                                    niveauxEtudes
                                                                }
                                                                // defaultValue={
                                                                //     typesCompte[0]
                                                                // }
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Niveau
                                                                            d'etude
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_niv_etude",
                                                                        e.value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_niv_etude && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_niv_etude
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {data.vic_niv_etude !==
                                                    "non-scolarise" && (
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                            <div className="form-group">
                                                                <label htmlFor="vic_etablissement_sco">
                                                                    Etablissement
                                                                    fréquenté{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    className={
                                                                        errors.vic_etablissement_sco
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    name="vic_etablissement_sco"
                                                                    id="vic_etablissement_sco"
                                                                    placeholder={
                                                                        "Etablissement frequente par la victime"
                                                                    }
                                                                    value={
                                                                        data.vic_etablissement_sco
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "vic_etablissement_sco",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                {errors.vic_etablissement_sco && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.vic_etablissement_sco
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>

                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                            <div className="form-group">
                                                                <label htmlFor="vic_etablissement_adresse">
                                                                    Adresse de
                                                                    l'établissement
                                                                    fréquenté{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <textarea
                                                                    className={`input-brand-sm form-control br-xs ${
                                                                        errors.vic_etablissement_adresse &&
                                                                        `input-error`
                                                                    }`}
                                                                    name="vic_etablissement_adresse"
                                                                    id="vic_etablissement_adresse"
                                                                    value={
                                                                        data.vic_etablissement_adresse
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "vic_etablissement_adresse",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                    cols="30"
                                                                    rows="4"
                                                                    placeholder="Adresse"
                                                                ></textarea>
                                                                {errors.vic_etablissement_adresse && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.vic_etablissement_adresse
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* </div> */}
                                            </div>
                                            {/* <div className="col-md-4" style={{ border: "1px solid red" }}>There we go with some test</div> */}
                                        </div>

                                        <div className="col-md-12 p-0">
                                            <hr />
                                        </div>

                                        <div className="col-md-8 p-0">
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Situation sociale{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>

                                            {/* Type de mouvement de stock */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Famille{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                familyType
                                                            }
                                                            aria-label="Suivi stock"
                                                            onValueChange={
                                                                handleChangeFamilyType
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                <li
                                                                    key={
                                                                        "radio_group_item_1"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="monoparentale"
                                                                        id="monoparentale"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="monoparentale"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Monoparentale"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_2"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="biparentale"
                                                                        id="biparentale"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="biparentale"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Biparentale"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_3"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="adoption"
                                                                        id="adoption"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="adoption"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Adoption"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_4"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="autre"
                                                                        id="autre"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="autre"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Autres"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                        {familyType === "" &&
                                                            errors.vic_famille && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_famille
                                                                    }
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>

                                            {familyType === "autre" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="vic_famille_autres">
                                                                Autre type de
                                                                famille{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.vic_famille_autres
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="vic_famille_autres"
                                                                id="vic_famille_autres"
                                                                placeholder={
                                                                    "Autre type de famille"
                                                                }
                                                                value={
                                                                    data.vic_famille_autres
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "vic_famille_autres",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.vic_famille_autres && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.vic_famille_autres
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <hr />
                                            {data.membres.length > 0 && (
                                                <>
                                                    {data.membres.map(
                                                        (membre, index) => (
                                                            <MembreFamilleRow
                                                                key={index}
                                                                index={index}
                                                                totalMembers={
                                                                    data.membres
                                                                        .length
                                                                }
                                                                genre={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_genre
                                                                }
                                                                lien={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ]
                                                                        .fm_lien_parente
                                                                }
                                                                nom={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_nom
                                                                }
                                                                prenom={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_prenom
                                                                }
                                                                fonction={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ]
                                                                        .fm_fonction
                                                                }
                                                                mail={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_mail
                                                                }
                                                                adresse={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_adresse
                                                                }
                                                                mobile={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_mobile
                                                                }
                                                                fixe={
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_fixe
                                                                }
                                                                decede={Boolean(
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ].fm_decede
                                                                )}
                                                                responsable={Boolean(
                                                                    data
                                                                        .membres[
                                                                        index
                                                                    ]
                                                                        .fm_responsable
                                                                )}
                                                                errors={errors}
                                                                onHandleChangeDeathStatus={
                                                                    handleChangeDeathStatus
                                                                }
                                                                onHandleChangeRespStatus={
                                                                    handleChangeRespStatus
                                                                }
                                                                onHandleChangeMemberCivilite={
                                                                    handleChangeMemberCivilite
                                                                }
                                                                onHandleChangeParental={
                                                                    handleChangeParental
                                                                }
                                                                onHandleChangeMemberInputs={
                                                                    handleChangeMemberInputs
                                                                }
                                                                onHandleRemoveMemberRow={
                                                                    handleRemoveMemberRow
                                                                }
                                                            />
                                                        )
                                                    )}
                                                </>
                                            )}

                                            <button
                                                // href={route(
                                                //     "grc.comptes.create"
                                                // )}
                                                onClick={handleAddMember}
                                                type="button"
                                                className="btn btn-brand-xs br-brand add_contact__btn mb-15px"
                                            >
                                                <span className={"icon-user-plus"}></span>{" "}
                                                Ajouter membre de famille
                                            </button>
                                        </div>

                                        <div className="col-md-8 p-0">
                                            <hr />
                                        </div>

                                        <h5
                                            style={{
                                                color: "var(--color-txt)",
                                                marginTop: "0",
                                            }}
                                        >
                                            Besoins spécifiques / Vulnérabilités{" "}
                                            {/* <span className="__ast">*</span> */}
                                        </h5>
                                        <div className="form-row d-flex">
                                            <div className="col-md-8 col-sm-8 col-xs-12 p-0 me-5px">
                                                <div className="form-group">
                                                    {/* <label htmlFor="vic_vulnerabilites">
                                                                Officiers{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label> */}
                                                    <Select
                                                        id="vic_vulnerabilites"
                                                        name="vic_vulnerabilites"
                                                        className={`custom-select-container ${
                                                            errors.vic_vulnerabilites &&
                                                            "input-error"
                                                        }`}
                                                        classNamePrefix="custom-select"
                                                        classNames={{
                                                            control: (state) =>
                                                                state.isFocused
                                                                    ? "is__focused"
                                                                    : "",
                                                        }}
                                                        // ref={selectFournisseursInputRef}
                                                        options={
                                                            dVulnerabilites
                                                        }
                                                        // defaultValue={
                                                        //     typesArticle[0]
                                                        // }
                                                        // isClearable
                                                        isSearchable
                                                        placeholder="--"
                                                        loadingMessage={() =>
                                                            "Recherche..."
                                                        }
                                                        noOptionsMessage={() => (
                                                            <>
                                                                <span>
                                                                    Besoin /
                                                                    vulnérabilité
                                                                    non trouvé.
                                                                </span>{" "}
                                                            </>
                                                        )}
                                                        onChange={
                                                            handleChangeVulnerabilites
                                                        }
                                                        isMulti
                                                        onSelectResetsInput={
                                                            true
                                                        }
                                                    />
                                                    {errors.vic_vulnerabilites && (
                                                        <span className="error-msg">
                                                            {
                                                                errors.vic_vulnerabilites
                                                            }
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>

                                        {/* <div className="col-md-12 p-0">
                                            <hr />
                                        </div>

                                        <div className="col-md-8 p-0">
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Visibilité{" "}
                                            </h5>

                                            <div className="form-row d-flex">
                                                <div className="col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Qui a accès?
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={"all"}
                                                            aria-label="Suivi stock"
                                                            onValueChange={
                                                                handleChangeVisibiliteCompte
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 suivi__stock__ctn">
                                                                <li
                                                                    key={
                                                                        "radio_group_item_1"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="all"
                                                                        id="all"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="all"
                                                                    >
                                                                        <span className="label__txt">
                                                                            Tous
                                                                            les
                                                                            officiers
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_2"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="responsable"
                                                                        id="responsable"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="responsable"
                                                                    >
                                                                        <span className="label__txt">
                                                                            Uniquement
                                                                            le
                                                                            responsable
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_7"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="collaborateurs"
                                                                        id="collaborateurs"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="collaborateurs"
                                                                    >
                                                                        <span className="label__txt">
                                                                            Certains
                                                                            officiers
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_4"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="groupes"
                                                                        id="groupes"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="groupes"
                                                                    >
                                                                        <span className="label__txt">
                                                                            Certains
                                                                            groupes
                                                                            (roles)
                                                                            d'officiers
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                    </div>
                                                </div>
                                            </div>

                                            {visibiliteCompte ===
                                                "collaborateurs" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-10px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="collaborateurs">
                                                                Officiers{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="collaborateurs"
                                                                name="collaborateurs"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                options={
                                                                    collaborateurs
                                                                }
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                    les officiers"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Collaborateur
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    console.log(
                                                                        e
                                                                    )
                                                                }
                                                                isMulti
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {visibiliteCompte === "groupes" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-10px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="groupes">
                                                                Groupes (roles){" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="groupes"
                                                                name="groupes"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) =>
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "",
                                                                }}
                                                                options={roles}
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                    les groupes (roles) d'officiers"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Groupe
                                                                            (role)
                                                                            de
                                                                            collaborateur
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                isMulti
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </div> */}
                                    </div>

                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>

                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                disabled={!isDirty | processing}
                                                type="submit"
                                                className="btn btn-brand-xs btn-br-xs"
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter victime"}
                                            </button>
                                            <Link
                                                onClick={
                                                    handleAnnulerAjoutCompte
                                                }
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel-bordered ms-7px"
                                                as="button"
                                            >
                                                Annuler
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </Container>
            </section>
        </>
    );
};

VictimesCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdPlaignants} />
    </SiteLayout>
);

export default VictimesCreatePage;
