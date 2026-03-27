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
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import Select from "react-select";
import { screenLoaderFadeOutAnimation, handleGoBack, capitalize, lowercasing, scrollToTop } from "@/Helpers/Helpers";
import ContactRow from "@/Components/Compte/Contact/ContactRow";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Modifier compte ";
const subTitle = "Ajouter un compte";
const page = "compte";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdComptes = [
    {
        text: "GRC",
    },
    {
        text: "Accounts",
        link: "grc.comptes.index",
    },
];

const ComptesEditPage = ({ auth }) => {
    const title = usePage().props.title;
    const compte = usePage().props.compte;
    const flash = usePage().props.flash;
    const dataGroupes = usePage().props.groupes;
    const nomRef = useRef();

    const [isProfessionalAccount, setProfessionalAccount] = useState(
        Boolean(compte.compte_professionnel)
    );

    const [isDeliveryAddressSameAsBilling, setIsDeliveryAddressSameAsBilling] =
        useState(Boolean(compte.compte_adresse_facturation_livraison_same));

    const [groupes, setGroupes] = useState(
        dataGroupes.map(({id, groupe_nom}, index) => ({
            // index,
            id,
            value: id,
            label: groupe_nom,
        }))
    );
    const [contacts, setContacts] = useState(
        compte.get_contacts_relation.map(
            (
                {
                    id,
                    contact_civilite,
                    contact_nom,
                    contact_prenom,
                    contact_mail,
                    contact_fonction,
                    contact_mobile,
                    contact_fixe,
                    contact_principal,
                },
                index
            ) => ({
                contact_id: id,
                contact_civilite,
                contact_nom,
                contact_prenom,
                contact_mail,
                contact_fonction,
                contact_mobile,
                contact_fixe,
                contact_principal,
            })
        )
    );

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
        nomRef.current.focus();
        screenLoaderFadeOutAnimation();
        scrollToTop();
    }, []);


    // const initialData = {
    //     compte_type: typesCompte[0].value,
    //     compte_professionnel: isProfessionalAccount,

	// 	compte_nom: "",
	// 	compte_prenom: "",
	// 	compte_reference: "",

	// 	compte_groupe_sanguin: "",

	// 	compte_groupe: "",



    //     compte_portable: "",
    //     compte_fixe: "",
    //     compte_fax: "",

    //     compte_mail: "",
    //     compte_siteweb: "",
    //     compte_secteur_activite_id: "",
    //     compte_taille: "",

    //     contacts: contacts,

    //     compte_adresse_facturation_livraison_same: isDeliveryAddressSameAsBilling,

    //     compte_facturation_adresse: "",
    //     compte_facturation_code_postal: "",
    //     compte_facturation_pays: "",
    //     compte_facturation_ville: "",

    //     compte_livraison_adresse: "",
    //     compte_livraison_code_postal: "",
    //     compte_livraison_pays: "",
    //     compte_livraison_ville: "",
    // };


    const { data, setData, put, processing, errors, hasErrors, isDirty } = useForm({
        id: compte.id,
        compte_type: typesCompte.filter(t => t.value === compte.compte_type)[0].value,
        compte_professionnel: isProfessionalAccount,

		compte_nom: compte.compte_nom,
		compte_prenom: compte.compte_prenom,
		compte_reference: "",

		compte_groupe_sanguin: compte.compte_groupe_sanguin,

		compte_groupe: compte.groupe_id,



        compte_portable: compte.compte_portable,
        compte_fixe: compte.compte_fixe,
        compte_fax: compte.compte_fax,

        compte_mail: compte.compte_mail,
        compte_siteweb: compte.compte_siteweb,
        compte_secteur_activite_id: "",
        compte_taille: "",

        contacts,

        compte_adresse_facturation_livraison_same: isDeliveryAddressSameAsBilling,

        compte_facturation_adresse: compte.compte_facturation_adresse,
        compte_facturation_code_postal: compte.compte_facturation_code_postal,
        compte_facturation_pays: compte.compte_facturation_pays,
        compte_facturation_ville: compte.compte_facturation_ville,

        compte_livraison_adresse: compte.compte_livraison_adresse,
        compte_livraison_code_postal: compte.compte_livraison_code_postal,
        compte_livraison_pays: compte.compte_livraison_pays,
        compte_livraison_ville: compte.compte_livraison_ville,
    });

    useEffect(() => {
        setData('compte_professionnel', isProfessionalAccount);
    }, [isProfessionalAccount]);

    useEffect(() => {
        setData('compte_adresse_facturation_livraison_same', isDeliveryAddressSameAsBilling);
    }, [isDeliveryAddressSameAsBilling]);

    useEffect(() => {
        setData('contacts', contacts);
    }, [contacts]);

    // console.log("Contacts out useEffect: ", data.contacts);
    const handleUpdateCompte = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        // console.log(data);
        put(route("grc.comptes.update"), {
            preserveScroll: true
        });

        // console.log(hasErrors, errors);
        // if(hasErrors){
        //     console.log(errors["contacts.0.contact_prenom"]);
        //     flash.error = "There are errors, check inputs";

        // }
    };

    const handleAnnulerAjoutCompte = (e) => {
        e.preventDefault();
        // alert(window.location.history());
    };

    const handleChangeCompteType = (e) => {
        // setData("compte_type_label", e.label);
        setData("compte_type", e.value);
        // console.log(e);
    }

    const handleChangeCompteGroupe = (e) => {
        // setData("compte_type_label", e.label);
        setData("compte_groupe", e.value);
        // console.log(e);
    }

    const handleChangeProfessionalAccount = (e) => {
        setProfessionalAccount(
            (
                isProfessionalAccount
            ) =>
                !isProfessionalAccount
        );
    }

    const handleDeliveryAdressSameAsBilling = (e) => {
        setIsDeliveryAddressSameAsBilling(
            (
                isDeliveryAddressSameAsBilling
            ) =>
                !isDeliveryAddressSameAsBilling
        );
    }

    const handleAddContact = (e) => {
        e.preventDefault();

        let newContactAdded = {
            contact_id: "",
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

    // const handleChangeCompteInputs = (e) => {
    //     e.preventDefault();

    //     const name = e.target.name;
    //     setData(name, e.currentTarget.value);
    // }

    const handleChangeContactInputs = (e, index) => {
        // console.log(contacts);

        const name = e.target.name;

        const updatedContactsArray = [...contacts];
        // newContactsArray[index][name] = name === 'contact_civilite' ? e.value : e.currentTarget.value;
        updatedContactsArray[index][name] = e.currentTarget.value;
        setContacts(updatedContactsArray);


        // console.log("Event ok in fctn");
    }

    const handleChangeContactCivilite = (e, index) => {
        const updatedContactsArray = [...contacts];
        updatedContactsArray[index].contact_civilite = e.value;
        setContacts(updatedContactsArray);
    }

    const handleRemoveContactRow = (e, index) => {
        e.preventDefault();
        const newContactsArray = [...contacts];
        newContactsArray.splice(index, 1);
        setContacts(newContactsArray);
    }

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateCompte}>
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

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_type">
                                                                Type de compte{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="compte_type"
                                                                name="compte_type"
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
                                                                defaultValue={
                                                                    typesCompte.filter(t => t.value === compte.compte_type)
                                                                }
                                                                // isClearable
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
                                                                // isMulti={allowedMultiCategorie}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="form-group d-flex align-items-center">
                                                        <label className="switch">
                                                            <input
                                                                id="compte_professionnel"
                                                                name="compte_professionnel"
                                                                type="checkbox"
                                                                checked={
                                                                    data.compte_professionnel
                                                                }
                                                                onChange={
                                                                    handleChangeProfessionalAccount
                                                                }
                                                            />
                                                            <span className="slider round icon-check3"></span>
                                                        </label>
                                                        <label
                                                            className="lbl-brand mb-0 ms-10px"
                                                            htmlFor="compte_professionnel"
                                                        >
                                                            Compte professionnel
                                                        </label>
                                                    </div>
                                                </div>
                                                <hr />

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            isProfessionalAccount
                                                                ? "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                                : "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="compte_nom">
                                                                Nom{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                id="compte_nom"
                                                                name="compte_nom"
                                                                ref={nomRef}
                                                                className={
                                                                    errors.compte_nom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Le nom du compte " +
                                                                    capitalize(
                                                                        data.compte_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.compte_nom || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_nom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.compte_nom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.compte_nom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    {!isProfessionalAccount && (
                                                        <div className="col-md-6 col-sm-6 p-0">
                                                            <div className="form-group">
                                                                <label htmlFor="compte_prenom">
                                                                    Pr&eacute;nom{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    id="compte_prenom"
                                                                    name="compte_prenom"
                                                                    className={
                                                                        errors.compte_prenom
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    placeholder={
                                                                        "Le prénom du compte " +
                                                                        capitalize(
                                                                            data.compte_type
                                                                        )
                                                                    }
                                                                    value={
                                                                        data.compte_prenom || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_prenom",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                {errors.compte_prenom && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.compte_prenom
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_reference">
                                                                Référence{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="compte_reference"
                                                                name="compte_reference"
                                                                // ref={nomRef}
                                                                value={
                                                                    data.compte_reference || ""
                                                                }
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_reference",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            <button
                                                                onClick={() =>
                                                                    console.log(
                                                                        "Click on btn setting in adding account"
                                                                    )
                                                                }
                                                                className="compte_reference__btn"
                                                            >
                                                                Paramétrer la
                                                                numérotation des
                                                                comptes
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {isProfessionalAccount && (
                                                    <>
                                                        <div className="form-row d-flex">
                                                            <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                                <div className="form-group">
                                                                    <label htmlFor="compte_rc">
                                                                        RC{" "}
                                                                        {/* <span className="__ast">
                                                                            *
                                                                        </span> */}
                                                                    </label>
                                                                    <input
                                                                        id="compte_rc"
                                                                        name="compte_rc"
                                                                        // ref={nomRef}
                                                                        className="input-brand-sm form-control br-xs"
                                                                        type="text"
                                                                        placeholder="Le RC"
                                                                        value={
                                                                            data.compte_rc || ""
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "compte_rc",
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
                                                            <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                                <div className="form-group">
                                                                    <label htmlFor="compte_ice">
                                                                        ICE{" "}
                                                                        {/* <span className="__ast">
                                                                            *
                                                                        </span> */}
                                                                    </label>
                                                                    <input
                                                                        // ref={nomRef}
                                                                        id="compte_ice"
                                                                        name="compte_ice"
                                                                        className="input-brand-sm form-control br-xs"
                                                                        type="text"
                                                                        placeholder={
                                                                            "Le ICE"
                                                                        }
                                                                        value={
                                                                            data.compte_ice || ""
                                                                        }
                                                                        onChange={(
                                                                            e
                                                                        ) =>
                                                                            setData(
                                                                                "compte_ice",
                                                                                e
                                                                                    .currentTarget
                                                                                    .value
                                                                            )
                                                                        }
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}

                                                {!isProfessionalAccount && (
                                                    <div className="form-row d-flex align-items-baseline">
                                                        <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                            <div className="form-group">
                                                                <label htmlFor="compte_genre">
                                                                    Genre{" "}
                                                                </label>
                                                                <Select
                                                                    id="compte_genre"
                                                                    name="compte_genre"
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
                                                                    // ref={selectFournisseursInputRef}
                                                                    options={
                                                                        genresCompte
                                                                    }
                                                                    defaultValue={
                                                                        genresCompte.filter(g => g.value === compte.compte_genre)
                                                                    }
                                                                    // isClearable
                                                                    isSearchable
                                                                    placeholder="S&eacute;lectionner
                                                                    le genre"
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
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_genre",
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

                                                        <div className="col-md-6 col-sm-6 p-0 d-flex flex-column">
                                                            <label
                                                                className=""
                                                                htmlFor=""
                                                            >
                                                                Date de
                                                                naissance
                                                            </label>
                                                            <div
                                                                id="birthday"
                                                                className="date-ctn d-flex"
                                                                style={{
                                                                    display:
                                                                        "flex",
                                                                }}
                                                            >
                                                                <input
                                                                    required=""
                                                                    type="text"
                                                                    id="birthday_day"
                                                                    name="birthday_day"
                                                                    className="input-brand-sm form-control br-xs"
                                                                    placeholder="Jour"
                                                                    aria-label="12 dernieres chiffres"
                                                                    aria-describedby="basic-addon1"
                                                                />
                                                                <select
                                                                    required=""
                                                                    className="custom-select input-brand-sm form-control br-xs"
                                                                    id="birthday_month"
                                                                    name="birthday_month"
                                                                    style={{
                                                                        margin: "0 8px",
                                                                    }}
                                                                >
                                                                    <option value="dfdf">
                                                                        Mois
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Janvier
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Février
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Mars
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Avril
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Mai
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Juin
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Juillet
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Aout
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Septembre
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Octobre
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Novembre
                                                                    </option>
                                                                    <option value="monthTxt">
                                                                        Décembre
                                                                    </option>
                                                                </select>
                                                                <input
                                                                    required=""
                                                                    type="text"
                                                                    id="birthday_year"
                                                                    name="birthday_year"
                                                                    className="input-brand-sm form-control br-xs"
                                                                    placeholder="Année"
                                                                    aria-label="12 dernieres chiffres"
                                                                    aria-describedby="basic-addon1"
                                                                />
                                                            </div>
                                                            <div id="error-birthday-ctn"></div>
                                                        </div>
                                                    </div>
                                                )}

                                                <div className="form-row d-flex align-items-baseline">
                                                    {!isProfessionalAccount && (
                                                        <div
                                                            className={
                                                                "col-md-6 col-sm-6 col-xs-12 p-0 me-10px"
                                                            }
                                                        >
                                                            <div className="form-group">
                                                                <label htmlFor="compte_groupe_sanguin">
                                                                    Groupe
                                                                    sanguin
                                                                </label>
                                                                <Select
                                                                    id="compte_groupe_sanguin"
                                                                    name="compte_groupe_sanguin"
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
                                                                    defaultValue={
                                                                        groupesSanguinCompte.filter(gs => gs.value === compte.compte_groupe_sanguin)
                                                                    }
                                                                    // isClearable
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
                                                                            "compte_groupe_sanguin",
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
                                                            <label htmlFor="compte_groupe">
                                                                Groupes de
                                                                compte
                                                            </label>
                                                            <Select
                                                                id="compte_groupe"
                                                                name="compte_groupe"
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
                                                                    groupes
                                                                }
                                                                defaultValue={
                                                                    groupes.filter(
                                                                        g =>
                                                                            g.id === compte.get_group_relation?.id
                                                                    )
                                                                }
                                                                // isClearable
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
                                                                                href={route("parametres.comptes.groupes.create")}
                                                                            >
                                                                                Ajouter
                                                                            </Link>
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_groupe",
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
                                                {/* {compte.get_group_relation.id} */}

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

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_portable">
                                                                Portable
                                                            </label>
                                                            <input
                                                                name="compte_portable"
                                                                id="compte_portable"
                                                                className={
                                                                    errors.compte_portable
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "Mobile du " +
                                                                    lowercasing(
                                                                        data.compte_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.compte_portable || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_portable",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.compte_portable && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.compte_portable
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_fixe">
                                                                Fixe
                                                            </label>
                                                            <input
                                                                name="compte_fixe"
                                                                id="compte_fixe"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder={
                                                                    "Fixe du " +
                                                                    lowercasing(
                                                                        data.compte_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.compte_fixe || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_fixe",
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
                                                                name="compte_fax"
                                                                id="compte_fax"
                                                                placeholder={
                                                                    "Fax du " +
                                                                    lowercasing(
                                                                        data.compte_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.compte_fax || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_fax",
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
                                                                    errors.compte_mail
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="compte_mail"
                                                                id="compte_mail"
                                                                placeholder={
                                                                    "Email du " +
                                                                    lowercasing(
                                                                        data.compte_type
                                                                    )
                                                                }
                                                                value={
                                                                    data.compte_mail || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_mail",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.compte_mail && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.compte_mail
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="compte_siteweb">
                                                                Site web
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.compte_siteweb
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="compte_siteweb"
                                                                id="compte_siteweb"
                                                                placeholder={
                                                                    "ex: https://domaine.com"
                                                                }
                                                                value={
                                                                    data.compte_siteweb || ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_siteweb",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.compte_siteweb && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.compte_siteweb
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            isProfessionalAccount
                                                                ? "col-md-6 col-sm-6 p-0 me-10px"
                                                                : "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="compte_secteur_activite">
                                                                Secteur
                                                                d'activité{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <Select
                                                                id="compte_secteur_activite"
                                                                name="compte_secteur_activite"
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
                                                                            Type
                                                                            de
                                                                            compte
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "compte_secteur_activite",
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
                                                    {isProfessionalAccount && (
                                                        <div className="col-md-6 col-sm-6 p-0">
                                                            <div className="form-group">
                                                                <label htmlFor="compte_taille">
                                                                    Taille{" "}
                                                                    {/* <span className="__ast">
                                                                        *
                                                                    </span> */}
                                                                </label>
                                                                <Select
                                                                    id="compte_taille"
                                                                    name="compte_taille"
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
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_taille",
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
                                                    )}
                                                </div>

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
                                            </div>
                                            {/* <div className="col-md-4" style={{ border: "1px solid red" }}>There we go with some test</div> */}
                                        </div>

                                        <div className="col-md-12 p-0">
                                            <hr />
                                        </div>

                                        <div className="col-md-12 p-0">
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Contacts{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            {data.contacts.length > 0 && (
                                                <div className="table-responsive overflow-x-inherit-forced mb-15px">
                                                    <table className="table contacts__table">
                                                        <thead>
                                                            <tr>
                                                                <th className="contact__civilite__col">
                                                                    Civilité{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </th>
                                                                <th className="contact__nom__col">
                                                                    Nom{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </th>
                                                                <th>
                                                                    Prénom{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </th>
                                                                <th>
                                                                    Fonction
                                                                </th>
                                                                <th>
                                                                    Email{" "}
                                                                    {/* <span className="__ast">
                                                                        *
                                                                    </span> */}
                                                                </th>
                                                                <th>
                                                                    Mobile{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </th>
                                                                <th>Fixe</th>
                                                                <th></th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {data.contacts.map(
                                                                (
                                                                    contact,
                                                                    index
                                                                ) => (
                                                                    // <tr key={index}>
                                                                    // <td>
                                                                    //     <Select
                                                                    //         name="contact_civilite"
                                                                    //         className="custom-select-container"
                                                                    //         classNamePrefix="custom-select"
                                                                    //         classNames={{
                                                                    //             control:
                                                                    //                 (
                                                                    //                     state
                                                                    //                 ) =>
                                                                    //                     state.isFocused
                                                                    //                         ? "is__focused"
                                                                    //                         : "",
                                                                    //         }}
                                                                    //         options={
                                                                    //             civilites
                                                                    //         }
                                                                    //         isSearchable
                                                                    //         placeholder="Civilité"
                                                                    //         loadingMessage={() =>
                                                                    //             "Recherche..."
                                                                    //         }
                                                                    //         noOptionsMessage={() => (
                                                                    //             <>
                                                                    //                 <span>
                                                                    //                     Type
                                                                    //                     de
                                                                    //                     compte
                                                                    //                     non
                                                                    //                     trouvé.
                                                                    //                 </span>{" "}
                                                                    //             </>
                                                                    //         )}
                                                                    //         onChange={(
                                                                    //             e
                                                                    //         ) =>
                                                                    //             setData(
                                                                    //                 "compte_type",
                                                                    //                 e.value
                                                                    //             )
                                                                    //         }
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Nom"
                                                                    //         name="contact_nom"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Prénom"
                                                                    //         name="contact_prenom"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Fonction"
                                                                    //         name="contact_fonction"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Email"
                                                                    //         name="contact_email"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Mobile"
                                                                    //         name="contact_mobile"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <input
                                                                    //         className="input-brand-sm form-control br-xs"
                                                                    //         type="text"
                                                                    //         placeholder="Fixe"
                                                                    //         name="contact_fixe"
                                                                    //     />
                                                                    // </td>
                                                                    // <td>
                                                                    //     <button
                                                                    //         onClick={() => console.log("Test click on delete contact")}
                                                                    //         type="button"
                                                                    //         className="d-flex align-items-center justify-content-center btn__delete_row"
                                                                    //         style={{
                                                                    //             width: "40px",
                                                                    //             height: "40px",
                                                                    //             margin: "0",
                                                                    //             float: "right",
                                                                    //         }}
                                                                    //     >
                                                                    //         <span
                                                                    //             style={{
                                                                    //                 fontWeight:
                                                                    //                     "bolder",
                                                                    //             }}
                                                                    //             className="icon-minus"
                                                                    //         ></span>
                                                                    //     </button>
                                                                    // </td>
                                                                    // </tr>

                                                                    <ContactRow
                                                                        key={
                                                                            index
                                                                        }
                                                                        index={
                                                                            index
                                                                        }
                                                                        id={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .id
                                                                        }
                                                                        civilite={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_civilite
                                                                        }
                                                                        nom={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_nom || ""
                                                                        }
                                                                        prenom={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_prenom  || ""
                                                                        }
                                                                        fonction={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_fonction  || ""
                                                                        }
                                                                        mail={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_mail  || ""
                                                                        }
                                                                        mobile={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_mobile  || ""
                                                                        }
                                                                        fixe={
                                                                            data
                                                                                .contacts[
                                                                                index
                                                                            ]
                                                                                .contact_fixe  || ""
                                                                        }
                                                                        errors={
                                                                            errors
                                                                        }
                                                                        onHandleChangeContactCivilite={
                                                                            handleChangeContactCivilite
                                                                        }
                                                                        onHandleChange={
                                                                            handleChangeContactInputs
                                                                        }
                                                                        onHandleRemoveContactRow={
                                                                            handleRemoveContactRow
                                                                        }
                                                                    />
                                                                )
                                                            )}
                                                        </tbody>
                                                    </table>
                                                </div>
                                            )}
                                            <button
                                                // href={route(
                                                //     "grc.comptes.create"
                                                // )}
                                                onClick={handleAddContact}
                                                type="button"
                                                className="btn btn-brand-xs br-brand add_contact__btn mb-15px"
                                            >
                                                {/* <span className={"icon-avatar"}></span>{" "} */}
                                                Ajouter un contact
                                            </button>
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
                                                Adresse de facturation{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="compte_facturation_adresse">
                                                            Adresse
                                                        </label>
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name="compte_facturation_adresse"
                                                            id="compte_facturation_adresse"
                                                            value={
                                                                data.compte_facturation_adresse || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "compte_facturation_adresse",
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
                                                        <label htmlFor="compte_facturation_code_postal">
                                                            Code postal
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.compte_facturation_code_postal
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="compte_facturation_code_postal"
                                                            id="compte_facturation_code_postal"
                                                            placeholder={
                                                                "Code postal du " +
                                                                lowercasing(
                                                                    data.compte_type
                                                                )
                                                            }
                                                            value={
                                                                data.compte_facturation_code_postal || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "compte_facturation_code_postal",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.compte_facturation_code_postal && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.compte_facturation_code_postal
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="compte_type">
                                                            Pays{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="compte_facturation_pays"
                                                            name="compte_facturation_pays"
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
                                                                    "compte_facturation_pays",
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
                                                        <label htmlFor="compte_facturation_ville">
                                                            Ville
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.compte_facturation_ville
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="compte_facturation_ville"
                                                            id="compte_facturation_ville"
                                                            placeholder={
                                                                "Ville"
                                                            }
                                                            value={
                                                                data.compte_facturation_ville || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "compte_facturation_ville",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.compte_facturation_ville && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.compte_facturation_ville
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id="compte_adresse_facturation_livraison_same"
                                                            name="compte_adresse_facturation_livraison_same"
                                                            type="checkbox"
                                                            checked={
                                                                data.compte_adresse_facturation_livraison_same
                                                            }
                                                            onChange={
                                                                handleDeliveryAdressSameAsBilling
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="lbl-brand mb-0 ms-10px"
                                                        htmlFor="compte_adresse_facturation_livraison_same"
                                                    >
                                                        L'adresse de livraison
                                                        est la même que celle de
                                                        facturation
                                                    </label>
                                                </div>
                                            </div>
                                        </div>

                                        {!isDeliveryAddressSameAsBilling && (
                                            <>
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
                                                        Adresse de livraison{" "}
                                                        {/* <span className="__ast">*</span> */}
                                                    </h5>
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                            <div className="form-group">
                                                                <label htmlFor="compte_livraison_adresse">
                                                                    Adresse
                                                                </label>
                                                                <textarea
                                                                    className="input-brand-sm form-control br-xs"
                                                                    name="compte_livraison_adresse"
                                                                    id="compte_livraison_adresse"
                                                                    value={
                                                                        data.compte_livraison_adresse || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_livraison_adresse",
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
                                                                <label htmlFor="compte_livraison_code_postal">
                                                                    Code postal
                                                                </label>
                                                                <input
                                                                    className={
                                                                        errors.compte_livraison_code_postal
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    name="compte_livraison_code_postal"
                                                                    id="compte_livraison_code_postal"
                                                                    placeholder={
                                                                        "Code postal du " +
                                                                        lowercasing(
                                                                            data.compte_type
                                                                        )
                                                                    }
                                                                    value={
                                                                        data.compte_livraison_code_postal || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_livraison_code_postal",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                {errors.compte_livraison_code_postal && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.compte_livraison_code_postal
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                            <div className="form-group">
                                                                <label htmlFor="compte_type">
                                                                    Pays{" "}
                                                                    {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                                </label>
                                                                <Select
                                                                    id="compte_livraison_pays"
                                                                    name="compte_livraison_pays"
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
                                                                            "compte_livraison_pays",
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
                                                                <label htmlFor="compte_livraison_ville">
                                                                    Ville
                                                                </label>
                                                                <input
                                                                    className={
                                                                        errors.compte_livraison_ville
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    name="compte_livraison_ville"
                                                                    id="compte_livraison_ville"
                                                                    placeholder={
                                                                        "Ville"
                                                                    }
                                                                    value={
                                                                        data.compte_livraison_ville || ""
                                                                    }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "compte_livraison_ville",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                />
                                                                {errors.compte_livraison_ville && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.compte_livraison_ville
                                                                        }
                                                                    </span>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </>
                                        )}

                                        <div className="cust-card-footer p-sticky for-p-sticky">
                                            <span className="rounded__design__left"></span>
                                            <span className="rounded__design__right"></span>

                                            <div className="col-lg-12 p-0-forced">
                                                <button
                                                    disabled={!isDirty || processing}
                                                    type="submit"
                                                    className="btn btn-brand-xs btn-br-xs"
                                                >
                                                    {processing
                                                        ? "Modification..."
                                                        : "Modifier " +
                                                          lowercasing(
                                                              data.compte_type
                                                          )}
                                                </button>
                                                <Link
                                                    preserveScroll
                                                    onClick={
                                                        handleAnnulerAjoutCompte
                                                    }
                                                    className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-7px"
                                                    as="button"
                                                    style={{ margin: "inherit", marginLeft: "7px" }}
                                                >
                                                    Annuler
                                                </Link>
                                            </div>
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

ComptesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdComptes} />
    </SiteLayout>
);

export default ComptesEditPage;
