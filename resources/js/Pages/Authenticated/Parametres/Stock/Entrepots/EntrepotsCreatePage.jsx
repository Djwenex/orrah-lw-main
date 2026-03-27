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

import Select from "react-select";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, scrollToTop, lowercasing } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter un entrepot";
const subTitle = "Ajouter un entrepot";
const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdEntrepotsCreate = [
    {
        text: "Réglages",
        // "link" : "produits.index"
    },
    {
        text: "Stock",
        // "link" : "produits.index"
    },
    {
        text: "Entrepots",
        "link" : "parametres.stock.entrepots.index"
    },

    // The latest will be the title page text
];

const EntrepotsCreatePage = ({ auth }) => {
    const { errors } = usePage().props;
    const nomEntrepotRef = useRef();

    const [entrepotStatus, setEntrepotStatus] = useState(true);

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        nomEntrepotRef.current.focus();
    }, []);



    const initialData = {
        entrepot_designation: "",
        entrepot_description: "",
        entrepot_statut: entrepotStatus,

        entrepot_adresse: "",
        entrepot_code_postal: "",
        entrepot_ville: "",
        entrepot_pays: "",
    };

    // const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);
    const { data, setData, post, processing, hasErrors } = useForm(initialData);

    const handleAddEntrepot = (e) => {
        e.preventDefault();
        post(route("parametres.stock.entrepots.store"), {
            preserveScroll: true
        });
        console.log(data);
    };

    useEffect(() => {
        setData("entrepot_statut", entrepotStatus);
    }, [entrepotStatus]);



    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddEntrepot}>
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
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_designation">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={nomEntrepotRef}
                                                            id="entrepot_designation"
                                                            name="entrepot_designation"
                                                            className={
                                                                errors.entrepot_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Désignation de l'entrepot"
                                                            value={
                                                                data.entrepot_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "entrepot_designation",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.entrepot_designation && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot_designation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="entrepot_statut"
                                                        name="categorie_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.entrepot_statut
                                                        }
                                                        onChange={(e) =>
                                                            setEntrepotStatus(
                                                                (
                                                                    entrepotStatus
                                                                ) =>
                                                                    !entrepotStatus
                                                            )
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="entrepot_statut"
                                                >
                                                    Rendre actif
                                                </label>
                                            </div>
                                        </div>

                                        <div className="col-md-8 p-0">
                                            <hr />
                                        </div>

                                        <div className="col-md-8 p-0">
                                            {/* <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Adresse de facturation{" "}

                                            </h5> */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_adresse">
                                                            Adresse
                                                        </label>
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name="entrepot_adresse"
                                                            id="entrepot_adresse"
                                                            value={
                                                                data.entrepot_adresse
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "entrepot_adresse",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Adresse"
                                                        ></textarea>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_code_postal">
                                                            Code postal
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.entrepot_code_postal
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="entrepot_code_postal"
                                                            id="entrepot_code_postal"
                                                            placeholder={
                                                                "Code postal"
                                                            }
                                                            value={
                                                                data.entrepot_code_postal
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
                                                        {errors.entrepot_code_postal && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot_code_postal
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_pays">
                                                            Pays{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="entrepot_pays"
                                                            name="entrepot_pays"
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
                                                            placeholder="Pays"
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
                                                                    "entrepot_pays",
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
                                                        <label htmlFor="entrepot_ville">
                                                            Ville
                                                        </label>
                                                        <input
                                                            className={
                                                                errors.entrepot_ville
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            name="entrepot_ville"
                                                            id="entrepot_ville"
                                                            placeholder={
                                                                "Ville"
                                                            }
                                                            value={
                                                                data.entrepot_ville
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "entrepot_ville",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.entrepot_ville && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot_ville
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="cust-card-footer p-sticky for-p-sticky">
                                            <span className="rounded__design__left"></span>
                                            <span className="rounded__design__right"></span>
                                            <div className="col-lg-12 p-0-forced">
                                                <button
                                                    className="btn btn-brand-xs btn-br-xs"
                                                    type="submit"
                                                    disabled={processing}
                                                >
                                                    {processing
                                                        ? "Ajout en cours..."
                                                        : "Ajouter entrepot"}
                                                </button>
                                                <Link
                                                    onClick={handleGoBack}
                                                    className="btn btn-brand-xs btn-br-xs btn-xs-cancel"
                                                    as="button"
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

EntrepotsCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdEntrepotsCreate}
        />
    </AppLayout>
);

export default EntrepotsCreatePage;
