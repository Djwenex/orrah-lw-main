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
    showDateNaissance,
} from "@/Helpers/Helpers";
import ContactRow from "@/Components/Compte/Contact/ContactRow";
import Container from "@/Components/Main/Container";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";
import MembreFamilleRow from "@/Components/Mineur/MembreFamilleRow";
// import NoProductAlert from "./Partials/NoProductAlert";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";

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

const breadcrumdPV = [
    {
        text: "Dossiers",
        link: "plaintes.index",
    },
    {
        text: "Procès verbaux",
        // link: "plaignants.index",
    },
];

const ProcesVerbauxDresserPage = () => {
    const { t } = useLaravelReactI18n();
    const flash = usePage().props.flash;
    const title = usePage().props.title;
    const auth = usePage().props.auth;
    const plainte = usePage().props.plainte;
    const dataProfessions = usePage().props.professions;

    const [startDate, setStartDate] = useState(null);

    const dataPays = usePage().props.pays;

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

    const [professions, setProfessions] = useState(
        dataProfessions
            // .filter((ee) => ee.ee_quand === "end")
            .map(({ id, profession }, index) => ({
                index,
                id,
                value: id,
                label: profession,
            }))
    );

    const numerotationsPV = usePage().props.numerotationsPV;

    const [numerotation, setNumerotation] = useState(
        numerotationsPV.filter((n) => n.n_entite === "proces")[0]
    );

    useEffect(() => {
        setNumerotation(
            numerotationsPV.filter((n) => n.n_entite === "proces")[0]
        );
    }, [numerotationsPV]);

    useEffect(() => {
        setData("c_date_naiss", showDateNaissance(startDate));
    }, [startDate]);

    // const dataGroupes = usePage().props.groupes;

    // const dataCollaborateurs = usePage().props.collaborateurs;
    // const dataRoles = usePage().props.roles;

    // const numerotationsPlaignants = usePage().props.numerotationsPlaignants;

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

    // const [groupes, setGroupes] = useState(
    //     dataGroupes.map(({ id, groupe_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: groupe_nom,
    //     }))
    // );

    // const [collaborateurs, setCollaborateurs] = useState(
    //     dataCollaborateurs.map(
    //         ({ id, name, user_nom, user_prenom }, index) => ({
    //             index,
    //             id: id,
    //             value: id,
    //             label: `${user_nom} ${user_prenom}`,
    //         })
    //     )
    // );

    // const [roles, setRoles] = useState(
    //     dataRoles.map(({ id, role_designation }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: role_designation,
    //     }))
    // );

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

    // const [numerotation, setNumerotation] = useState(
    //     numerotationsPlaignants.filter((n) => n.n_entite === "plaignant")[0]
    // );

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

    const matrimonials = [
        {
            id: 1,
            value: "celibataire",
            label: "Célibataire",
        },
        {
            id: 2,
            value: "marie",
            label: "Marié",
        },
        {
            id: 3,
            value: "divorce",
            label: "Divorcé",
        },
        {
            id: 3,
            value: "veuf",
            label: "Veuf",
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
        // nomRef.current.focus();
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
        scrollToTop();
    }, []);

    const initialData = {
        dossier_id: plainte.id,

        opj_nom: auth.user.user_nom,
        opj_prenom: auth.user.user_prenom,
        opj_nif: "",
        opj_cin: "",

        ass_nom: "",
        ass_nif: "",
        ass_cin: "",

        pv_vu_const: "",
        pv_vu_art_8_9: "",
        pv_vu_conv: "",
        pv_etant: "",
        pv_agissant: "",
        pv_audition_de: "",
        pv_declare_en: "",
        pv_reference: showReference(
            numerotation.racine,
            numerotation.separateur,
            numerotation.format_date,
            numerotation.compteur_longueur,
            numerotation.compteur_valeur,
            numerotation.ordre
        ),

        c_nom: plainte.get_plaignant_relation?.fm_nom,
        c_prenom: plainte.get_plaignant_relation?.fm_prenom,
        c_lieu_naiss: "",
        c_date_naiss: showDateNaissance(startDate),
        // vic_date_naiss: showDateNaissance(startDate),
        c_nationalite: plainte.get_plaignant_relation
            ? plainte.get_plaignant_relation.get_nationalite_relation
                ? plainte.get_plaignant_relation.get_nationalite_relation?.id
                : nationalites.filter((p) => p.default === 1)[0].id
            : nationalites.filter((p) => p.default === 1)[0].id,

        c_sexe: plainte.get_plaignant_relation?.fm_genre,
        c_et_matr: "",
        c_nif: "",
        c_cin: "",
        c_tel: plainte.get_plaignant_relation?.fm_mobile,
        c_profession: "",
        c_adresse: plainte.get_plaignant_relation?.fm_adresse,

        pv_faits: "",
        user_id: auth.user.id,
    };

    const { data, setData, post, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    // let numerotation = numerotationsComptes.filter(n => n.n_entite === data.pv_type);

    useEffect(() => {
        setData("pv_professionnel", isProfessionalAccount);
    }, [isProfessionalAccount]);

    const handleDresserProces = (e) => {
        e.preventDefault();
        console.log(data);
        post(route("dossiers.proces-verbaux.store"), {
            preserveScroll: true,
            // wasSuccessful: () => console.log("Seems good so far"),
            // recentlySuccessful: () => console.log("Seems good so far"),
            // onSuccess: () => scrollToTop(),
        });
    };

    const handleAnnulerAjoutCompte = (e) => {
        e.preventDefault();
        // alert(window.location.history());
    };

    // const index = 0;

    const handleChangeCompteType = (e) => {
        // setData("pv_type_label", e.label);
        setData("pv_type", e.value);
        setNumerotation(
            numerotationsComptes.filter((n) => n.n_entite === e.value)[0]
        );
        // setData("pv_reference",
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

    const handleChangeSexe = (value) => {
        // setIncAilleurs(value);
        setData("sexe", value);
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
                        <form onSubmit={handleDresserProces}>
                            <div className="col-lg-12 p-0-forced">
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
                                    </div>

                                    <div className="cust-card-body cust-shadow d-flex flex-column proces__v">
                                        <div className="ctn__test d-flex">
                                            <div className="col-md-8 p-0">
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>
                                                                L'an
                                                            </strong>{" "}
                                                            <u>2024</u>,
                                                        </p>
                                                        <br />
                                                    </div>
                                                </div>
                                                {/* <hr /> */}

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>Le</strong>{" "}
                                                            <u>29/01/2024</u>,
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>A</strong>{" "}
                                                            <u>
                                                                28, Clercine 25,
                                                                Port-au-Prince,
                                                                HAITI
                                                            </u>
                                                            ,
                                                        </p>
                                                    </div>
                                                </div>
                                                <hr />
                                                {/* <br /> */}
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>
                                                                Nous,{" "}
                                                            </strong>{" "}
                                                            <u>
                                                                {`${auth.user.user_nom} ${auth.user.user_prenom}`}
                                                            </u>
                                                            ,
                                                        </p>
                                                    </div>
                                                </div>
                                                {/* <hr /> */}
                                                {/* <br /> */}
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-12 col-sm-12 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>
                                                                Officier de
                                                                Police
                                                                Judiciaire, en
                                                                fonction a la
                                                                Brigade de
                                                                Protection des
                                                                Mineurs de la
                                                                Direction
                                                                Centrale de la
                                                                Police
                                                                Judiciaire,{" "}
                                                                <strong>
                                                                    de matricule
                                                                </strong>{" "}
                                                            </strong>{" "}
                                                            <u>134-456-322-6</u>
                                                            ,{" "}
                                                            <strong>
                                                                et de CIN
                                                            </strong>{" "}
                                                            <u>134-456-322-6</u>
                                                            .
                                                        </p>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_nom">
                                                                Assisté de:{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="ass_nom"
                                                                name="ass_nom"
                                                                className={
                                                                    errors.ass_nom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "ALTIDOR Ronex"
                                                                }
                                                                value={
                                                                    data.ass_nom ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "ass_nom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.ass_nom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.ass_nom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="ass_nif">
                                                                De matricule:{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="ass_nif"
                                                                name="ass_nif"
                                                                className={
                                                                    errors.ass_nif
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "123-456-789-1"
                                                                }
                                                                value={
                                                                    data.ass_nif ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "ass_nif",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.ass_nif && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.ass_nif
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>

                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="ass_cin">
                                                                Et de CIN:{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="ass_cin"
                                                                name="ass_cin"
                                                                className={
                                                                    errors.ass_cin
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                placeholder={
                                                                    "123-456-789-1"
                                                                }
                                                                value={
                                                                    data.ass_cin ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "ass_cin",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.ass_cin && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.ass_cin
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <div className="form-row d-flex">

                                                </div> */}

                                                <br />
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_vu_const">
                                                                Vu la
                                                                constitution
                                                                haitienne de
                                                                1987{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_vu_const"
                                                                id="pv_vu_const"
                                                                value={
                                                                    data.pv_vu_const
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_vu_const",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_vu_const && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_vu_const
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <br /> */}
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_vu_art_8_9">
                                                                Vu les articles
                                                                8 et 9 du code
                                                                d'Instruction
                                                                Criminelle{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_vu_art_8_9"
                                                                id="pv_vu_art_8_9"
                                                                value={
                                                                    data.pv_vu_art_8_9 ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_vu_art_8_9",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_vu_art_8_9 && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_vu_art_8_9
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <br /> */}
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_vu_conv">
                                                                Vu la Convention
                                                                relative aux
                                                                droits de
                                                                l'enfant signée
                                                                et ratifiée par
                                                                Haiti{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_vu_conv"
                                                                id="pv_vu_conv"
                                                                value={
                                                                    data.pv_vu_conv ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_vu_conv",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_vu_conv && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_vu_conv
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <br /> */}
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <p>
                                                            <strong>
                                                                Vu les articles
                                                                30 et 31 de la
                                                                Loi portant
                                                                Création,
                                                                Organisation, et
                                                                Fonctionnement
                                                                de la Police
                                                                Nationale
                                                                d'Haiti.{" "}
                                                            </strong>{" "}
                                                        </p>
                                                    </div>
                                                </div>

                                                <br />
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_etant">
                                                                Etant{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_etant"
                                                                id="pv_etant"
                                                                value={
                                                                    data.pv_etant ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_etant",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_etant && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_etant
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <br />

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_agissant">
                                                                Agissant{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_agissant"
                                                                id="pv_agissant"
                                                                value={
                                                                    data.pv_agissant ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_agissant",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_agissant && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_agissant
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <br />

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_audition_de">
                                                                Procedons a
                                                                l'audition de :{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="pv_audition_de"
                                                                name="pv_audition_de"
                                                                className={
                                                                    errors.pv_audition_de
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.pv_audition_de ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_audition_de",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.pv_audition_de && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_audition_de
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <br />

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_declare_en">
                                                                Qui nous declare
                                                                en :{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_declare_en"
                                                                id="pv_declare_en"
                                                                value={
                                                                    data.pv_declare_en ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_declare_en",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_declare_en && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_declare_en
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <br />
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_nom">
                                                                Nom{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_nom"
                                                                name="c_nom"
                                                                className={
                                                                    errors.c_nom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_nom ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_nom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_nom && (
                                                                <span className="error-msg">
                                                                    {errors.c_nom}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_prenom">
                                                                Prenom{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_prenom"
                                                                name="c_prenom"
                                                                className={
                                                                    errors.c_prenom
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_prenom ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_prenom",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_prenom && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_prenom
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_lieu_naiss">
                                                                Lieu de
                                                                naissance{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_lieu_naiss"
                                                                name="c_lieu_naiss"
                                                                className={
                                                                    errors.c_lieu_naiss
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_lieu_naiss ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_lieu_naiss",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_lieu_naiss && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_lieu_naiss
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
                                                                    errors.c_date_naiss &&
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
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    className={`input-brand-sm br-xs ${
                                                                        errors.c_date_naiss &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-avatar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>

                                                        {/* <div id="error-birthday-ctn"></div> */}
                                                        {errors.c_date_naiss && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.c_date_naiss
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                    >
                                                        <div className="form-group">
                                                            <label
                                                                htmlFor={
                                                                    "c_matrimonial"
                                                                }
                                                            >
                                                                Etat matrimonial{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="c_matrimonial"
                                                                name="c_matrimonial"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) => {
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "";
                                                                    },
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={
                                                                    matrimonials
                                                                }
                                                                // defaultValue={civilites.filter(
                                                                //     (c) =>
                                                                //         c.value ===
                                                                //         civilite
                                                                // )}
                                                                // isMulti
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_matrimonial",
                                                                        e.value
                                                                    )
                                                                }

                                                            />
                                                            {errors.c_matrimonial && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_matrimonial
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
                                                            <label htmlFor="c_nationalite">
                                                                Nationalité
                                                            </label>
                                                            <Select
                                                                id="c_nationalite"
                                                                name="c_nationalite"
                                                                className={`custom-select-container ${
                                                                    errors.c_nationalite &&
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
                                                                            {/* <Link
                                                                                preserveScroll
                                                                                href={route(
                                                                                    "parametres.comptes.groupes.create"
                                                                                )}
                                                                            >
                                                                                Ajouter
                                                                            </Link> */}
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_nationalite",
                                                                        e.value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_nationalite && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_nationalite
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_nif">
                                                                NIF{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_nif"
                                                                name="c_nif"
                                                                className={
                                                                    errors.c_nif
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénif du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_nif ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_nif",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_nif && (
                                                                <span className="error-msg">
                                                                    {errors.c_nif}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_cin">
                                                                CIN{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_cin"
                                                                name="c_cin"
                                                                className={
                                                                    errors.c_cin
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_cin ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_cin",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_cin && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_cin
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                {`Sexe`}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <RadioGroup.Root
                                                                className="RadioGroupRoot"
                                                                defaultValue={
                                                                    data.c_sexe ===
                                                                    "mme"
                                                                        ? "f"
                                                                        : "m"
                                                                }
                                                                aria-label="Sexe d'auteur"
                                                                onValueChange={
                                                                    handleChangeSexe
                                                                }
                                                            >
                                                                <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                    <li
                                                                        key={`aut_s_male_1`}
                                                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="m"
                                                                            id={`aut_s_male_1`}
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className="Label d-flex align-items-center ms-10px"
                                                                            htmlFor={`aut_s_male_1`}
                                                                        >
                                                                            <span className="label__txt">
                                                                                {t(
                                                                                    "Masculin"
                                                                                )}
                                                                            </span>
                                                                        </label>
                                                                    </li>

                                                                    <li
                                                                        key={`aut_s_female_1`}
                                                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="f"
                                                                            id={`aut_s_female_1`}
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className="Label d-flex align-items-center ms-10px"
                                                                            htmlFor={`aut_s_female_1`}
                                                                        >
                                                                            <span className="label__txt">
                                                                                {t(
                                                                                    "Feminin"
                                                                                )}
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                </ul>
                                                            </RadioGroup.Root>
                                                            {errors.c_sexe && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_sexe
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 me-10px"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_tel">
                                                                Tél{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <input
                                                                id="c_tel"
                                                                name="c_tel"
                                                                className={
                                                                    errors.c_tel
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                // placeholder={
                                                                //     "Prénom du plaignant"
                                                                // }
                                                                value={
                                                                    data.c_tel ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_tel",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.c_tel && (
                                                                <span className="error-msg">
                                                                    {errors.c_tel}
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_profession">
                                                                Profession{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <Select
                                                                id="c_profession"
                                                                name="c_profession"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) => {
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "";
                                                                    },
                                                                }}
                                                                // ref={selectFournisseursInputRef}
                                                                options={
                                                                    professions
                                                                }
                                                                // defaultValue={civilites.filter(
                                                                //     (c) =>
                                                                //         c.value ===
                                                                //         civilite
                                                                // )}
                                                                // isMulti
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Profession
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_profession",
                                                                        e.label
                                                                    )
                                                                }
                                                                // onChange={
                                                                //     handleChangeVictime
                                                                // }
                                                            />
                                                            {errors.c_profession && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_profession
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-6 col-sm-6 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="c_adresse">
                                                                Adresse{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="c_adresse"
                                                                id="c_adresse"
                                                                value={
                                                                    data.c_adresse ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "c_adresse",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="2"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.c_adresse && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.c_adresse
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <hr />
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={
                                                            "col-md-12 col-sm-12 p-0 pe-5px-forced"
                                                        }
                                                    >
                                                        <div className="form-group">
                                                            <label htmlFor="pv_faits">
                                                                Sur les faits :{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <textarea
                                                                className="input-brand-sm form-control br-xs"
                                                                name="pv_faits"
                                                                id="pv_faits"
                                                                value={
                                                                    data.pv_faits ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pv_faits",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                cols="30"
                                                                rows="4"
                                                                // placeholder="Adresse de facturation"
                                                            ></textarea>
                                                            {errors.pv_faits && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.pv_faits
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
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
                                                    ? "Enregistr... en cours..."
                                                    : "Enregistrer procès verbal"}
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

ProcesVerbauxDresserPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdPV} />
    </SiteLayout>
);

export default ProcesVerbauxDresserPage;
