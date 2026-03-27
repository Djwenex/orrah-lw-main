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
import { useRemember } from "@inertiajs/react";
import Select from "react-select";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, scrollToTop } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter un compte bancaire";
// const subTitle = "Ajouter un unité monétaire";
// const page = "devises";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdCBCreate = [
    {
        text: "Réglages",
        // "link" : "produits.index"
    },
    {
        text: "Trésorerie",
    },

    {
        text: "Comptes bancaires",
        link: "parametres.tresorerie.comptes-bancaires.index",
    },
];

const CBCreatePage = ({ auth }) => {
    const nomDeviseRef = useRef();
    const dataDevises = usePage().props.devises;

    // const [formState, setFormState] = useRemember(
    //     {
    //         first_name: null,
    //         last_name: null,
    //     },
    //     "Devises/Create"
    // );

    const [cbStatut, setCbStatut] = useState(true);

    const devisesPosition = [
        {
            id: 1,
            value: "l",
            label: "Gauche",
        },
        {
            id: 2,
            value: "r",
            label: "Droite",
        },
    ];

    const cbTypes = [
        {
            id: 1,
            value: "banque",
            label: "Banque",
        },
        {
            id: 2,
            value: "caisse",
            label: "Caisse",
        },
    ];

    const [devises, setDevises] = useState(
        dataDevises.map(devise => ({
            id: devise.id,
            value: devise.id,
            label: `${devise.cur_nom} (${devise.cur_abbreviation})`,
            // default: dataDevises.filter(
            //     (devise) =>
            //         devise
            //             .get_companies_relation[0]?.pivot.company_currency_default === 1
            // )[0].cur_abbreviation
        }))
    );

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        console.log("Dev dta", dataDevises)
        // console.log("Dev filter",
        // dataDevises.filter(
        //     (devise) =>
        //         devise
        //             .get_companies_relation[0]?.pivot.company_currency_default === 1
        // )[0].cur_abbreviation
        // )
    }, []);

    useEffect(() => {
        setData('cb_statut', cbStatut);
    }, [cbStatut]);

    const initial = {
        cb_designation: "",
        cb_type: "",
        cb_devise: dataDevises.filter((devise) => devise.id === auth.defaultCompanyCurrency.id)[0].id,
        cb_adresse: "",
        cb_rib: "",
        cb_swift: "",
        cb_statut: cbStatut
    };

    const { data, setData, post, processing, hasErrors, errors, isDirty, progress } =
        useForm(initial);

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        // const valueO = evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
        // setDevise({
        //     ...devise,
        //     [name]: value,
        // });

        // setDevises(devises => ({}));
        // console.log(name, value);
    };

    const handleAddCompteBancaire = (e) => {
        e.preventDefault();
        console.log(data);
        // console.log(progress.percentage);
        // alert("Form submitted");
        post(route("parametres.tresorerie.comptes-bancaires.store"), {
            preserveScroll: true
            // onError: (e) => console.log(e),
        });
    };


    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddCompteBancaire}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    {/* <div className="cust-card-header">
                                    <h5>Ajouter un client</h5>
                                </div> */}

                                    <div className="cust-card-header">
                                        {/* <h5>Ajouter un client</h5> */}
                                        <p
                                            style={{
                                                marginBottom: "0",
                                                fontWeight: "450",
                                            }}
                                        >
                                            Les champs marqués d'un
                                            ast&eacute;risque ({" "}
                                            <span className="__ast">*</span>)
                                            sont obligatoires.
                                        </p>
                                        {/* <hr /> */}
                                    </div>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-md-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_designation">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="cb_designation"
                                                            name="cb_designation"
                                                            className={
                                                                errors.cb_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Désignation"
                                                            value={
                                                                data.cb_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_designation",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.cb_designation && (
                                                            <span className="error-msg">
                                                                {errors.cb_designation}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_type">
                                                            Type{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="cb_type"
                                                            name="cb_type"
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
                                                            options={cbTypes}
                                                            // defaultValue={
                                                            //     typesCompte[0]
                                                            // }
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataDevises.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataDevises.map(d => d.id))
                                                            // }
                                                            // isDisabled
                                                            escapeClearsValue={
                                                                true
                                                            }
                                                            backspaceRemovesValue
                                                            isSearchable
                                                            placeholder="---"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Unité
                                                                        monétaire
                                                                        non
                                                                        trouvée
                                                                    </span>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_type",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.cb_type && (
                                                            <span className="error-msg">
                                                                {errors.cb_type}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_devise">
                                                            Devises{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="cb_devise"
                                                            name="cb_devise"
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
                                                            options={devises}
                                                            defaultValue={
                                                                devises.filter(
                                                                    (devise) =>
                                                                        devise.id === auth.defaultCompanyCurrency.id
                                                                )
                                                            }
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataDevises.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataDevises.map(d => d.id))
                                                            // }
                                                            // isDisabled
                                                            escapeClearsValue={
                                                                true
                                                            }
                                                            backspaceRemovesValue
                                                            isSearchable
                                                            placeholder="Ajouter nouvelle unité monétaire"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Unité
                                                                        monétaire
                                                                        non
                                                                        trouvée
                                                                    </span>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_devise",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.cb_devise && (
                                                            <span className="error-msg">
                                                                {errors.cb_devise}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="devise_nom">
                                                            Nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={nomDeviseRef}
                                                            id="cur_nom"
                                                            name="cur_nom"
                                                            className={
                                                                errors.cur_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder="Nom de l'unité monétaire (devise)"
                                                            value={
                                                                data.cur_nom ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cur_nom",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.cur_nom && (
                                                            <span className="error-msg">
                                                                {errors.cur_nom}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_adresse">
                                                            Adresse{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <textarea
                                                            id="cb_adresse"
                                                            name="cb_adresse"
                                                            className={
                                                                errors.taux
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            // min=
                                                            placeholder="Adresse"
                                                            value={
                                                                data.cb_adresse || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_adresse",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        ></textarea>
                                                        {errors.cb_adresse && (
                                                            <span className="error-msg">
                                                                {errors.cb_adresse}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_rib">
                                                            RIB
                                                        </label>
                                                        <input
                                                            id="cb_rib"
                                                            name="cb_rib"
                                                            className={
                                                                errors.symbole
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="RIB"
                                                            value={
                                                                data.cb_rib ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_rib",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.cb_rib && (
                                                            <span className="error-msg">
                                                                {errors.cb_rib}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cb_swift">
                                                            SWIFT{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <input
                                                            id="cb_swift"
                                                            name="cb_swift"
                                                            className={
                                                                errors.cb_swift
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="SWIFT"
                                                            value={
                                                                data.cb_swift ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cb_swift",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.cb_swift && (
                                                            <span className="error-msg">
                                                                {errors.cb_swift}
                                                            </span>
                                                        )}

                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="cb_statut"
                                                        name="cb_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.cb_statut
                                                        }
                                                        onChange={(e) => setCbStatut(prevState => !prevState)}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="cb_statut"
                                                >
                                                    Rendre actif
                                                </label>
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
                                                // as="button"
                                                disabled={!isDirty || processing}
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter compte bancaire"}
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

CBCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdCBCreate}
        />
    </AppLayout>
);

export default CBCreatePage;
