// import "../../../../css/admin/posts/tables.css";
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
} from "@/Helpers/Helpers";
import ContactRow from "@/Components/Compte/Contact/ContactRow";
import Container from "@/Components/Main/Container";
import { useLaravelReactI18n } from "laravel-react-i18n";
// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Mon entreprise";
const subTitle = "Mon entreprise";
const page = "parametres";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdEntreprisePreferences = [
    {
        text: "Réglages",
    },
    // {
    //     text: "Entreprise",
    // },
];

const EntreprisePreferencesPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();

    const flash = usePage().props.flash;
    const company = usePage().props.company;
    const dataDevises = usePage().props.devises;
    const dataTimezones = usePage().props.timezones;
    // const dataGroupes = usePage().props.groupes;

    // const dataCollaborateurs = usePage().props.collaborateurs;
    // const dataRoles = usePage().props.roles;

    const nomRef = useRef();
    // const [isProfessionalAccount, setProfessionalAccount] = useState(false);
    // const [isDeliveryAddressSameAsBilling, setIsDeliveryAddressSameAsBilling] = useState(true);

    // const [visibiliteCompte, setVisibiliteCompte] = useState("all");

    // const [groupes, setGroupes] = useState(
    //     dataGroupes.map(({ id, groupe_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: groupe_nom,
    //     }))
    // );

    // const [collaborateurs, setCollaborateurs] = useState(
    //     dataCollaborateurs.map(({ id, name }, index) => ({
    //         index,
    //         id: id,
    //         value: id,
    //         label: name,
    //     }))
    // );

    // const [roles, setRoles] = useState(
    //     dataRoles.map(({ id, role_designation }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: role_designation,
    //     }))
    // );

    const [devises, setDevises] = useState(
        dataDevises.map(devise => ({
            id: devise.id,
            value: devise.id,
            label: `${devise.cur_nom} (${devise.cur_abbreviation})`,
        }))
    );

    const [timezones, setTimezones] = useState(
        dataTimezones.map(t => ({
            id: t.id,
            value: t.id,
            label: `${t.name} (${t.offset})`,
            tz_default: t.tz_default,
        }))
    );

    const [contacts, setContacts] = useState([]);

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
    const perPages = [
        {
            id: "15",
            value: "15",
            label: "15",
        },
        {
            id: "",
            value: "",
            label: "",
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

    const taillesCompte = [
        {
            id: "1",
            value: "1",
            label: "1 salarié",
        },
        {
            id: "5",
            value: "2-5",
            label: "2 à 5 salariés",
        },
    ];

    const groupesSanguinCompte = [
        {
            id: "1",
            value: "a+",
            label: "A+",
        },
        {
            id: "2",
            value: "a-",
            label: "A-",
        },
        {
            id: "3",
            value: "b+",
            label: "B+",
        },
        {
            id: "4",
            value: "b-",
            label: "B-",
        },
        {
            id: "5",
            value: "ab+",
            label: "AB+",
        },
        {
            id: "6",
            value: "ab-",
            label: "AB-",
        },
        {
            id: "7",
            value: "o+",
            label: "O+",
        },
        {
            id: "8",
            value: "o-",
            label: "O-",
        },
    ];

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

    useEffect(() => {
        // nomRef.current.focus();
        screenLoaderFadeOutAnimation();
        scrollToTop();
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
        comp_type: typesCompte[0].value,
        comp_professionnel: false,

        comp_nom: company.comp_nom,
        comp_prenom: "",
        comp_reference: "",

        comp_groupe_sanguin: "",

        comp_groupe: "",

        comp_portable: "",
        comp_fixe: "",
        comp_fax: "",

        comp_mail: "",
        comp_siteweb: "",
        comp_secteur_activite_id: "",
        comp_taille: "",

        contacts: contacts,

        comp_adresse_facturation_livraison_same: false,

        comp_facturation_adresse: "",
        comp_facturation_code_postal: "",
        comp_facturation_pays: "",
        comp_facturation_ville: "",

        comp_livraison_adresse: "",
        comp_livraison_code_postal: "",
        comp_livraison_pays: "",
        comp_livraison_ville: "",

        comp_visibilite: "all",
    };

    const { data, setData, put, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    // useEffect(() => {
    //     setData("comp_professionnel", isProfessionalAccount);
    // }, [isProfessionalAccount]);

    // useEffect(() => {
    //     setData(
    //         "comp_adresse_facturation_livraison_same",
    //         isDeliveryAddressSameAsBilling
    //     );
    // }, [isDeliveryAddressSameAsBilling]);

    // useEffect(() => {
    //     setData("contacts", contacts);
    // }, [contacts]);

    // console.log("Contacts out useEffect: ", data.contacts);

    const handleUpdateEntreprisePreferences = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        console.log(data);
        // put(route("parametres.entreprise.update"), {
        //     preserveScroll: true,
        //     wasSuccessful: () => console.log("Seems good so far"),
        // });

        // console.log(hasErrors, errors);
        // if (hasErrors) {
        //     console.log(errors["contacts.0.contact_prenom"]);
        //     flash.error = "There are errors, check inputs";
        // }
    };

    const handleAnnulerAjoutCompte = (e) => {
        e.preventDefault();
    };

    const handleChangeCompteType = (e) => {
        // setData("comp_type_label", e.label);
        setData("comp_type", e.value);
        console.log(e);
    };

    // const handleChangeProfessionalAccount = (e) => {
    //     setProfessionalAccount(
    //         (isProfessionalAccount) => !isProfessionalAccount
    //     );
    // };

    // const handleDeliveryAdressSameAsBilling = (e) => {
    //     setIsDeliveryAddressSameAsBilling(
    //         (isDeliveryAddressSameAsBilling) => !isDeliveryAddressSameAsBilling
    //     );
    // };

    // const handleAddContact = (e) => {
    //     e.preventDefault();

    //     let newContactAdded = {
    //         contact_civilite: "",
    //         contact_nom: "",
    //         contact_prenom: "",
    //         contact_fonction: "",
    //         contact_mail: "",
    //         contact_mobile: "",
    //         contact_fixe: "",
    //     };

    //     const newContactsArray = [...contacts];
    //     newContactsArray.push(newContactAdded);
    //     setContacts(newContactsArray);
    // };

    // const handleRemoveContactRow = (e, index) => {
    //     const newContactsArray = [...contacts];
    //     newContactsArray.splice(index, 1);
    //     setContacts(newContactsArray);
    // };

    // const handleChangeVisibiliteCompte = (visibilite) => {
    //     setVisibiliteCompte(visibilite);
    // };

    const handleClickDeleteEnterprise = (e) => {
        e.preventDefault();
        console.log(e);
    };

    return (
        <>
            {/* <Head title={`${title} - ${auth.currentCompany.comp_nom}`} /> */}
            <Head title={`${title}`} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="col-lg-12 p-0-forced">
                            <form onSubmit={handleUpdateEntreprisePreferences}>
                                <div className="cust-card shadow-none">
                                    <div className="cust-card-header">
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
                                        {/* <div className="ctn__test d-flex"> */}
                                        <div className="col-md-8 p-0">
                                            <div className="form-row d-flex">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_nom">
                                                            Nom de l'entreprise{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="comp_nom"
                                                            name="comp_nom"
                                                            // ref={nomRef}
                                                            className={
                                                                errors.comp_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder={
                                                                "Le nom de l'entreprise"
                                                            }
                                                            value={
                                                                data.comp_nom || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_nom",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_siteweb">
                                                            Slogan
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.comp_siteweb
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="comp_siteweb"
                                                            id="comp_siteweb"
                                                            placeholder={
                                                                "Slogan de votre entreprise"
                                                            }
                                                            value={
                                                                data.comp_siteweb
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_siteweb",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_siteweb && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_siteweb
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <div className="form-row d-flex">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 pe-5px-forced`}
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_nom">
                                                            Sous-domaine{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="comp_nom"
                                                            name="comp_nom"
                                                            className={
                                                                errors.comp_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder={
                                                                "Sous-domaine"
                                                            }
                                                            value={""}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_nom",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div> */}

                                            <hr />
                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 me-10px"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_secteur_activite">
                                                            Secteur d'activité{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="comp_secteur_activite"
                                                            name="comp_secteur_activite"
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
                                                                typesCompte
                                                            }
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
                                                                        Type de
                                                                        compte
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_secteur_activite",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_taille">
                                                            Taille de
                                                            l'entreprise{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="comp_taille"
                                                            name="comp_taille"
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
                                                                taillesCompte
                                                            }
                                                            // defaultValue={
                                                            //     typesCompte[0]
                                                            // }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="S&eacute;lectionner
                                                                    taille"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Taille
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_taille",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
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

                                            <hr />

                                            {/* <hr /> */}

                                            {/* <h6
                                                    style={{
                                                        color: "var(--color-txt)",
                                                    }}
                                                >
                                                    Mail ou t&eacute;l&eacute;phone
                                                    requis{" "}
                                                    <span className="__ast">*</span>
                                                </h6> */}
                                            {/* <p
                                                    style={{
                                                        marginBottom: "20px",
                                                        fontWeight: "450",
                                                    }}
                                                >
                                                    L'adresse mail ou le
                                                    t&eacute;l&eacute;phone est
                                                    obligatoire.
                                                </p> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Email
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.comp_mail
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="comp_mail"
                                                            id="comp_mail"
                                                            placeholder={
                                                                "Email du "
                                                            }
                                                            value={
                                                                data.comp_mail
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_mail",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_mail && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_mail
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_siteweb">
                                                            Site web
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.comp_siteweb
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="comp_siteweb"
                                                            id="comp_siteweb"
                                                            placeholder={
                                                                "ex: https://domaine.com"
                                                            }
                                                            value={
                                                                data.comp_siteweb
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_siteweb",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_siteweb && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_siteweb
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <hr /> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_portable">
                                                            Fixe
                                                        </label>
                                                        <input
                                                            name="comp_portable"
                                                            id="comp_portable"
                                                            className={
                                                                errors.comp_portable
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder={
                                                                "Mobile du "
                                                            }
                                                            value={
                                                                data.comp_portable
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_portable",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_portable && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_portable
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_fixe">
                                                            Fixe secondaire
                                                        </label>
                                                        <input
                                                            name="comp_fixe"
                                                            id="comp_fixe"
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder={
                                                                "Fixe du "
                                                            }
                                                            value={
                                                                data.comp_fixe
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_fixe",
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
                                                            name="comp_fax"
                                                            id="comp_fax"
                                                            placeholder={
                                                                "Fax du "
                                                            }
                                                            value={
                                                                data.comp_fax
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_fax",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_secteur_activite">
                                                            Devise (unité
                                                            monétaire){" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="comp_secteur_activite"
                                                            name="comp_secteur_activite"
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
                                                                devises
                                                            }
                                                            // defaultValue={
                                                            //     devises.filter(d => d.value === auth.defaultCompanyCurrency.id)
                                                            // }
                                                            // isDisabled
                                                        />
                                                    </div>
                                                </div>
                                            </div>


                                            <hr />

                                            {/* <div className="form-row">
                                                    <div className="col-md-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                Adresse
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name=""
                                                                id=""
                                                                cols="30"
                                                                rows="4"
                                                                placeholder="Renseigner l'adresse de l'acheteur"
                                                            ></textarea>
                                                        </div>
                                                    </div>
                                                </div> */}
                                            {/* </div> */}
                                            {/* <div className="col-md-4" style={{ border: "1px solid red" }}>There we go with some test</div> */}
                                            {/* </div> */}

                                            {/* <div className="col-md-8 p-0"> */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_facturation_adresse">
                                                            Adresse
                                                        </label>
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name="comp_facturation_adresse"
                                                            id="comp_facturation_adresse"
                                                            value={
                                                                data.comp_facturation_adresse
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_facturation_adresse",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Adresse de facturation"
                                                        ></textarea>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_facturation_code_postal">
                                                            Code postal
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.comp_facturation_code_postal
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="comp_facturation_code_postal"
                                                            id="comp_facturation_code_postal"
                                                            placeholder={
                                                                "Code postal du "
                                                            }
                                                            value={
                                                                data.comp_facturation_code_postal
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_facturation_code_postal",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_facturation_code_postal && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_facturation_code_postal
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_type">
                                                            Pays{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="comp_facturation_pays"
                                                            name="comp_facturation_pays"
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
                                                                typesCompte
                                                            }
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
                                                                        Pays non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_facturation_pays",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_facturation_ville">
                                                            Ville
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.comp_facturation_ville
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="comp_facturation_ville"
                                                            id="comp_facturation_ville"
                                                            placeholder={
                                                                "Ville"
                                                            }
                                                            value={
                                                                data.comp_facturation_ville
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_facturation_ville",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.comp_facturation_ville && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.comp_facturation_ville
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="comp_description">
                                                            Description
                                                        </label>
                                                        {/* <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        /> */}
                                                        <textarea
                                                            id="comp_description"
                                                            name="comp_description"
                                                            className="input-brand-sm form-control br-xs"
                                                            cols="30"
                                                            rows="4"
                                                            placeholder={`Description du`}
                                                            value={
                                                                data.comp_description ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_description",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />
                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_secteur_activite">
                                                            Format numérique{" "}
                                                            {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                        </label>
                                                        <Select
                                                            id="comp_secteur_activite"
                                                            name="comp_secteur_activite"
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
                                                            // options={
                                                            //     typesCompte
                                                            // }
                                                            // defaultValue={
                                                            //     typesCompte[0]
                                                            // }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Format numérique"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Timezone
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_secteur_activite",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_secteur_activite">
                                                            Format date{" "}
                                                            {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                        </label>
                                                        <Select
                                                            id="comp_secteur_activite"
                                                            name="comp_secteur_activite"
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
                                                            // options={
                                                            //     typesCompte
                                                            // }
                                                            // defaultValue={
                                                            //     typesCompte[0]
                                                            // }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Format date"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Timezone
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_secteur_activite",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="comp_secteur_activite">
                                                            Fuseau horaire{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="comp_secteur_activite"
                                                            name="comp_secteur_activite"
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
                                                                timezones
                                                            }
                                                            // defaultValue={
                                                            //     timezones.filter(t => company.get_timezone_relation ? t.value === company.get_timezone_relation?.id : t.tz_default === 1)
                                                            // }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Fuseau horaire"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Timezone
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "comp_secteur_activite",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="cust-card-footer p-sticky for-p-sticky">
                                            <span className="rounded__design__left"></span>
                                            <span className="rounded__design__right"></span>

                                            <div className="col-lg-12 p-0-forced">
                                                <button
                                                    disabled={
                                                        !isDirty | processing
                                                    }
                                                    type="submit"
                                                    className="btn btn-brand-xs btn-br-xs"
                                                >
                                                    {processing
                                                        ? "Enregistrement..."
                                                        : "Enregister"}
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
                    </div>
                </Container>
            </section>
        </>
    );
};

EntreprisePreferencesPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdEntreprisePreferences}
        />
    </SiteLayout>
);

export default EntreprisePreferencesPage;
