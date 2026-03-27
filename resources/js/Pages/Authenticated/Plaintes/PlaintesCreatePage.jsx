// import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useRef,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";
import Container from "@/Components/Main/Container";

import Select from "react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";

import { useLaravelReactI18n } from "laravel-react-i18n";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    dummyAuthor,
    scrollToTop,
    showDateTime,
    showReference,
} from "@/Helpers/Helpers";
import AuteurPresume from "@/Components/AuteurPresume/AuteurPresume";
import AuteursPresumes from "@/Components/AuteurPresume/AuteursPresumes";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import UpdateAuthorQtyConfirmDialog from "@/Components/Dialogs/UpdateAuthorQtyConfirmDialog";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";
import InlineAlert from "@/Components/Alerts/InlineAlert";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter une plainte";
// const subTitle = "Ajouter un utilisateur";
// const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdPlaintesCreate = [
    {
        text: "Dossiers",
    },
    {
        text: "Plaintes",
        link: "plaintes.index",
    },
    // The latest will be the title page text
];

const PlaintesCreatePage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    const { errors } = usePage().props;
    const dataRoles = usePage().props.roles;
    const dataVictimes = usePage().props.victimes;
    const dataPlaignants = usePage().props.plaignants;
    const dataReferencements = usePage().props.referencements;
    const dataEtatsEmotionnel = usePage().props.etatsEmotionnel;

    const dataProfessions = usePage().props.professions;
    const dataLiens = usePage().props.liens;

    const dataViolencesVBG = usePage().props.violencesVBG;
    const dataViolences = usePage().props.violences;
    const zonePlainteRef = useRef();
    const vbgAutreRef = useRef();
    const vAutreRef = useRef();
    const plaignantInputsRef = useRef(null);

    const numerotationsPlaintes = usePage().props.numerotationsPlaintes;

    const [startDate, setStartDate] = useState(null);
    const [startDateEntretien, setStartDateEntretien] = useState(null);

    const [isPlaignantInputsDisabled, setIsPlaignantInputsDisabled] =
        useState(true);

    const [isDateAnterieure, setIsDateAnterieure] = useState(false);

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // zonePlainteRef.current.focus();
        scrollToTop();
        registerLocale("fr", fr);
    }, []);

    useEffect(() => {
        setData("date_entretien_anterieure", showDateTime(startDateEntretien));
    }, [startDateEntretien]);

    useEffect(() => {
        setData("inc_datetime", showDateTime(startDate));
    }, [startDate]);

    useEffect(() => {
        setData("is_date_anterieure", isDateAnterieure);
    }, [isDateAnterieure]);

    const [isOpen, setIsOpen] = useState(false);
    const [userStatus, setUserStatus] = useState(true);

    const [numerotation, setNumerotation] = useState(
        numerotationsPlaintes.filter((n) => n.n_entite === "plainte")[0]
    );

    useEffect(() => {
        setNumerotation(
            numerotationsPlaintes.filter((n) => n.n_entite === "plainte")[0]
        );
    }, [numerotationsPlaintes]);

    useEffect(() => {
        setData(
            "plt_reference",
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

    // const [roles, setRoles] = useState(
    //     dataRoles.map(({ id, role_designation }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: role_designation,
    //     }))
    // );

    const [victimes, setVictimes] = useState(
        dataVictimes.map(
            (
                {
                    id,
                    vic_nom,
                    vic_prenom,
                    vic_reference,
                    get_responsables_relation_count,
                },
                index
            ) => ({
                index,
                id,
                value: id,
                label: `[${vic_reference}] ${vic_nom} ${vic_prenom} ${
                    get_responsables_relation_count === 0 ? "[PLG]" : ""
                }`,
            })
        )
    );

    const [plaignants, setPlaignants] = useState([]);
    // const [plaignants, setPlaignants] = useState(
    //     dataPlaignants.map(
    //         ({ id, fm_nom, fm_prenom, fm_reference }, index) => ({
    //             index,
    //             id,
    //             value: id,
    //             label: `[${fm_reference}] ${fm_nom} ${fm_prenom}`,
    //         })
    //     )
    // );

    const [vVBG, setVVBG] = useState(
        dataViolencesVBG.map(({ id, vio_nom }, index) => ({
            index,
            id,
            value: id,
            label: vio_nom,
        }))
    );

    const [vios, setVios] = useState(
        dataViolences.map(({ id, vio_nom }, index) => ({
            index,
            id,
            value: id,
            label: vio_nom,
        }))
    );
    const [referencements, setReferencements] = useState(
        dataReferencements.map(({ id, r_designation }, index) => ({
            index,
            id,
            value: id,
            label: r_designation,
        }))
    );

    const [eEStart, setEEStart] = useState(
        dataEtatsEmotionnel
            .filter((ee) => ee.ee_quand === "start")
            .map(({ id, ee_designation }, index) => ({
                index,
                id,
                value: id,
                label: ee_designation,
            }))
    );

    const [eEEnd, setEEEnd] = useState(
        dataEtatsEmotionnel
            .filter((ee) => ee.ee_quand === "end")
            .map(({ id, ee_designation }, index) => ({
                index,
                id,
                value: id,
                label: ee_designation,
            }))
    );

    const [professionsAuteurs, setProfessionsAuteurs] = useState(
        dataProfessions
            // .filter((ee) => ee.ee_quand === "end")
            .map(({ id, profession }, index) => ({
                index,
                id,
                value: id,
                label: profession,
            }))
    );

    const [liensAuteur, setLiensAuteur] = useState(
        dataLiens
            // .filter((ee) => ee.ee_quand === "end")
            .map(({ id, lien }, index) => ({
                index,
                id,
                value: id,
                label: lien,
            }))
    );

    const civilites = [
        {
            id: "m",
            value: "m",
            label: "M",
        },
        {
            id: "mme",
            value: "mme",
            label: "Mme",
        },
    ];

    const [familyType, setFamilyType] = useState("");
    const [authorNbre, setAuthorNbre] = useState(0);
    const [itemQty, setItemQty] = useState(0);

    const [auteurs, setAuteurs] = useState([]);
    const [eEStartVar, setEEStartVar] = useState([]);
    const [eEEndVar, setEEEndVar] = useState([]);

    const [liens, setLiens] = useState([]);

    const [incAilleurs, setIncAilleurs] = useState("");
    const [precVicVBG, setPrecVicVBG] = useState("");
    const [mesurePrise, setMesurePrise] = useState("");

    const [isHorsVBG, setIsHorsVBG] = useState(false);
    const [isAutreType, setIsAutreType] = useState(false);

    const initialData = {
        victime_id: "",
        plaignant_id: "",
        is_date_anterieure: isDateAnterieure,
        inc_zone: "",
        // inc_datetime: "",
        date_entretien_anterieure: showDateTime(startDateEntretien),
        inc_datetime: showDateTime(startDate),

        plt_reference: showReference(
            numerotation.racine,
            numerotation.separateur,
            numerotation.format_date,
            numerotation.compteur_longueur,
            numerotation.compteur_valeur,
            numerotation.ordre
        ),

        violences_vbg: [],
        violences_vbg_autres: "",
        violences_autres: [],
        violences_autres_pre: "",

        inc_ailleurs: "",
        plt_prec_vic_vbg: "",

        inc_ailleurs_ou: "",
        plt_vic_vbg_type: "",

        plt_mesure_prise: "",
        plt_mesure_parquet: "",
        plt_mesure_autre_service: "",
        plt_mesure_autre: "",

        author_nbre: authorNbre,

        plt_ref_vic: "",
        plt_dispo_trans: "",

        plt_is_hors_vbg: isHorsVBG,
        plt_is_autre_violence: isAutreType,
        is_plaignant_inputs_disabled: isPlaignantInputsDisabled,

        auteurs: auteurs,
        ee_debut: [],
        ee_fin: [],
    };

    const { data, setData, post, processing, hasErrors, isDirty } =
        useForm(initialData);

    const handleAddPlainte = (e) => {
        e.preventDefault();
        post(route("plaintes.store"), {
            preserveScroll: true,
        });
        console.log(data);
    };

    const handleToggleDateAnterieure = (e) => {
        setIsDateAnterieure((isDateAnterieure) => !isDateAnterieure);
    };

    const handleShowModalOnChangeAuthorNbre = (nbre) => {
        if (nbre !== 0) {
            setIsOpen(true);
            setItemQty(parseInt(nbre));
        }
    };

    const handleChangeNbreAuthor = (nbre) => {
        // e.preventDefault();
        if (nbre !== "unknown") {
            let parseNbre = parseInt(nbre);
            setAuthorNbre(parseNbre);
        } else {
            setAuthorNbre("unknown");
        }
        // closeModal();
    };

    // const handleChangeFamilyType = (familyType) => {
    //     setFamilyType(familyType);
    // };

    const handleChangeIncAilleurs = (value) => {
        setIncAilleurs(value);
    };

    const handleChangePrecVicVBG = (value) => {
        setPrecVicVBG(value);
    };

    const handleChangeMesurePrise = (value) => {
        setMesurePrise(value);
    };

    useEffect(() => {
        setData("inc_ailleurs", incAilleurs);
    }, [incAilleurs]);

    useEffect(() => {
        setData("plt_prec_vic_vbg", precVicVBG);
    }, [precVicVBG]);

    useEffect(() => {
        setData("plt_mesure_prise", mesurePrise);
    }, [mesurePrise]);

    useEffect(() => {
        setData("plt_is_hors_vbg", isHorsVBG);
        isHorsVBG && vbgAutreRef.current.focus();
    }, [isHorsVBG]);

    useEffect(() => {
        setData("plt_is_autre_violence", isAutreType);
        isAutreType && vAutreRef.current.focus();
    }, [isAutreType]);

    useEffect(() => {
        setData("is_plaignant_inputs_disabled", isPlaignantInputsDisabled);
    }, [isPlaignantInputsDisabled]);

    const handleAddAuthor = (e) => {
        e.preventDefault();

        let newAuthorAdded = dummyAuthor();

        const newAuthorsArray = [...auteurs];
        newAuthorsArray.push(newAuthorAdded);
        setAuteurs(newAuthorsArray);
    };

    useEffect(() => {
        if (authorNbre > 0) {
            let freshAuthorsArray = [];
            for (let i = 0; i < authorNbre; i++) {
                freshAuthorsArray.push(dummyAuthor());
            }

            setAuteurs(freshAuthorsArray);
        } else if (authorNbre === 0) {
            setAuteurs([]);
        } else {
            setAuteurs([dummyAuthor()]);
        }
        setData("author_nbre", authorNbre);
    }, [authorNbre]);

    useEffect(() => {
        setData("auteurs", auteurs);
        console.log("Auteurs", auteurs);
        let sctAuteurs = document.querySelectorAll(".sct__item__ctn");
        sctAuteurs.forEach((sct) => {
            sct.classList.remove("row__deleting");
        });
    }, [auteurs]);

    const handleChangeAuthorInputs = (e, index) => {
        console.log(e);
        const name = e.target.name;
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index][name] = e.currentTarget.value;
        setAuteurs(newAuthorsArray);
    };

    const handleChangeRespStatus = (e, index) => {
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].fm_responsable = Boolean(e.target.checked);
        setAuteurs(newAuthorsArray);
    };

    const handleChangeAuthorAge = (age, index) => {
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_age = age;
        setAuteurs(newAuthorsArray);
    };

    const handleChangeAuthorSexe = (sexe, index) => {
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_sexe = sexe;
        setAuteurs(newAuthorsArray);
    };

    const handleChangePrincipaleProfession = (e, index) => {
        // console.log(e, index);

        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_profession_principale = e.value;
        setAuteurs(newAuthorsArray);
    };

    const handleChangePrincipaleProfessionUnknown = (e, index) => {
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_profession_principale_inconnue = Boolean(
            e.target.checked
        );
        setAuteurs(newAuthorsArray);
    };

    const handleChangeLiensAuteurVictime = (e, index) => {
        // const liensArray = [...e.map(lien => lien.value)];
        // newContactsArray[index].contact_civilite = e.value;
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_lien_auteur_victime = [
            ...e.map((lien) => lien.value),
        ];
        // setLiens(liensArray);
        setAuteurs(newAuthorsArray);
        // console.log("liensArray :", liensArray);
    };

    const handleChangeEEDebut = (e, index) => {
        const liensArray = [...e.map((lien) => lien.value)];
        // newContactsArray[index].contact_civilite = e.value;
        // const newAuthorsArray = [...auteurs];
        // newAuthorsArray[index].ee_debut = [...e.map(lien => lien.value)];
        setLiens(liensArray);
        // setAuteurs(newAuthorsArray);
        // console.log("liensArray :", liensArray);
    };

    useEffect(() => {
        setData("ee_debut", eEStartVar);
    }, [eEStartVar]);

    useEffect(() => {
        setData("ee_debut", eEEndVar);
    }, [eEEndVar]);

    const handleChangeVictime = (e) => {
        // e.preventDefault();
        // console.log(data);
        // plaignantInputsRef.current.select.clearValue();
        // plaignantInputsRef.clearValue();
        setData("plaignant_id", "");
        setData("victime_id", e.value);
        setIsPlaignantInputsDisabled(true);
        // console.log(dataVictimes.filter((p) => p.id === e.value)[0]);

        dataVictimes.filter((p) => p.id === e.value)[0]
            .get_responsables_relation_count > 0
            ? [
                  setPlaignants(
                      dataVictimes
                          .filter((p) => p.id === e.value)[0]
                          .get_responsables_relation.map((plaignant) => ({
                              id: plaignant.id,
                              value: plaignant.id,
                              label: `[${plaignant.fm_plg_reference}] ${plaignant.fm_nom} ${plaignant.fm_prenom}`,
                          }))
                  ),
                  setTimeout(() => {
                      setIsPlaignantInputsDisabled(false);
                  }, 0),
              ]
            : setIsPlaignantInputsDisabled(true);

        // setData("plaignant_id", dataVictimes.filter((p) => p.id === e.value)[0].get_responsables_relation[0].id);
        //           .get_responsables_relation[0].id);
        // console.log("In Victime change: ", data);

        // plaignantInputsRef.clearValue();
    };

    useEffect(() => {
        dataVictimes.filter((p) => p.id === data.victime_id)[0]
            ?.get_responsables_relation_count > 0 &&
            setData(
                "plaignant_id",
                dataVictimes.filter((p) => p.id === data.victime_id)[0]
                    .get_responsables_relation[0].id
            );

        console.log(
            "plaignant_id to set",
            dataVictimes.filter((p) => p.id === data.victime_id)[0]
            // .get_responsables_relation[0].id
        );

        console.log("Vicid:", data.victime_id);
        console.log("Plaignantid:", data.plaignant_id);

        // return () => {
        //     cleanup
        // };
    }, [data.victime_id]);

    const handleChangeLienInconnu = (e, index) => {
        const newAuthorsArray = [...auteurs];
        newAuthorsArray[index].au_lien_inconnu = Boolean(e.target.checked);
        setAuteurs(newAuthorsArray);
    };

    const handleClickNumerotationSetting = (e) => {
        e.preventDefault();
        setIsOpen(true);
    };

    const handleRemoveRow = (e, index) => {
        e.preventDefault();
        document
            .getElementById(`sct__item__${index}`)
            .classList.add("row__deleting");

        const newAuthorsArray = [...auteurs];
        newAuthorsArray.splice(index, 1);

        setTimeout(() => {
            setAuteurs(newAuthorsArray);
        }, 300);
    };

    const handleKeepValue = (sameValue) => {
        // e.preventDefault();
        setAuthorNbre(sameValue);
        closeModal();
    };

    const closeModal = (e = null) => {
        e.preventDefault();
        setIsOpen(false);
    };

    const handleToggleHorsVBG = () => {
        setIsHorsVBG((isHorsVBG) => !isHorsVBG);
    };

    const handleToggleAutreType = () => {
        setIsAutreType((isAutreType) => !isAutreType);
    };

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <UpdateAuthorQtyConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t("Are you sure you want to update ?")}
                    paragraph={
                        "Toutes vos modifications apportees aux champs relatives aux auteurs presumes seront perdues."
                    }
                    buttonText={t("Mettre a jour")}
                    itemQty={itemQty}
                    authorNbre={authorNbre}
                    onHandleConfirmUpdate={handleChangeNbreAuthor}
                    onCloseModal={closeModal}
                    onHandleKeepValue={handleKeepValue}
                />
            )}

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
                        <form onSubmit={handleAddPlainte}>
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
                                    </div>
                                    <div className="cust-card-body cust-shadow d-flex">
                                        <div className="col-md-8 col-sm-12 p-0 pe-10px-forced">
                                            <div className="form-row d-flex align-items-baseline">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 ${
                                                        isPlaignantInputsDisabled
                                                            ? "pe-5px-forced"
                                                            : "me-10px"
                                                    }`}
                                                >
                                                    <div className="form-group">
                                                        <label
                                                            htmlFor={
                                                                "victime_id"
                                                            }
                                                        >
                                                            Victime{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="victime_id"
                                                            name="victime_id"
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
                                                            options={victimes}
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
                                                                        Victime
                                                                        non
                                                                        trouvée.
                                                                    </span>{" "}
                                                                    <Link
                                                                        href={route(
                                                                            "dossiers.victimes.create"
                                                                        )}
                                                                    >
                                                                        Ajouter
                                                                        victime
                                                                    </Link>{" "}
                                                                </>
                                                            )}
                                                            // onChange={(e) =>
                                                            //     setData(
                                                            //         "victime_id",
                                                            //         e.value
                                                            //     )
                                                            // }
                                                            onChange={
                                                                handleChangeVictime
                                                            }
                                                        />
                                                        {errors.victime_id && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.victime_id
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                {!isPlaignantInputsDisabled && (
                                                    <div className="col-md-6 col-sm-6 p-0">
                                                        <div className="form-group">
                                                            <label
                                                                htmlFor={
                                                                    "plaignant_id"
                                                                }
                                                            >
                                                                Plaignant{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                // ref={plaignantInputsRef}
                                                                // ref={c => (plaignantInputsRef=c)}
                                                                // ref={(ref) =>
                                                                //     (plaignantInputsRef =
                                                                //         ref)
                                                                // }
                                                                // setValue={data.plaignant_id}

                                                                // escapeClearsValue={
                                                                //     isPlaignantInputsDisabled
                                                                // }

                                                                isDisabled={
                                                                    isPlaignantInputsDisabled
                                                                }
                                                                id="plaignant_id"
                                                                name="plaignant_id"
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
                                                                options={
                                                                    plaignants
                                                                }
                                                                defaultValue={
                                                                    plaignants[0]
                                                                }
                                                                // defaultValue={civilites.filter(
                                                                //     (c) =>
                                                                //         c.value ===
                                                                //         civilite
                                                                // )}
                                                                // isMulti
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Plaignant
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plaignant_id",
                                                                        e.value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plaignant_id && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plaignant_id
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}

                                                {/* <div
                                                    className={
                                                        "col-md-6 col-sm-6 col-xs-12 p-0"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label
                                                            htmlFor={"user_genre"}
                                                        >
                                                            Victime{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="user_genre"
                                                            name="user_genre"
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
                                                            options={civilites}
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Civilité
                                                                        non
                                                                        trouvée.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "user_genre",
                                                                    e.value
                                                                )
                                                            }
                                                        />
                                                        {errors.user_genre && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.user_genre
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div> */}
                                            </div>

                                            {auth.permissions.includes(
                                                "parametres.dossiers.numerotation.index"
                                            ) && (
                                                <>
                                                    <hr />
                                                    <div className="form-row d-flex">
                                                        <div className="col-md-6 col-sm-6 p-0 pe-5px-forced">
                                                            <div className="form-group">
                                                                <label htmlFor="plt_reference">
                                                                    Référence de
                                                                    la plainte{" "}
                                                                    <span className="__ast">
                                                                        *
                                                                    </span>
                                                                </label>
                                                                <input
                                                                    id="plt_reference"
                                                                    name="plt_reference"
                                                                    // ref={nomRef}
                                                                    value={
                                                                        data.plt_reference
                                                                    }
                                                                    placeholder={`ex: ${initialData.plt_reference}`}
                                                                    className={
                                                                        errors.plt_reference
                                                                            ? "input-brand-sm form-control br-xs input-error"
                                                                            : "input-brand-sm form-control br-xs"
                                                                    }
                                                                    type="text"
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "plt_reference",
                                                                            e
                                                                                .currentTarget
                                                                                .value
                                                                        )
                                                                    }
                                                                    // disabled
                                                                />
                                                                {errors.plt_reference && (
                                                                    <span className="error-msg">
                                                                        {
                                                                            errors.plt_reference
                                                                        }
                                                                    </span>
                                                                )}
                                                                <button
                                                                    type="button"
                                                                    onClick={
                                                                        handleClickNumerotationSetting
                                                                    }
                                                                    className="setting_reference__btn"
                                                                >
                                                                    {`Paramétrer la
                                                                numérotation des plaintes`}
                                                                    {/* {`Paramétrer la
                                                                numérotation de
                                                                ${data.vic_type}`} */}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </>
                                            )}

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id="is_date_anterieure"
                                                            name="is_date_anterieure"
                                                            type="checkbox"
                                                            checked={
                                                                data.is_date_anterieure
                                                            }
                                                            onChange={
                                                                handleToggleDateAnterieure
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="lbl-brand mb-0 ms-10px"
                                                        htmlFor="is_date_anterieure"
                                                    >
                                                        Ajouter une date
                                                        d'entretien antérieure
                                                    </label>
                                                </div>
                                            </div>

                                            {isDateAnterieure && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 pe-5px-forced d-flex flex-column">
                                                        <div className="form-group">
                                                            <label htmlFor="date_entretien_anterieure">
                                                                Date d'entretien
                                                                antérieure{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <div className="input-group d-flex c-w-100">
                                                                <DatePicker
                                                                    name="date"
                                                                    id="date_entretien_anterieure"
                                                                    // excludeDates={[
                                                                    //     { date: addDays(new Date(), 1) }
                                                                    // ]}
                                                                    // showTimeSelect
                                                                    fixedHeight
                                                                    placeholderText="Date d'entretien anterieure, ex: 1/1/1970 13:00:0"
                                                                    showTimeSelect
                                                                    dateFormat="dd/MM/yyyy h:mm aa"
                                                                    // dateFormat="MMMM d, yyyy h:mm aa"
                                                                    // style={{
                                                                    //     width: "100% !important",
                                                                    // }}
                                                                    className={`input-brand-sm form-control br-xs ${
                                                                        errors.date_entretien_anterieure &&
                                                                        "input-error"
                                                                    }`}
                                                                    selected={
                                                                        startDateEntretien
                                                                    }
                                                                    onChange={(
                                                                        date
                                                                    ) => [
                                                                        setStartDateEntretien(
                                                                            date
                                                                        ),
                                                                    ]}
                                                                    maxDate={
                                                                        new Date()
                                                                    }
                                                                    locale="fr"
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        className={`input-brand-sm br-xs ${
                                                                            errors.date_entretien_anterieure &&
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

                                                            {errors.date_entretien_anterieure && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.date_entretien_anterieure
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                            <hr />

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Détail sur l'incident{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="inc_zone">
                                                            Zone{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={zonePlainteRef}
                                                            id="inc_zone"
                                                            name="inc_zone"
                                                            className={
                                                                errors.inc_zone
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Zone de l'incident"
                                                            value={
                                                                data.inc_zone ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "inc_zone",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.inc_zone && (
                                                            <span className="error-msg">
                                                                <span
                                                                    style={{
                                                                        fontWeight:
                                                                            "bold",
                                                                    }}
                                                                    className="icon-calendar"
                                                                ></span>
                                                                {
                                                                    errors.inc_zone
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 p-0 d-flex flex-column">
                                                    <div className="form-group">
                                                        <label htmlFor="inc_datetime">
                                                            Date et heure de
                                                            l'incident{" "}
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
                                                                placeholderText="Date et heure, ex: 1/1/1970 13:00:0"
                                                                showTimeSelect
                                                                dateFormat="dd/MM/yyyy h:mm aa"
                                                                // dateFormat="MMMM d, yyyy h:mm aa"
                                                                // style={{
                                                                //     width: "100% !important",
                                                                // }}
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.inc_datetime &&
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
                                                                maxDate={
                                                                    new Date()
                                                                }
                                                                locale="fr"
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    className={`input-brand-sm br-xs ${
                                                                        errors.inc_datetime &&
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

                                                        {errors.inc_datetime && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.inc_datetime
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div
                                                    className={`col-md-6 col-sm-6 col-xs-12 p-0 ${
                                                        isHorsVBG
                                                            ? "me-10px"
                                                            : "pe-5px-forced"
                                                    }`}
                                                >
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="violences_vbg">
                                                            Types de VBG{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="violences_vbg"
                                                            name="violences_vbg"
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
                                                            isDisabled={
                                                                isHorsVBG
                                                            }
                                                            options={vVBG}
                                                            isSearchable
                                                            isMulti
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Type de
                                                                        VBG non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "violences_vbg",
                                                                    [
                                                                        ...e.map(
                                                                            (
                                                                                v_vbg
                                                                            ) =>
                                                                                v_vbg.value
                                                                        ),
                                                                    ]
                                                                )
                                                            }
                                                        />
                                                        <div className="form-group d-flex align-items-center mt-10px">
                                                            <label className="switch">
                                                                <input
                                                                    id={`lien__inconnu__check`}
                                                                    name="au_lien_inconnu"
                                                                    type="checkbox"
                                                                    checked={
                                                                        data.plt_is_hors_vbg
                                                                    }
                                                                    onChange={
                                                                        handleToggleHorsVBG
                                                                    }
                                                                />
                                                                <span className="slider round icon-check3"></span>
                                                            </label>
                                                            <label
                                                                className="lbl-brand mb-0 ms-10px"
                                                                htmlFor={`lien__inconnu__check`}
                                                            >
                                                                Hors VBG
                                                            </label>
                                                        </div>
                                                        {errors.violences_vbg && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.violences_vbg
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                {isHorsVBG && (
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="violences_vbg_autres">
                                                                Autre VBG
                                                                (précisez){" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                ref={
                                                                    vbgAutreRef
                                                                }
                                                                id="violences_vbg_autres"
                                                                name="violences_vbg_autres"
                                                                className={
                                                                    errors.violences_vbg_autres
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                // className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="Autre VBG"
                                                                value={
                                                                    data.violences_vbg_autres ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "violences_vbg_autres",
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                                // onChange={handleChange}
                                                            />

                                                            {errors.violences_vbg_autres && (
                                                                // <span>
                                                                //     <span
                                                                //         className="icon-alert-triangle"
                                                                //     ></span>
                                                                //     {
                                                                //         errors.violences_vbg_autres
                                                                //     }
                                                                // </span>
                                                                <InlineAlert
                                                                    className="error-msg"
                                                                    icon="alert-triangle"
                                                                    message={
                                                                        errors.violences_vbg_autres
                                                                    }
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div
                                                    className={`col-md-6 col-sm-6 col-xs-12 p-0 ${
                                                        isAutreType
                                                            ? "me-10px"
                                                            : "pe-5px-forced"
                                                    }`}
                                                >
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="violences_autres">
                                                            Autres types de
                                                            violence{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="violences_autres"
                                                            name="violences_autres"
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
                                                            isDisabled={
                                                                isAutreType
                                                            }
                                                            // ref={selectFournisseursInputRef}
                                                            options={vios}
                                                            // defaultValue={civilites.filter(
                                                            //     (c) =>
                                                            //         c.value ===
                                                            //         civilite
                                                            // )}
                                                            isMulti
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Type de
                                                                        violence
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "violences_autres",
                                                                    [
                                                                        ...e.map(
                                                                            (
                                                                                v_a
                                                                            ) =>
                                                                                v_a.value
                                                                        ),
                                                                    ]
                                                                )
                                                            }
                                                        />
                                                        <div className="form-group d-flex align-items-center mt-10px">
                                                            <label className="switch">
                                                                <input
                                                                    id={`autre_type`}
                                                                    name="au_lien_inconnu"
                                                                    type="checkbox"
                                                                    checked={
                                                                        data.plt_is_autre_violence
                                                                    }
                                                                    onChange={
                                                                        handleToggleAutreType
                                                                    }
                                                                />
                                                                <span className="slider round icon-check3"></span>
                                                            </label>
                                                            <label
                                                                className="lbl-brand mb-0 ms-10px"
                                                                htmlFor={`autre_type`}
                                                            >
                                                                Autre type de
                                                                violence
                                                            </label>
                                                        </div>
                                                        {errors.violences_autres && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.violences_autres
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                {isAutreType && (
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="violences_autres_pre">
                                                                Autre type de
                                                                violence,
                                                                précisez{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                ref={vAutreRef}
                                                                id="violences_autres_pre"
                                                                name="violences_autres_pre"
                                                                className={
                                                                    errors.violences_autres_pre
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                // className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="Autre type de violence"
                                                                value={
                                                                    data.violences_autres_pre ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "violences_autres_pre",
                                                                        e.target
                                                                            .value
                                                                    )
                                                                }
                                                                // onChange={handleChange}
                                                            />

                                                            {errors.violences_autres_pre && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.violences_autres_pre
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <hr />

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="inc_ailleurs">
                                                            La victime a-t-elle
                                                            déclaré cet incident
                                                            ailleurs?{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                incAilleurs
                                                            }
                                                            aria-label="Incident ailleurs"
                                                            onValueChange={
                                                                handleChangeIncAilleurs
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                <li
                                                                    key={"no_1"}
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="no"
                                                                        id="no_1"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="no_1"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "No"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>

                                                                <li
                                                                    key={
                                                                        "yes_1"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="yes"
                                                                        id="yes_1"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="yes_1"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Yes"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                        {incAilleurs === "" &&
                                                            errors.inc_ailleurs && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.inc_ailleurs
                                                                    }
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* If incident ailleurs == confiee-autre-service */}
                                            {incAilleurs === "yes" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="inc_ailleurs_ou">
                                                                Précisez ou{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.inc_ailleurs_ou
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="inc_ailleurs_ou"
                                                                id="inc_ailleurs_ou"
                                                                placeholder={
                                                                    "Ou?"
                                                                }
                                                                value={
                                                                    data.inc_ailleurs_ou
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "inc_ailleurs_ou",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.inc_ailleurs_ou && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.inc_ailleurs_ou
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <hr />
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="plt_prec_vic_vbg">
                                                            La victime a-t-elle
                                                            précédemment été
                                                            victime d'autres
                                                            incidents de VBG?{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                precVicVBG
                                                            }
                                                            aria-label="Mineur precedemmet victime de VBG"
                                                            onValueChange={
                                                                handleChangePrecVicVBG
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                <li
                                                                    key={"no_2"}
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="no"
                                                                        id="no_2"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="no_2"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "No"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>

                                                                <li
                                                                    key={
                                                                        "yes_2"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="yes"
                                                                        id="yes_2"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="yes_2"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Yes"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                        {precVicVBG === "" &&
                                                            errors.plt_prec_vic_vbg && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_prec_vic_vbg
                                                                    }
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* If incident ailleurs == confiee-autre-service */}
                                            {precVicVBG === "yes" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="plt_vic_vbg_type">
                                                                Précisez type
                                                                VBG{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.plt_vic_vbg_type
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="plt_vic_vbg_type"
                                                                id="plt_vic_vbg_type"
                                                                placeholder={
                                                                    "Autre type VBG"
                                                                }
                                                                value={
                                                                    data.plt_vic_vbg_type
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plt_vic_vbg_type",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plt_vic_vbg_type && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_vic_vbg_type
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <hr />

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Informations sur les auteur(s)
                                                présumé(s){" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="author_nbre">
                                                            Nombre d'auteur(s)
                                                            présumé(s){" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                authorNbre
                                                            }
                                                            aria-label="Suivi"
                                                            onValueChange={
                                                                handleChangeNbreAuthor
                                                            }
                                                            // onValueChange={
                                                            //     authorNbre !== 0 ?  handleShowModalOnChangeAuthorNbre : handleChangeNbreAuthor
                                                            // }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                <li
                                                                    key={
                                                                        "nbre_1"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="1"
                                                                        id="nbre_1"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="nbre_1"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "One (1)"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>

                                                                <li
                                                                    key={
                                                                        "nbre_2"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="2"
                                                                        id="nbre_2"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="nbre_2"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Two (2)"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "nbre_3"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="3"
                                                                        id="nbre_3"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="nbre_3"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Three (3)"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "nbre_3_plus"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="4"
                                                                        id="nbre_3_plus"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="nbre_3_plus"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "More than three (3)"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "unknown"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="unknown"
                                                                        id="unknown"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="unknown"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Unknown"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>

                                                        {authorNbre === 0 &&
                                                            errors.auteurs && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.auteurs
                                                                    }
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>
                                            {/* {data.auteurs.length} */}
                                            {/* <hr /> */}
                                            {authorNbre !== "unknown" &&
                                                data.auteurs.length > 0 &&
                                                data.auteurs.map(
                                                    (au, index) => (
                                                        <AuteurPresume
                                                            key={index}
                                                            index={index}
                                                            professions={
                                                                professionsAuteurs
                                                            }
                                                            liens={liensAuteur}
                                                            totalAuteurs={
                                                                data.auteurs
                                                                    .length
                                                            }
                                                            sexe={
                                                                data.auteurs[
                                                                    index
                                                                ].au_sexe
                                                            }
                                                            age={
                                                                data.auteurs[
                                                                    index
                                                                ].au_age
                                                            }
                                                            nom={
                                                                data.auteurs[
                                                                    index
                                                                ].au_nom
                                                            }
                                                            lienAuteurVictime={
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_lien_auteur_victime
                                                            }
                                                            adresse={
                                                                data.auteurs[
                                                                    index
                                                                ].au_adresse
                                                            }
                                                            professionPrincipale={
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_profession_principale
                                                            }
                                                            professionPrincipaleInconnue={Boolean(
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_profession_principale_inconnue
                                                            )}
                                                            lienInconnu={Boolean(
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_lien_inconnu
                                                            )}
                                                            errors={errors}
                                                            onHandleChangeAuthorSexe={
                                                                handleChangeAuthorSexe
                                                            }
                                                            onHandleChangeAuthorAge={
                                                                handleChangeAuthorAge
                                                            }
                                                            onHandleChangeLiensAuteurVictime={
                                                                handleChangeLiensAuteurVictime
                                                            }
                                                            onHandleChangeLienInconnu={
                                                                handleChangeLienInconnu
                                                            }
                                                            onHandleChangePrincipaleProfession={
                                                                handleChangePrincipaleProfession
                                                            }
                                                            onHandleChangePrincipaleProfessionUnknown={
                                                                handleChangePrincipaleProfessionUnknown
                                                            }
                                                            // onHandleChangeMemberCivilite={
                                                            //     handleChangeMemberCivilite
                                                            // }
                                                            // onHandleChangeParental={
                                                            //     handleChangeParental
                                                            // }
                                                            onHandleChangeAuthorInputs={
                                                                handleChangeAuthorInputs
                                                            }
                                                            onHandleRemoveRow={
                                                                handleRemoveRow
                                                            }
                                                        />
                                                    )
                                                )}

                                            {authorNbre === "unknown" &&
                                                data.auteurs.length > 0 &&
                                                data.auteurs.map(
                                                    (au, index) => (
                                                        <AuteursPresumes
                                                            key={index}
                                                            index={index}
                                                            professions={
                                                                professionsAuteurs
                                                            }
                                                            liens={liensAuteur}
                                                            totalAuteurs={
                                                                data.auteurs
                                                                    .length
                                                            }
                                                            sexe={
                                                                data.auteurs[
                                                                    index
                                                                ].au_sexe
                                                            }
                                                            age={
                                                                data.auteurs[
                                                                    index
                                                                ].au_age
                                                            }
                                                            nom={
                                                                data.auteurs[
                                                                    index
                                                                ].au_nom
                                                            }
                                                            lienAuteurVictime={
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_lien_auteur_victime
                                                            }
                                                            adresse={
                                                                data.auteurs[
                                                                    index
                                                                ].au_adresse
                                                            }
                                                            professionPrincipale={
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_profession_principale
                                                            }
                                                            professionPrincipaleInconnue={Boolean(
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_profession_principale_inconnue
                                                            )}
                                                            lienInconnu={Boolean(
                                                                data.auteurs[
                                                                    index
                                                                ]
                                                                    .au_lien_inconnu
                                                            )}
                                                            errors={errors}
                                                            onHandleChangeAuthorSexe={
                                                                handleChangeAuthorSexe
                                                            }
                                                            onHandleChangeAuthorAge={
                                                                handleChangeAuthorAge
                                                            }
                                                            onHandleChangeLiensAuteurVictime={
                                                                handleChangeLiensAuteurVictime
                                                            }
                                                            onHandleChangeLienInconnu={
                                                                handleChangeLienInconnu
                                                            }
                                                            onHandleChangePrincipaleProfession={
                                                                handleChangePrincipaleProfession
                                                            }
                                                            onHandleChangePrincipaleProfessionUnknown={
                                                                handleChangePrincipaleProfessionUnknown
                                                            }
                                                            // onHandleChangeMemberCivilite={
                                                            //     handleChangeMemberCivilite
                                                            // }
                                                            // onHandleChangeParental={
                                                            //     handleChangeParental
                                                            // }
                                                            onHandleChangeAuthorInputs={
                                                                handleChangeAuthorInputs
                                                            }
                                                            onHandleRemoveRow={
                                                                handleRemoveRow
                                                            }
                                                        />
                                                    )
                                                )}

                                            {authorNbre === 4 && (
                                                <>
                                                    <button
                                                        onClick={
                                                            handleAddAuthor
                                                        }
                                                        type="button"
                                                        className="btn btn-brand-xs br-brand add_contact__btn mb-15px"
                                                    >
                                                        <span
                                                            className={
                                                                "icon-user-plus"
                                                            }
                                                        ></span>{" "}
                                                        Ajouter un auteur
                                                        présumé
                                                    </button>
                                                    <hr />
                                                </>
                                            )}

                                            {data.auteurs.length === 0 && (
                                                <hr />
                                            )}

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Référencement / Mesures prévues
                                                / Mesures prises{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="plt_ref_vic">
                                                            Qui nous a référencé
                                                            la victime{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="plt_ref_vic"
                                                            name="plt_ref_vic"
                                                            className={`custom-select-container ${
                                                                errors.plt_ref_vic &&
                                                                "input-error"
                                                            }`}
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
                                                            options={
                                                                referencements
                                                            }
                                                            // isMulti
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <div className="form-group d-flex align-items-center">
                                                                        <span>
                                                                            Référence
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                        {/* <label className="switch">
                                                                            <input
                                                                                id="vic_adresse_actuelle_ancienne_same"
                                                                                name="vic_adresse_actuelle_ancienne_same"
                                                                                type="checkbox"
                                                                                checked={
                                                                                    data.vic_adresse_actuelle_ancienne_same
                                                                                }
                                                                            />
                                                                            <span className="slider round icon-check3"></span>
                                                                        </label>
                                                                        <label
                                                                            className="lbl-brand mb-0 ms-10px"
                                                                            htmlFor="vic_adresse_actuelle_ancienne_same"
                                                                        >
                                                                            Autres
                                                                        </label> */}
                                                                    </div>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "plt_ref_vic",
                                                                    e.value
                                                                )
                                                            }
                                                        />
                                                        {errors.plt_ref_vic && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.plt_ref_vic
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="plt_dispo_trans">
                                                            Disposition
                                                            transitoire{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.plt_dispo_trans &&
                                                                "input-error"
                                                            }`}
                                                            name="plt_dispo_trans"
                                                            id="plt_dispo_trans"
                                                            value={
                                                                data.plt_dispo_trans
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "plt_dispo_trans",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Disposition transitoire"
                                                        ></textarea>
                                                        {errors.plt_dispo_trans && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.plt_dispo_trans
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Mesures prises{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            La victime a été :{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                mesurePrise
                                                            }
                                                            aria-label="Mesures prises"
                                                            onValueChange={
                                                                handleChangeMesurePrise
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex flex-wrap align-items-baseline">
                                                                <li
                                                                    key={
                                                                        "remise-parents"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced mt-10px"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="remise-parents"
                                                                        id="remise-parents"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="remise-parents"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Remise a ses parents"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "deferee-parquet"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced mt-10px"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="deferee-parquet"
                                                                        id="deferee-parquet"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="deferee-parquet"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Deferee au Parquet de :"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "confiee-ibesr"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced mt-10px"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="confiee-ibesr"
                                                                        id="confiee-ibesr"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="confiee-ibesr"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Confiee a l'IBESR"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "confiee-autre-service"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced mt-10px"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="confiee-autre-service"
                                                                        id="confiee-autre-service"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="confiee-autre-service"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Confiee a autre service public"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "autre"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced mt-10px"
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
                                                                                "Autre"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                        {mesurePrise === "" &&
                                                            errors.plt_mesure_prise && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_mesure_prise
                                                                    }
                                                                </span>
                                                            )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* If mesure prise == confiee-autre-service */}
                                            {mesurePrise ===
                                                "confiee-autre-service" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="plt_mesure_autre_service">
                                                                Précisez{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.plt_mesure_autre_service
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="plt_mesure_autre_service"
                                                                id="plt_mesure_autre_service"
                                                                placeholder={
                                                                    "Autre service public"
                                                                }
                                                                value={
                                                                    data.plt_mesure_autre_service
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plt_mesure_autre_service",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plt_mesure_autre_service && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_mesure_autre_service
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* If mesure prise == deferee-parquet */}
                                            {mesurePrise ===
                                                "deferee-parquet" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="plt_mesure_parquet">
                                                                Parquet de :{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.plt_mesure_parquet
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="plt_mesure_parquet"
                                                                id="plt_mesure_parquet"
                                                                placeholder={
                                                                    "Précisez quel parquet"
                                                                }
                                                                value={
                                                                    data.plt_mesure_parquet ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plt_mesure_parquet",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plt_mesure_parquet && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_mesure_parquet
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* If mesure prise == autre */}
                                            {mesurePrise === "autre" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                        <div className="form-group">
                                                            <label htmlFor="plt_mesure_autre">
                                                                Précisez{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <input
                                                                className={
                                                                    errors.plt_mesure_autre
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                type="text"
                                                                name="plt_mesure_autre"
                                                                id="plt_mesure_autre"
                                                                placeholder={
                                                                    "Autre mesure prise"
                                                                }
                                                                value={
                                                                    data.plt_mesure_autre ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "plt_mesure_autre",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.plt_mesure_autre && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.plt_mesure_autre
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <hr />

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Point d'évaluation{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="ee_debut">
                                                            Décrivez l'état
                                                            émotionnel de la
                                                            victime au début de
                                                            l'entretien{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="ee_debut"
                                                            name="ee_debut"
                                                            className={`custom-select-container ${
                                                                errors.ee_debut &&
                                                                "input-error"
                                                            }`}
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
                                                            options={eEStart}
                                                            isSearchable
                                                            isMulti
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Etat
                                                                        émotionnel
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "ee_debut",
                                                                    [
                                                                        ...e.map(
                                                                            (
                                                                                eED
                                                                            ) =>
                                                                                eED.value
                                                                        ),
                                                                    ]
                                                                )
                                                            }
                                                        />
                                                        {errors.ee_debut && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.ee_debut
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <hr />

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="ee_fin">
                                                            Décrivez l'état
                                                            émotionnel de la
                                                            victime à la fin de
                                                            l'entretien{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="ee_fin"
                                                            name="ee_fin"
                                                            className={`custom-select-container ${
                                                                errors.ee_fin &&
                                                                "input-error"
                                                            }`}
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
                                                            options={eEEnd}
                                                            // defaultValue={civilites.filter(
                                                            //     (c) =>
                                                            //         c.value ===
                                                            //         civilite
                                                            // )}
                                                            isMulti
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Etat
                                                                        émotionnel
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "ee_fin",
                                                                    [
                                                                        ...e.map(
                                                                            (
                                                                                eEF
                                                                            ) =>
                                                                                eEF.value
                                                                        ),
                                                                    ]
                                                                )
                                                            }
                                                        />
                                                        {errors.ee_fin && (
                                                            <span className="error-msg">
                                                                {errors.ee_fin}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={
                                                    processing || !isDirty
                                                }
                                            >
                                                <span
                                                    className={"icon-save"}
                                                ></span>{" "}
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter plainte"}
                                            </button>
                                            <Link
                                                onClick={handleGoBack}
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

PlaintesCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdPlaintesCreate}
        />
    </AppLayout>
);

export default PlaintesCreatePage;
