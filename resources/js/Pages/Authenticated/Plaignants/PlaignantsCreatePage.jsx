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

import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    capitalize,
    lowercasing,
    scrollToTop,
    showReference,
    liensParente,
    typesFamille,
} from "@/Helpers/Helpers";
import ContactRow from "@/Components/Compte/Contact/ContactRow";
import Container from "@/Components/Main/Container";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";
import MembreFamilleRow from "@/Components/Mineur/MembreFamilleRow";
// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Ajouter un plaignant";
const subTitle = "Ajouter un plaignant";
const page = "compte";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdPlaignants = [
    {
        text: "Plaignants",
        link: "plaignants.index",
    },
];

const PlaignantsCreatePage = ({
    auth,
    modeLargeur,
    // index = 0,
    id = "",
    totalMembers = 0,
    genre = "",
    lien = "",
    nom = "",
    prenom = "",
    fonction = "",
    mail = "",
    mobile = "",
    fixe = "",
    adresse = "",
    decede,
    responsable,
    // errors = [],
    onHandleChangeRespStatus = false,
    onHandleChangeDeathStatus = false,
    onHandleChangeMemberInputs = false,
    onHandleChangeParental = false,
    onHandleChangeMemberCivilite = false,
    onHandleRemoveMemberRow = false,
}) => {
    const { t } = useLaravelReactI18n();
    const flash = usePage().props.flash;
    const dataGroupes = usePage().props.groupes;

    const dataCollaborateurs = usePage().props.collaborateurs;
    const dataRoles = usePage().props.roles;

    const numerotationsPlaignants = usePage().props.numerotationsPlaignants;

    const nomRef = useRef();
    const [isProfessionalAccount, setProfessionalAccount] = useState(false);
    const [isDeliveryAddressSameAsBilling, setIsDeliveryAddressSameAsBilling] =
        useState(true);

    const [visibiliteCompte, setVisibiliteCompte] = useState("all");

    // const [numerotations, ] = useState(
    //     numerotationsComptes.map(({ id, groupe_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: groupe_nom,
    //     }))
    // );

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
    const [membres, setMembres] = useState([]);

    const typesCompte = [
        {
            id: "client",
            value: "client",
            label: "Client",
        },
        {
            id: "prospect",
            value: "prospect",
            label: "Prospect",
        },
        {
            id: "fournisseur",
            value: "fournisseur",
            label: "Fournisseur",
        },
        {
            id: "divers",
            value: "divers",
            label: "Divers",
        },
    ];

    const [familyType, setFamilyType] = useState("");

    const [numerotation, setNumerotation] = useState(
        numerotationsPlaignants.filter((n) => n.n_entite === "plaignant")[0]
    );

    // const groupesSanguinCompte = [
    //     {
    //         id: "1",
    //         value: "a+",
    //         label: "A+",
    //     },
    //     {
    //         id: "2",
    //         value: "a-",
    //         label: "A-",
    //     },
    //     {
    //         id: "3",
    //         value: "b+",
    //         label: "B+",
    //     },
    //     {
    //         id: "4",
    //         value: "b-",
    //         label: "B-",
    //     },
    //     {
    //         id: "5",
    //         value: "ab+",
    //         label: "AB+",
    //     },
    //     {
    //         id: "6",
    //         value: "ab-",
    //         label: "AB-",
    //     },
    //     {
    //         id: "7",
    //         value: "o+",
    //         label: "O+",
    //     },
    //     {
    //         id: "8",
    //         value: "o-",
    //         label: "O-",
    //     },
    // ];

    const genresCompte = [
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
        nomRef.current.focus();
        screenLoaderFadeOutAnimation();
        // scrollToTop();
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
    }, []);

    const initialData = {
        plaignant_type: typesCompte[0].value,
        plaignant_professionnel: isProfessionalAccount,

        plaignant_nom: "",
        plaignant_prenom: "",
        plaignant_reference: showReference(
            numerotation.racine,
            numerotation.separateur,
            numerotation.format_date,
            numerotation.compteur_longueur,
            numerotation.compteur_valeur,
            numerotation.ordre
        ),

        plaignant_genre: "",
        plaignant_groupe_sanguin: "",

        plaignant_groupe: "",

        plaignant_portable: "",
        plaignant_fixe: "",
        plaignant_fax: "",

        plaignant_mail: "",
        plaignant_siteweb: "",
        plaignant_secteur_activite_id: "",
        plaignant_taille: "",

        contacts: contacts,
        membres: membres,

        plaignant_adresse_facturation_livraison_same:
            isDeliveryAddressSameAsBilling,

        plaignant_facturation_adresse: "",
        plaignant_facturation_code_postal: "",
        plaignant_facturation_pays: "",
        plaignant_facturation_ville: "",

        plaignant_livraison_adresse: "",
        plaignant_livraison_code_postal: "",
        plaignant_livraison_pays: "",
        plaignant_livraison_ville: "",

        plaignant_famille: familyType,

        plaignant_visibilite: visibiliteCompte,
    };

    const { data, setData, post, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    // let numerotation = numerotationsComptes.filter(n => n.n_entite === data.plaignant_type);

    useEffect(() => {
        setData("plaignant_professionnel", isProfessionalAccount);
    }, [isProfessionalAccount]);

    useEffect(() => {
        setData(
            "plaignant_adresse_facturation_livraison_same",
            isDeliveryAddressSameAsBilling
        );
    }, [isDeliveryAddressSameAsBilling]);

    // useEffect(() => {
    //     setData("contacts", contacts);
    //     console.log("Contacts after rfsh: ", data.contacts);
    // }, [contacts]);

    useEffect(() => {
        setData("membres", membres);
        console.log("Membres after modif: ", data.membres);

        // Removing class animations
        let sctMembres = document.querySelectorAll(".sct__member__ctn");
        sctMembres.forEach((sct) => {
            sct.classList.remove("row__deleting");
        });
    }, [membres]);

    // useEffect(() => {
    //     setNumerotation(numerotationsComptes.filter(n => n.n_entite === data.plaignant_type)[0]);
    // }, [numerotationsComptes]);

    // numerotationsComptes.filter(n => n.n_entite === typesCompte[0].value)[0]

    useEffect(() => {
        setData(
            "plaignant_reference",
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

    // console.log("Contacts out useEffect: ", data.contacts);

    const handleAddPlaignant = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        console.log(data.membres);
        post(route("grc.comptes.store"), {
            preserveScroll: true,
            wasSuccessful: () => console.log("Seems good so far"),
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

    const index = 0;

    const handleChangeCompteType = (e) => {
        // setData("plaignant_type_label", e.label);
        setData("plaignant_type", e.value);
        setNumerotation(
            numerotationsComptes.filter((n) => n.n_entite === e.value)[0]
        );
        // setData("plaignant_reference",
        //     showReference(numerotation.racine, numerotation.separateur, numerotation.format_date, numerotation.compteur_longueur, numerotation.compteur_valeur, numerotation.ordre)
        // );
        console.log(e);
        console.log("Numerotation: ", numerotation);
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
    };

    const handleChangeFamilyType = (familyType) => {
        setFamilyType(familyType);
        // mouvementType !== "transfer" &&
        //     setEntrepots(
        //         dataEntrepots
        //             .map((entrepot) => ({
        //                 id: entrepot.id,
        //                 value: entrepot.id,
        //                 label: `${entrepot.entrepot_designation}`,
        //                 principal: Boolean(entrepot.entrepot_principal),
        //             }))
        //     );

        // mouvementType === "transfer" && [
        //     setEntrepots(
        //         dataEntrepots
        //             .filter((w) => w.id !== data.entrepot_id)
        //             .map((entrepot) => ({
        //                 id: entrepot.id,
        //                 value: entrepot.id,
        //                 label: `${entrepot.entrepot_designation}`,
        //                 principal: Boolean(entrepot.entrepot_principal),
        //             }))
        //     ),
        //     scrollToTop(),
        // ];
    };

    const handleAddContact = (e) => {
        e.preventDefault();

        let newContactAdded = {
            contact_civilite: "",
            contact_nom: "",
            contact_prenom: "",
            contact_fonction: "",
            contact_mail: "",
            contact_mobile: "",
            contact_fixe: "",
        };

        const newContactsArray = [...contacts];
        newContactsArray.push(newContactAdded);
        setContacts(newContactsArray);
        // setData('contacts', contacts);
    };

    const handleAddMember = (e) => {
        e.preventDefault();

        let newMemberAdded = {
            fm_civilite: "",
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

    const handleChangeMemberCivilite = (e, index) => {
        console.log(e, index);

        // const name = e.target.name;

        const newMembersArray = [...membres];
        newMembersArray[index].fm_civilite = e.value;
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

    const handleRemoveContactRow = (e, index) => {
        const newContactsArray = [...contacts];
        newContactsArray.splice(index, 1);
        setContacts(newContactsArray);
    };

    const handleRemoveMemberRow = (e, index) => {
        e.preventDefault();
        let idSct = "";

        // For animation on deleting
        // idSct = `sct__member__${index}`;
        document
            .getElementById(`sct__member__${index}`)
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
                        <form onSubmit={handleAddPlaignant}>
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
                                                            <label htmlFor="plaignant_type">
                                                                Type de compte{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="plaignant_type"
                                                                name="plaignant_type"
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
                                                                id="plaignant_professionnel"
                                                                name="plaignant_professionnel"
                                                                type="checkbox"
                                                                checked={
                                                                    data.plaignant_professionnel
                                                                }
                                                                onChange={
                                                                    handleChangeProfessionalAccount
                                                                }
                                                            />
                                                            <span className="slider round icon-check3"></span>
                                                        </label>
                                                        <label
                                                            className="lbl-brand mb-0 ms-10px"
                                                            htmlFor="plaignant_professionnel"
                                                        >
                                                            Compte professionnel
                                                        </label>
                                                    </div>
                                                </div>
                                                <hr /> */}

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            isProfessionalAccount
                                                                ? "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                                : "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="plaignant_nom">
                                                                Nom{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="plaignant_nom"
                                                                name="plaignant_nom"
                                                                ref={nomRef}
                                                                className={
                                                                    errors.plaignant_nom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Nom du plaignant"
                                                                }
                                                                value={
                                                                    data.plaignant_nom
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plaignant_nom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plaignant_nom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plaignant_nom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="plaignant_prenom">
                                                                Pr&eacute;nom{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="plaignant_prenom"
                                                                name="plaignant_prenom"
                                                                className={
                                                                    errors.plaignant_prenom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Prénom du plaignant"
                                                                }
                                                                value={
                                                                    data.plaignant_prenom ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plaignant_prenom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plaignant_prenom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plaignant_prenom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="plaignant_reference">
                                                                Référence{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="plaignant_reference"
                                                                name="plaignant_reference"
                                                                // ref={nomRef}
                                                                value={
                                                                    data.plaignant_reference
                                                                }
                                                                placeholder={`ex: ${initialData.plaignant_reference}`}
                                                                className={
                                                                    errors.plaignant_reference
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plaignant_reference",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                // disabled
                                                            />
                                                            {errors.plaignant_reference && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plaignant_reference
                                                                    }
                                                                </span>
                                                            )}
                                                            <button
                                                                onClick={
                                                                    handleClickNumerotationSetting
                                                                }
                                                                className="plaignant_reference__btn"
                                                            >
                                                                {`Paramétrer la
                                                                numérotation des plaignants`}
                                                                {/* {`Paramétrer la
                                                                numérotation de
                                                                ${data.plaignant_type}`} */}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex align-items-baseline">
                                                    <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label
                                                                htmlFor={`${
                                                                    "membres_" +
                                                                    index +
                                                                    "_fm_genre"
                                                                }`}
                                                            >
                                                                Genre{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id={`${
                                                                    "membres_" +
                                                                    index +
                                                                    "_fm_genre"
                                                                }`}
                                                                name="fm_genre"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) => {
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "";
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_genre"
                                                                        ]
                                                                            ? "input-error"
                                                                            : "";
                                                                    },
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                // options={
                                                                //     civilites
                                                                // }
                                                                // defaultValue={civilites.filter(
                                                                //     (c) =>
                                                                //         c.value ===
                                                                //         genre
                                                                // )}
                                                                isClearable
                                                                isSearchable
                                                                placeholder="--"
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
                                                                onChange={(e) =>
                                                                    onHandleChangeMemberCivilite(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                                // isDisabled={parseInt(index) >= 2 ? false : true}
                                                            />
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_genre"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_genre"
                                                                        ]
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
                                                            <label
                                                                htmlFor={`${
                                                                    "membres_" +
                                                                    index +
                                                                    "_fm_lien_parente"
                                                                }`}
                                                            >
                                                                Lien de parenté{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id={`${
                                                                    "membres_" +
                                                                    index +
                                                                    "_fm_lien_parente"
                                                                }`}
                                                                name="fm_lien_parente"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) => {
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "";
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_lien_parente"
                                                                        ]
                                                                            ? "input-error"
                                                                            : "";
                                                                    },
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={
                                                                    genresCompte
                                                                }
                                                                // defaultValue={liensParente(
                                                                //     genre
                                                                // ).filter(
                                                                //     (lp) =>
                                                                //         lp.value ===
                                                                //         lien
                                                                // )}
                                                                isClearable
                                                                isSearchable
                                                                placeholder="--"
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
                                                                onChange={(e) =>
                                                                    onHandleChangeParental(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                                // isDisabled={parseInt(index) >= 2 ? false : true}
                                                            />
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_lien_parente"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_lien_parente"
                                                                        ]
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="fm_mobile">
                                                                Portable{" "}
                                                                {/* <span className="__ast">*</span> */}
                                                            </label>
                                                            <input
                                                                name="fm_mobile"
                                                                // id="compte_portable"
                                                                className={
                                                                    errors[
                                                                        "membres." +
                                                                            index +
                                                                            ".fm_mobile"
                                                                    ]
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Mobile"
                                                                }
                                                                value={
                                                                    data.mobile
                                                                }
                                                                onChange={(e) =>
                                                                    onHandleChangeMemberInputs(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_mobile"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_mobile"
                                                                        ]
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="fixe">
                                                                Fixe
                                                            </label>
                                                            <input
                                                                name="fm_fixe"
                                                                // id="fm_fixe"
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors[
                                                                        "membres." +
                                                                            index +
                                                                            ".fm_fixe"
                                                                    ] &&
                                                                    "input-error"
                                                                }`}
                                                                type="text"
                                                                placeholder={
                                                                    "Fixe"
                                                                }
                                                                value={
                                                                    data.fixe
                                                                }
                                                                onChange={(e) =>
                                                                    onHandleChangeMemberInputs(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_fixe"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_fixe"
                                                                        ]
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_portable">
                                                                Email
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors[
                                                                        "membres." +
                                                                            index +
                                                                            ".fm_mail"
                                                                    ]
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder="Mail"
                                                                // id="contact_mobile"
                                                                name="fm_mail"
                                                                value={
                                                                    data.mail
                                                                }
                                                                onChange={(e) =>
                                                                    onHandleChangeMemberInputs(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                            />
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_mail"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_mail"
                                                                        ]
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="fm_adresse">
                                                                Adresse{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <textarea
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors[
                                                                        "membres." +
                                                                            index +
                                                                            ".fm_adresse"
                                                                    ] &&
                                                                    "input-error"
                                                                }`}
                                                                name="fm_adresse"
                                                                // id="plaignant_facturation_adresse"
                                                                value={
                                                                    data.adresse
                                                                }
                                                                onChange={(e) =>
                                                                    onHandleChangeMemberInputs(
                                                                        e,
                                                                        index
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="3"
                                                                placeholder="Adresse"
                                                            ></textarea>
                                                            {errors[
                                                                "membres." +
                                                                    index +
                                                                    ".fm_adresse"
                                                            ] && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors[
                                                                            "membres." +
                                                                                index +
                                                                                ".fm_adresse"
                                                                        ]
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id={`resp__check__${index}`}
                                                            name="fm_responsable"
                                                            type="checkbox"
                                                            checked={
                                                                data.responsable
                                                            }
                                                            onChange={(e) => [
                                                                setIsResponsable(
                                                                    !isResponsable
                                                                ),
                                                                onHandleChangeRespStatus(
                                                                    e,
                                                                    index
                                                                ),
                                                            ]}
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="lbl-brand mb-0 ms-10px"
                                                        htmlFor={`resp__check__${index}`}
                                                    >
                                                        Responsable
                                                    </label>
                                                </div>

                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id={`death__check__${index}`}
                                                            name="fm_decede"
                                                            type="checkbox"
                                                            checked={decede}
                                                            onChange={(e) => [
                                                                setIsDead(
                                                                    !isDead
                                                                ),
                                                                onHandleChangeDeathStatus(
                                                                    e,
                                                                    index
                                                                ),
                                                            ]}
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="lbl-brand mb-0 ms-10px"
                                                        htmlFor={`death__check__${index}`}
                                                    >
                                                        Membre de famille décédé
                                                    </label>
                                                </div>
                                            </div>
                                            {/* <div className="col-md-4" style={{ border: "1px solid red" }}>There we go with some test</div> */}
                                        </div>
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
                                                    : "Ajouter plaignant"}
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

PlaignantsCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdPlaignants} />
    </SiteLayout>
);

export default PlaignantsCreatePage;
