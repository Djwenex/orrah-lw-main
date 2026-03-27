import "../../../../../css/admin/posts/tables.css";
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
import Select from "react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
    handleGoBack,
    scrollToTop,
    showArticleType,
    showWidthMode,
    showReference,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
import NumerotationDialog from "@/Components/Dialogs/NumerotationDialog";

const title = "Ajouter un produit";
const subTitle = "Ajouter un produit";
const page = "produit";

const breadcrumdProduitsCreate = [
    {
        text: "Catalogue",
    },
    {
        text: "Articles",
        link: "catalogue.articles.index",
    },
];

// router.on('before', (event) => {
//     if (!confirm('Etes-vous sur de vouloir quitter la cette page?')) {
//         event.preventDefault();
//     }
// });

// router.on('exception', (event) => {
//     console.log(`An unexpected error occurred during an Inertia visit.`)
//     console.log(event.detail.error)
// });

const ArticlesCreatePage = ({ auth, modeLargeur }) => {
    const nomArticleRef = useRef();

    const dataCategories = usePage().props.categories;
    const dataTypes = usePage().props.types;
    const dataMarques = usePage().props.marques;
    const dataMesures = usePage().props.mesures;
    const defaultMesureId = usePage().props.defaultMesureId;

    const dataEntrepots = usePage().props.entrepots;

    const [allowedMultiCategorie, setAllowedMultiCategorie] = useState(false);
    const [availableInSells, setAvailableInSells] = useState(true);
    const [availableInPurchases, setAvailableInPurchases] = useState(true);

    const [isArticleStocked, setIsArticleStocked] = useState(false);
    const [articleSuiviStockType, setArticleSuiviStockType] =
        useState("basique");
    const [methodeGestionStock, setMethodeGestionStock] = useState("fifo");

    const numerotationsArticles = usePage().props.numerotationsArticles;

    const [categories, setCategories] = useState(
        dataCategories.map((cat, index) => ({
            index,
            id: cat.id,
            value: cat.id,
            label: cat.cat_libelle,
        }))
    );

    const [types, setTypes] = useState(
        dataTypes.map((type, index) => ({
            index,
            id: type.id,
            value: type.id,
            label: type.type_nom,
        }))
    );

    const [marques, setMarques] = useState(
        dataMarques.map((brand, index) => ({
            index,
            id: brand.id,
            value: brand.id,
            label: brand.brand_nom,
        }))
    );

    const [mesures, setMesures] = useState(
        dataMesures.map((m, index) => ({
            index,
            id: m.id,
            value: m.id,
            label: m.mesure_short,
            default: m.mesure_default,
        }))
    );

    // const [defaultMesure, setDefaultMesure] = useState(
    //     dataDefaultMesure.map(({ id, mesure_short }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: mesure_short,
    //     }))
    // );

    const typesArticle = [
        {
            id: "produit",
            value: "produit",
            label: "Produit",
        },
        {
            id: "service",
            value: "service",
            label: "Service",
        },
    ];

    const taxes = [
        {
            id: "3",
            value: "0",
            label: "0%",
        },
        {
            id: "2",
            value: "10",
            label: "10%",
        },
        {
            id: "3",
            value: "15",
            label: "15%",
        },
        {
            id: "4",
            value: "20",
            label: "20%",
        },
    ];

    const symbologies = [
        {
            id: "1",
            value: "1",
            label: "Code 128",
        },
        {
            id: "2",
            value: "2",
            label: "Code 39",
        },
        {
            id: "3",
            value: "3",
            label: "EAN 8",
        },
        {
            id: "4",
            value: "4",
            label: "EAN 13",
        },
        {
            id: "5",
            value: "5",
            label: "UPC",
        },
    ];

    const [numerotation, setNumerotation] = useState(
        numerotationsArticles.filter(n => n.n_entite === typesArticle[0].value)[0]
    );

    const [isOpen, setIsOpen] = useState(false);

    // let [entityId, setEntityId] = useState("");
    // let [entityName, setEntityName] = useState("");

    // let [racine, setRacine] = useState("");
    // let [formatDate, setFormatDate] = useState("");
    // let [separator, setSeparator] = useState("");
    // let [compteurValeur, setCompteurValeur] = useState("");
    // let [compteurLength, setCompteurLength] = useState("");
    // let [ordre, setOrdre] = useState("");

    const initialData = {
        item_type: typesArticle[0].value,
        item_designation: "",
        // item_reference: "",
        item_reference: showReference(numerotation.racine, numerotation.separateur, numerotation.format_date, numerotation.compteur_longueur, numerotation.compteur_valeur, numerotation.ordre),
        item_sku: "",
        item_description: "",

        item_symbologie: "",

        item_categorie: "",
        item_brand: "",
        item_type_id: "",
        item_mesure: "",
        item_mesure_id: "",

        item_prix_achat: "",
        item_prix_vente: "",

        item_dispo_ventes: availableInSells,
        item_dispo_achats: availableInPurchases,

        item_stocked: isArticleStocked,
        item_suivi_stock_type: articleSuiviStockType,
        item_methode_gestion_stock: methodeGestionStock,

        item_qte_minimale: "",
        item_qtes_initiales: [],
    };

    const { data, setData, post, processing, isDirty, hasErrors, errors } =
        useForm(initialData);

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        nomArticleRef.current.focus();

        // setCategories(

        // );

        // setTypes(

        // );

        // setMarques(

        // );

        // setMesures(

        // );

        // setDefaultMesure(dataMesures.map((m) => m.mesure_default === 1));
        // setDefaultMesure(mesures.filter((m) => m.default === 1));

        // console.log(
        //     auth.user
        //     .get_default_company_relation[0]
        //     .get_currency_relation
        //     .cur_abbreviation
        // )
    }, []);
    // console.table(dataDefaultMesure)

    useEffect(() => {
        setNumerotation(numerotationsArticles.filter(n => n.n_entite === data.item_type)[0]);
    }, [numerotationsArticles]);

    useEffect(() => {
        setData("item_reference",
            showReference(numerotation.racine, numerotation.separateur, numerotation.format_date, numerotation.compteur_longueur, numerotation.compteur_valeur, numerotation.ordre)
        );
    }, [numerotation]);

    useEffect(() => {
        setData("item_dispo_ventes", availableInSells);
    }, [availableInSells]);

    useEffect(() => {
        setData("item_dispo_achats", availableInPurchases);
    }, [availableInPurchases]);

    useEffect(() => {
        setData("item_stocked", isArticleStocked);
    }, [isArticleStocked]);

    useEffect(() => {
        setData("item_suivi_stock_type", articleSuiviStockType);
    }, [articleSuiviStockType]);

    useEffect(() => {
        setData("item_methode_gestion_stock", methodeGestionStock);
    }, [methodeGestionStock]);

    const handleChangeAvailableInSells = (e) => {
        setAvailableInSells((availableInSells) => !availableInSells);
    };

    const handleChangeAvailableInPurchases = (e) => {
        setAvailableInPurchases(
            (availableInPurchases) => !availableInPurchases
        );
    };

    const handleChangeIsArticleStocked = (e) => {
        setIsArticleStocked((isArticleStocked) => !isArticleStocked);
    };

    // console.log(mesures);
    // console.log(defaultMesure);
    // console.log(mesures.filter((m, index) => m.default === 1));

    const handleAddProduit = (e) => {
        e.preventDefault();
        post(route("catalogue.articles.store"), {
            preserveScroll: true,
        });
        console.table(data);
    };

    const handleChangeArticleType = (e) => {
        setData("item_type", e.value);
        setNumerotation(numerotationsArticles.filter(n => n.n_entite === e.value)[0]);
        e.value === "service" && setIsArticleStocked(false);
    };

    const handleClickNumerotationSetting = (e) => {
        e.preventDefault();
        setIsOpen(true);
    }

    const closeModal = (e) => {
        e.preventDefault();
        // setNumerotation(numerotationsComptes.filter(n => n.n_entite === e.value)[0]);
        // router.reload({only: [numerotationsComptes]});
        setIsOpen(false);
    };

    const handleChangeArticleTaxe = (e) => {
        setData("item_taxe", e.value);
    };

    const handleChangeSuiviStockType = (suiviStockType) => {
        setArticleSuiviStockType(suiviStockType);
    };

    const handleChangeMethodeGestionStock = (methodeGestionStock) => {
        setMethodeGestionStock(methodeGestionStock);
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
                {/* <div className={`${modeLargeur ? showWidthMode(modeLargeur) : "container-fluid"}`}> */}
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddProduit}>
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
                                    <div className="cust-card-body d-flex flex-column cust-shadow">
                                        <div className="col-md-8 col-sm-12 p-0">
                                            {/* <div className="colg-lg-6"> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    <div className="form-group">
                                                        <label htmlFor="compte_type">
                                                            Type d'article{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="item_type"
                                                            name="item_type"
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
                                                                typesArticle
                                                            }
                                                            defaultValue={
                                                                typesArticle[0]
                                                            }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="S&eacute;lectionner
                                                                    le type d'article"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Type
                                                                        d'article
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={
                                                                handleChangeArticleType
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
                                                        data.item_type ===
                                                        "produit"
                                                            ? "col-md-6 col-sm-6 col-xs-12 p-0 me-10px"
                                                            : "col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="item_designation">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="item_designation"
                                                            name="item_designation"
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.item_designation &&
                                                                `input-error`
                                                            }`}
                                                            type="text"
                                                            placeholder={`Désignation du ${showArticleType(
                                                                data.item_type
                                                            )}`}
                                                            // isFocused
                                                            ref={nomArticleRef}
                                                            value={
                                                                data.item_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "item_designation",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.item_designation && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.item_designation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                                {data.item_type ===
                                                    "produit" && (
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="item_sku">
                                                                SKU
                                                            </label>
                                                            <input
                                                                id="item_sku"
                                                                name="item_sku"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                value={
                                                                    data.item_sku ||
                                                                    ""
                                                                }
                                                                placeholder={`Entrer le SKU du ${showArticleType(
                                                                    data.item_type
                                                                )}`}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "item_sku",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            {errors.item_sku && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.item_sku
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
                                                        <label htmlFor="item_reference">
                                                            Référence{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="item_reference"
                                                            name="item_reference"
                                                            // ref={nomRef}
                                                            value={
                                                                data.item_reference ||
                                                                ""
                                                            }
                                                            placeholder={`ex: ${initialData.item_reference}`}
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.item_reference &&
                                                                `input-error`
                                                            }`}
                                                            type="text"
                                                            onChange={(e) =>
                                                                setData(
                                                                    "item_reference",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.item_reference && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.item_reference
                                                                }
                                                            </span>
                                                        )}
                                                        <button
                                                            onClick={
                                                                handleClickNumerotationSetting
                                                            }
                                                            className="item_reference__btn"
                                                        >
                                                            Paramétrer la
                                                            numérotation des
                                                            articles
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="item_symbology">
                                                            Symbologie Barcode
                                                        </label>
                                                        <Select
                                                            id="item_symbology"
                                                            name="item_symbology"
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
                                                                symbologies
                                                            }
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="S&eacute;lectionner
                                                                la symbologie"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Symbologie
                                                                        non
                                                                        trouvée.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "produit_symbology",
                                                                    e.value
                                                                )
                                                            }
                                                            isMulti={
                                                                allowedMultiCategorie
                                                            }
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Code du{" "}
                                                            {`${showArticleType(
                                                                data.item_type
                                                            )}`}
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder={`Entrer le code de ${showArticleType(
                                                                data.item_type
                                                            )}`}
                                                        />
                                                        {/* <span className="" style={{ fontSize: "", color: "#e4e4e4", display: "inline-block", marginTop: "5px" }}>Scanner le produit et ajouter le code approprie</span> */}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div
                                                    className={
                                                        data.item_type ===
                                                        "produit"
                                                            ? "col-md-6 col-sm-6 col-xs-12 p-0 me-10px"
                                                            : "col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced"
                                                    }
                                                >
                                                    <div className="form-group">
                                                        <label htmlFor="item_categorie">
                                                            Catégorie
                                                        </label>
                                                        <Select
                                                            id="item_categorie"
                                                            name="item_categorie"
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
                                                            options={categories}
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="S&eacute;lectionner
                                                                la catégorie"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Catégorie
                                                                        non
                                                                        trouvée.
                                                                    </span>{" "}
                                                                    <Link
                                                                        href={route(
                                                                            "parametres.catalogue.categories.create"
                                                                        )}
                                                                    >
                                                                        Ajouter
                                                                    </Link>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "item_categorie",
                                                                    e.value
                                                                )
                                                            }
                                                            isMulti={
                                                                allowedMultiCategorie
                                                            }
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                {data.item_type ===
                                                    "produit" && (
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            <label htmlFor="item_brand">
                                                                Brand
                                                            </label>
                                                            <Select
                                                                id="item_brand"
                                                                name="item_brand"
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
                                                                    marques
                                                                }
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
                                                                la marque de produit"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Marque
                                                                            de
                                                                            produit
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                        <Link
                                                                            href={route(
                                                                                "parametres.catalogue.brands.create"
                                                                            )}
                                                                        >
                                                                            Ajouter
                                                                        </Link>
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "item_brand",
                                                                        e.value
                                                                    )
                                                                }
                                                                // isMulti={true}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="item_type_id">
                                                            Type d'article
                                                        </label>
                                                        <Select
                                                            id="item_type_id"
                                                            name="item_type_id"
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
                                                            options={types}
                                                            // isClearable={true}
                                                            isSearchable
                                                            placeholder="S&eacute;lectionner
                                                                le type d'article"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Type
                                                                        d'article
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                    <Link
                                                                        href={route(
                                                                            "parametres.catalogue.types.create"
                                                                        )}
                                                                    >
                                                                        Ajouter
                                                                    </Link>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "item_type_id",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={true}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group c-w-100">
                                                        <label htmlFor="item_mesure">
                                                            Unité de mesure
                                                            (U/M)
                                                        </label>
                                                        <div className="input-group d-flex">
                                                            <input
                                                                id="item_mesure"
                                                                name="item_mesure"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="0"
                                                                value={
                                                                    data.item_mesure
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "item_mesure",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            <div className="input-group-prepend c-w-50">
                                                                <Select
                                                                    id="item_mesure_id"
                                                                    name="item_mesure_id"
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
                                                                        mesures
                                                                    }
                                                                    // defaultValue={mesures.filter(
                                                                    //     (m) =>
                                                                    //         m.value ===
                                                                    //         defaultMesureId
                                                                    // )}
                                                                    // isClearable={true}
                                                                    isSearchable
                                                                    placeholder="Mesures"
                                                                    loadingMessage={() =>
                                                                        "Recherche..."
                                                                    }
                                                                    noOptionsMessage={() => (
                                                                        <>
                                                                            <span>
                                                                                Mesure
                                                                                non
                                                                                trouvée.
                                                                            </span>{" "}
                                                                            <Link
                                                                                href={route(
                                                                                    "parametres.catalogue.mesures.create"
                                                                                )}
                                                                            >
                                                                                Ajouter
                                                                            </Link>
                                                                        </>
                                                                    )}
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "item_mesure_id",
                                                                            e.value
                                                                        )
                                                                    }
                                                                />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="item_prix_achat">
                                                            Prix d'achat{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <div className="input-group d-flex">
                                                            <input
                                                                id="item_prix_achat"
                                                                name="item_prix_achat"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="0.00"
                                                                value={
                                                                    data.item_prix_achat ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "item_prix_achat",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    // disabled
                                                                    className="input-brand-sm br-xs"
                                                                    // id="categorie_parente"
                                                                    // name="categorie_parente"
                                                                >
                                                                    {
                                                                        auth
                                                                            .defaultCompanyCurrency
                                                                            .cur_abbreviation
                                                                    }
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.item_prix_achat && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.item_prix_achat
                                                                }
                                                            </span>
                                                        )}
                                                        <span className="input__tips">
                                                            Utilisé dans vos
                                                            documents d'achat
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="item_prix_vente">
                                                            Prix de vente{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <div className="input-group d-flex">
                                                            <input
                                                                id="item_prix_vente"
                                                                name="item_prix_vente"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="0.00"
                                                                value={
                                                                    data.item_prix_vente ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "item_prix_vente",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    // disabled
                                                                    className="input-brand-sm br-xs"
                                                                    id="categorie_parente"
                                                                    name="categorie_parente"
                                                                >
                                                                    {
                                                                        auth
                                                                            .defaultCompanyCurrency
                                                                            .cur_abbreviation
                                                                    }
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.item_prix_vente && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.item_prix_vente
                                                                }
                                                            </span>
                                                        )}
                                                        <span className="input__tips">
                                                            Utilisé dans vos
                                                            documents de vente
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    <div className="form-group">
                                                        <label htmlFor="item_taxe">
                                                            Taxe applicable{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="item_taxe"
                                                            name="item_taxe"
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
                                                            options={taxes}
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Taxe applicable"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Type
                                                                        d'article
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={
                                                                handleChangeArticleTaxe
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                                {/* <div className="col-md-6 col-sm-6 col-xs-12 p-0 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Alerte stock
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="0"
                                                        />
                                                    </div>
                                                </div> */}
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="item_description">
                                                            Description
                                                        </label>
                                                        {/* <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        /> */}
                                                        <textarea
                                                            id="item_description"
                                                            name="item_description"
                                                            className="input-brand-sm form-control br-xs"
                                                            cols="30"
                                                            rows="4"
                                                            placeholder={`Description du ${showArticleType(
                                                                data.item_type
                                                            )}`}
                                                            value={
                                                                data.item_description ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "item_description",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="item_dispo_achats"
                                                        name="item_dispo_achats"
                                                        type="checkbox"
                                                        checked={
                                                            data.item_dispo_achats
                                                        }
                                                        onChange={
                                                            handleChangeAvailableInPurchases
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="item_dispo_achats"
                                                >
                                                    Disponible dans les achats
                                                </label>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="item_dispo_ventes"
                                                        name="item_dispo_ventes"
                                                        type="checkbox"
                                                        checked={
                                                            data.item_dispo_ventes
                                                        }
                                                        onChange={
                                                            handleChangeAvailableInSells
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="item_dispo_ventes"
                                                >
                                                    Disponible dans les ventes
                                                </label>
                                            </div>

                                            {/* Gestion stocks started here */}
                                            {data.item_type === "produit" && (
                                                <>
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
                                                            Gestion des stocks{" "}
                                                        </h5>

                                                        <div className="form-group d-flex align-items-center">
                                                            <label className="switch">
                                                                <input
                                                                    id="item_stocked"
                                                                    name="item_stocked"
                                                                    type="checkbox"
                                                                    checked={
                                                                        data.item_stocked
                                                                    }
                                                                    onChange={
                                                                        handleChangeIsArticleStocked
                                                                    }
                                                                />
                                                                <span className="slider round icon-check3"></span>
                                                            </label>
                                                            <label
                                                                className="lbl-brand mb-0 ms-10px"
                                                                htmlFor="item_stocked"
                                                            >
                                                                Article stocké
                                                            </label>
                                                        </div>

                                                        {isArticleStocked && (
                                                            <div className="form-row d-flex">
                                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                    <div className="form-group">
                                                                        <label htmlFor="">
                                                                            Suivi
                                                                            du
                                                                            stock
                                                                        </label>
                                                                        <RadioGroup.Root
                                                                            className="RadioGroupRoot"
                                                                            defaultValue={
                                                                                articleSuiviStockType
                                                                            }
                                                                            aria-label="Suivi stock"
                                                                            disabled={
                                                                                !data.item_stocked
                                                                            }
                                                                            onValueChange={
                                                                                handleChangeSuiviStockType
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
                                                                                        value="basique"
                                                                                        id="basique"
                                                                                    >
                                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                    </RadioGroup.Item>
                                                                                    <label
                                                                                        className="Label d-flex align-items-center ms-10px"
                                                                                        htmlFor="basique"
                                                                                    >
                                                                                        <span className="label__txt">
                                                                                            Suivi
                                                                                            basique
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
                                                                                        value="lots"
                                                                                        id="lots"
                                                                                    >
                                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                    </RadioGroup.Item>
                                                                                    <label
                                                                                        className="Label d-flex align-items-center ms-10px"
                                                                                        htmlFor="lots"
                                                                                    >
                                                                                        <span className="label__txt">
                                                                                            Suivi
                                                                                            des
                                                                                            lots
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
                                                                                        value="series"
                                                                                        id="series"
                                                                                    >
                                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                    </RadioGroup.Item>
                                                                                    <label
                                                                                        className="Label d-flex align-items-center ms-10px"
                                                                                        htmlFor="series"
                                                                                    >
                                                                                        <span className="label__txt">
                                                                                            Suivi
                                                                                            des
                                                                                            numéros
                                                                                            de
                                                                                            série
                                                                                        </span>
                                                                                    </label>
                                                                                </li>
                                                                            </ul>
                                                                        </RadioGroup.Root>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        )}

                                                        {isArticleStocked && (
                                                            <>
                                                                {articleSuiviStockType ===
                                                                    "lots" && (
                                                                    <div className="form-row d-flex">
                                                                        <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                            <div className="form-group">
                                                                                <label htmlFor="">
                                                                                    Méthode
                                                                                    de
                                                                                    gestion
                                                                                    de
                                                                                    stock
                                                                                </label>
                                                                                <RadioGroup.Root
                                                                                    className="RadioGroupRoot"
                                                                                    defaultValue={
                                                                                        methodeGestionStock
                                                                                    }
                                                                                    aria-label="Methode de gestion de stock"
                                                                                    disabled={
                                                                                        !data.item_stocked
                                                                                    }
                                                                                    onValueChange={
                                                                                        handleChangeMethodeGestionStock
                                                                                    }
                                                                                >
                                                                                    <ul className="m-0 p-0 suivi__stock__ctn">
                                                                                        <li
                                                                                            key={
                                                                                                "radio_group_item_4"
                                                                                            }
                                                                                            className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                                        >
                                                                                            <RadioGroup.Item
                                                                                                className="RadioGroupItem"
                                                                                                value="fifo"
                                                                                                id="fifo"
                                                                                            >
                                                                                                <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                            </RadioGroup.Item>
                                                                                            <label
                                                                                                className="Label d-flex align-items-center ms-10px"
                                                                                                htmlFor="fifo"
                                                                                            >
                                                                                                <span className="label__txt">
                                                                                                    FIFO
                                                                                                    (FIRST
                                                                                                    IN
                                                                                                    FIRST
                                                                                                    OUT)
                                                                                                </span>
                                                                                            </label>
                                                                                        </li>
                                                                                        <li
                                                                                            key={
                                                                                                "radio_group_item_5"
                                                                                            }
                                                                                            className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                                        >
                                                                                            <RadioGroup.Item
                                                                                                className="RadioGroupItem"
                                                                                                value="lifo"
                                                                                                id="lifo"
                                                                                            >
                                                                                                <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                            </RadioGroup.Item>
                                                                                            <label
                                                                                                className="Label d-flex align-items-center ms-10px"
                                                                                                htmlFor="lifo"
                                                                                            >
                                                                                                <span className="label__txt">
                                                                                                    LIFO
                                                                                                    (LAST
                                                                                                    IN
                                                                                                    FIRST
                                                                                                    OUT)
                                                                                                </span>
                                                                                            </label>
                                                                                        </li>
                                                                                        <li
                                                                                            key={
                                                                                                "radio_group_item_6"
                                                                                            }
                                                                                            className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                                        >
                                                                                            <RadioGroup.Item
                                                                                                className="RadioGroupItem"
                                                                                                value="fefo"
                                                                                                id="fefo"
                                                                                            >
                                                                                                <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                                            </RadioGroup.Item>
                                                                                            <label
                                                                                                className="Label d-flex align-items-center ms-10px"
                                                                                                htmlFor="fefo"
                                                                                            >
                                                                                                <span className="label__txt">
                                                                                                    FEFO
                                                                                                    (FIRST
                                                                                                    EXPIRY
                                                                                                    FIRST
                                                                                                    OUT)
                                                                                                </span>
                                                                                            </label>
                                                                                        </li>
                                                                                    </ul>
                                                                                </RadioGroup.Root>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                )}

                                                                <div className="form-row d-flex">
                                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                        <div className="form-group">
                                                                            <label htmlFor="">
                                                                                Quantité
                                                                                minimale
                                                                            </label>
                                                                            <input
                                                                                className="input-brand-sm form-control br-xs"
                                                                                type="number"
                                                                                placeholder="0"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="form-row d-flex">
                                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                        <div className="form-group">
                                                                            <h6
                                                                                style={{
                                                                                    color: "var(--color-txt)",
                                                                                    marginBottom:
                                                                                        "0",
                                                                                }}
                                                                            >
                                                                                Entrepôt:
                                                                                Magasin
                                                                                Delmas
                                                                            </h6>
                                                                            <label htmlFor="">
                                                                                Quantité
                                                                                initiale
                                                                            </label>

                                                                            <input
                                                                                className="input-brand-sm form-control br-xs"
                                                                                type="number"
                                                                                placeholder="0"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>

                                                                <div className="form-row d-flex">
                                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                                        <div className="form-group">
                                                                            <h6
                                                                                style={{
                                                                                    color: "var(--color-txt)",
                                                                                    marginBottom:
                                                                                        "0",
                                                                                }}
                                                                            >
                                                                                Entrepôt:
                                                                                Depot
                                                                                Fernand
                                                                            </h6>
                                                                            <label htmlFor="">
                                                                                Quantité
                                                                                initiale
                                                                            </label>

                                                                            <input
                                                                                className="input-brand-sm form-control br-xs"
                                                                                type="number"
                                                                                placeholder="0"
                                                                            />
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                            </>
                                                        )}
                                                    </div>
                                                </>
                                            )}
                                        </div>


                                    </div>
                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                            <span className="rounded__design__left"></span>
                                            <span className="rounded__design__right"></span>
                                            <div className="col-lg-12 p-0-forced">
                                                <button
                                                    disabled={
                                                        !isDirty || processing
                                                    }
                                                    type="submit"
                                                    className="btn btn-brand-xs btn-br-xs"
                                                >
                                                    {processing
                                                        ? "Ajout en cours..."
                                                        : "Ajouter " +
                                                          showArticleType(
                                                              data.item_type
                                                          )}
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
                {/* </div> */}
            </section>
        </>
    );
};

ArticlesCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdProduitsCreate}
        />
    </SiteLayout>
);

export default ArticlesCreatePage;
