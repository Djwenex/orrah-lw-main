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
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Modifier unité monétaire";
const subTitle = "Modifier unité monétaire";
const page = "devises";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdDevisesCreate = [
    {
        text: "Réglages",
        // "link" : "produits.index"
    },
    {
        text: "Trésorerie",
    },

    {
        text: "Unités monétaires",
        link: "parametres.tresorerie.devises.index",
    },

    // The latest will be the item to edit followeb by Edit text as latest.
];

const DevisesEditPage = ({ auth }) => {
    const nomDeviseRef = useRef();
    const devise = usePage().props.devise;
    const dataDevises = usePage().props.devises;

    const [deviseStatut, setDeviseStatut] = useState(Boolean(devise.statut));
    // const [formState, setFormState] = useRemember(
    //     {
    //         first_name: null,
    //         last_name: null,
    //     },
    //     "Devises/Create"
    // );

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

    const [devises, setDevises] = useState(
        dataDevises.map((devise) => ({
            id: devise.id,
            value: devise.id,
            label: `${devise.cur_nom} (${devise.cur_abbreviation})`,
        }))
    );

    // dataDevises.filter(d => d.id === devise.id)[0].id

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // console.log("Dev dta", Boolean(devise.statut))
        // console.log("Dev filter",
        // dataDevises.filter(
        //     (devise) =>
        //         devise
        //             .get_companies_relation[0]?.pivot.company_currency_default === 1
        // )[0].cur_abbreviation
        // )
    }, []);

    const {
        data,
        setData,
        put,
        processing,
        hasErrors,
        errors,
        isDirty,
        progress,
    } = useForm({
        devise: dataDevises.filter((d) => d.id === devise.currency_id)[0].id,
        taux: devise.taux,
        symbole: devise.symbole,
        position: devisesPosition.filter(
            (pos) => pos.value === devise.position
        )[0].value,
        statut: deviseStatut,
    });

    useEffect(() => {
        setData("statut", deviseStatut);
    }, [deviseStatut]);

    const handleUpdateDevise = (e) => {
        e.preventDefault();
        console.log(data);
        // console.log(progress.percentage);
        // alert("Form submitted");
        put(route("parametres.tresorerie.devises.update"), {
            // onError: (e) => console.log(e),
        });
    };

    return (
        <>
            <Head title={title} />
            {/* <Head title={title + categorie.cat_libelle} /> */}
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateDevise}>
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
                                            ast&eacute;risque (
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
                                                        <label htmlFor="compte_genre">
                                                            Devises{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="devise"
                                                            name="devise"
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
                                                            defaultValue={devises.filter(
                                                                (d) =>
                                                                    d.value ===
                                                                    devise.currency_id
                                                            )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataDevises.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataDevises.map(d => d.id))
                                                            // }
                                                            isDisabled
                                                            // escapeClearsValue={
                                                            //     true
                                                            // }
                                                            // backspaceRemovesValue
                                                            // isSearchable
                                                            // placeholder="Ajouter nouvelle unité monétaire"
                                                            // loadingMessage={() =>
                                                            //     "Recherche..."
                                                            // }
                                                            // noOptionsMessage={() => (
                                                            //     <>
                                                            //         <span>
                                                            //             Unité
                                                            //             monétaire
                                                            //             non
                                                            //             trouvée
                                                            //         </span>
                                                            //     </>
                                                            // )}
                                                            // onChange={(e) =>
                                                            //     setData(
                                                            //         "devise",
                                                            //         e.value
                                                            //     )
                                                            // }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.devise && (
                                                            <span className="error-msg">
                                                                {errors.devise}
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
                                                        <label htmlFor="taux">
                                                            Taux{" "}
                                                            {
                                                                dataDevises.filter(
                                                                    (devise) =>
                                                                        devise
                                                                            .get_companies_relation[0]
                                                                            ?.pivot
                                                                            .company_currency_default ===
                                                                        1
                                                                )[0].cur_nom
                                                            }
                                                            {" par défaut "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="taux"
                                                            name="taux"
                                                            className={
                                                                errors.taux
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="number"
                                                            placeholder="Taux de la devise"
                                                            value={
                                                                data.taux || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "taux",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.taux && (
                                                            <span className="error-msg">
                                                                {errors.taux}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="symbole">
                                                            Symbole{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="symbole"
                                                            name="symbole"
                                                            className={
                                                                errors.symbole
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Symbole; ex: $"
                                                            value={
                                                                data.symbole ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "symbole",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.symbole && (
                                                            <span className="error-msg">
                                                                {errors.symbole}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="position">
                                                            Position{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="position"
                                                            name="position"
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
                                                                devisesPosition
                                                            }
                                                            defaultValue={devisesPosition.filter(
                                                                (position) =>
                                                                    position.value ===
                                                                    devise.position
                                                            )}
                                                            // isClearable
                                                            isSearchable={false}
                                                            placeholder="Position"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            // noOptionsMessage={() => (
                                                            //     <>
                                                            //         <span>
                                                            //             Unité monétaire
                                                            //             non
                                                            //             trouvé
                                                            //         </span>{" "}
                                                            //     </>
                                                            // )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "position",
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

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="statut"
                                                        name="statut"
                                                        type="checkbox"
                                                        checked={data.statut}
                                                        onChange={(e) =>
                                                            setDeviseStatut(
                                                                (prevState) =>
                                                                    !prevState
                                                            )
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="statut"
                                                >
                                                    Rendre active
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
                                                disabled={
                                                    !isDirty || processing
                                                }
                                            >
                                                {processing
                                                    ? "Modif en cours..."
                                                    : "Modifier devise"}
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

DevisesEditPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdDevisesCreate}
        />
    </AppLayout>
);

export default DevisesEditPage;
