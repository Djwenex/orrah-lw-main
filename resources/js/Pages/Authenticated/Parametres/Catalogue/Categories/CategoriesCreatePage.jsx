import React, {
    Suspense,
    lazy,
    useRef,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";
import Select from "react-select";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";
// import NoProductAlert from "./Partials/NoProductAlert";
import { useLaravelReactI18n } from "laravel-react-i18n";
import Container from "@/Components/Main/Container";
// const {data, setData}

const title = "Add a product category";
const subTitle = "Add a product category";
const page = "categories";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdCatCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },
    {
        text: "Catégories",
        link: "parametres.catalogue.categories.index",
    },

    // The latest will be the title page text
];

const CategoriesCreatePage = ({ auth }) => {
    // const { errors } = usePage().props;
    const dataCategories = usePage().props.categories;

    const categorieNomRef = useRef();

    const [categories, setCategories] = useState([]);

    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    useEffect(() => {
        screenLoaderFadeOutAnimation();

        setCategories(
            dataCategories.map((d, index) => ({
                index,
                id: d.id,
                value: d.id,
                label: d.cat_libelle,
            }))
        );

        categorieNomRef.current.focus();
    }, []);

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);

    const initialData = {
        categorie_nom: "",
        categorie_description: "",
        categorie_statut: true,
        categorie_parente_show: false,
        categorie_parente: "",
    };

    const { data, setData, post, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    const handleChangeCategorieParente = (e) => {
        setData("categorie_parente", e.value);
        console.log(e);
    };

    const handleAddCategorie = (e) => {
        e.preventDefault();
        post(route("parametres.catalogue.categories.store"));
        console.log(data);
    };

    useEffect(() => {
        setData("categorie_parente_show", isParentCategorieShown);
    }, [isParentCategorieShown]);

    return (
        <>
            <Head title={t(title)} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddCategorie}>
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
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="categorie_nom">
                                                            Nom de
                                                            cat&eacute;gorie{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={
                                                                categorieNomRef
                                                            }
                                                            id="categorie_nom"
                                                            name="categorie_nom"
                                                            className={
                                                                errors.categorie_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom de catégorie"
                                                            value={
                                                                data.categorie_nom ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "categorie_nom",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />

                                                        {errors.categorie_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.categorie_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="categorie_description">
                                                            Description
                                                        </label>
                                                        <textarea
                                                            id="categorie_description"
                                                            name="categorie_description"
                                                            className={
                                                                errors.categorie_description
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder="Description de la catégorie"
                                                            onChange={(e) =>
                                                                setData(
                                                                    "categorie_description",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            value={
                                                                data.categorie_description ||
                                                                ""
                                                            }
                                                        ></textarea>
                                                        {errors.categorie_description && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.categorie_description
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                {/* <input
													id="categorie_statut"
													name="categorie_statut"
													type="checkbox"
													checked={
														data.categorie_statut
													}
													onChange={(e) => {
														setData(
															"categorie_statut",
															!data.categorie_statut
														);
													}}
												/> */}

                                                <label className="switch">
                                                    <input
                                                        id="categorie_statut"
                                                        name="categorie_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.categorie_statut
                                                        }
                                                        onChange={(e) => {
                                                            // console.log(e.target.checked);
                                                            setData(
                                                                "categorie_statut",
                                                                !data.categorie_statut
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="categorie_statut"
                                                >
                                                    Rendre active
                                                </label>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="categorie_parente_show"
                                                        name="categorie_parente_show"
                                                        type="checkbox"
                                                        checked={
                                                            isParentCategorieShown
                                                        }
                                                        onChange={(e) => {
                                                            setIsParentCategorieShown(
                                                                (
                                                                    isParentCategorieShown
                                                                ) =>
                                                                    !isParentCategorieShown
                                                            );
                                                            setData(
                                                                "categorie_parente_show",
                                                                isParentCategorieShown
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>

                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="categorie_parente_show"
                                                >
                                                    Ajouter comme
                                                    sous-cat&eacute;gorie
                                                </label>
                                            </div>

                                            {isParentCategorieShown && (
                                                <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                <div className="form-group">
                                                    <label htmlFor="categorie_parente">
                                                        Cat&eacute;gorie parente
                                                    </label>
                                                    <Select
                                                        id="categorie_parente"
                                                        name="categorie_parente"
                                                        className="custom-select-container"
                                                        classNamePrefix="custom-select"
                                                        classNames={{
                                                            control: (state) =>
                                                                state.isFocused
                                                                    ? "is__focused"
                                                                    : "",
                                                        }}
                                                        // ref={selectFournisseursInputRef}
                                                        options={categories}
                                                        // isClearable
                                                        isSearchable
                                                        placeholder="S&eacute;lectionner
															la catégorie parente"
                                                        loadingMessage={() =>
                                                            "Recherche..."
                                                        }
                                                        noOptionsMessage={() => (
                                                            <>
                                                                <span>
                                                                    Catégorie
                                                                    non trouvée.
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
                                                                "categorie_parente",
                                                                e.value
                                                            )
                                                        }
                                                        // isMulti={true}
                                                        // onSelectResetsInput={
                                                        //     true
                                                        // }
                                                    />
                                                    {errors.categorie_parente && (
                                                        <span className="error-msg">
                                                            {
                                                                errors.categorie_parente
                                                            }
                                                        </span>
                                                    )}
                                                </div>
                                                </div>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="cust-card-footer">
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={
                                                    !isDirty || processing
                                                }
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter catégorie"}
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
                        </form>
                    </div>
                </Container>
            </section>
        </>
    );
};

CategoriesCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdCatCreate} />
    </SiteLayout>
);

export default CategoriesCreatePage;
