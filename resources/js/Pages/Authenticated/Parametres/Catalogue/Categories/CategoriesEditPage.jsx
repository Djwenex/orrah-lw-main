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
import Select from "react-select";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Modifier catégorie de produit: ";
const subTitle = "Modifier catégorie de produit";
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

const CategoriesEditPage = ({ auth }) => {
    // const { errors } = usePage().props;
    const categorie = usePage().props.categorie;
    const dataCategories = usePage().props.categories;

    const categorieNomRef = useRef();

    const [categories, setCategories] = useState(
        dataCategories.map(({ id, cat_libelle }, index) => ({
            index,
            id,
            value: id,
            label: cat_libelle,
        }))
    );

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);

    useEffect(() => {
        categorieNomRef.current.focus();

        categorie.cat_parent_id !== null
            ? setIsParentCategorieShown(true)
            : setIsParentCategorieShown(false);

        screenLoaderFadeOutAnimation();

        // setCategories(
        //     dataCategories.map(({id, cat_libelle}, index) => ({
        //         index,
        //         id,
        //         value: id,
        //         label: cat_libelle,
        //     }))
        // );
    }, []);

    // console.log("Cats", categories);
    //     console.log(categorie);
    //     console.log(categories.filter(
    //         cat =>
    //             cat.id ===
    //             categorie.cat_parent_id
    //     ));

    // const [isParentCategorieShown, setIsParentCategorieShown] = useState(Boolean(categorie.cat_parent_id));

    // const initialData = {
    //     categorie_nom: "",
    //     categorie_description: "",
    //     categorie_statut: true,
    //     categorie_parente_show: false,
    //     categorie_parente: null,
    // };

    const { data, setData, put, processing, errors, hasErrors, isDirty } =
        useForm({
            id: categorie.id,
            categorie_nom: categorie.cat_libelle,
            categorie_description: categorie.cat_description,
            categorie_statut: Boolean(categorie.cat_statut),
            categorie_parente_show:
                categorie.cat_parent_id !== null ? true : false,
            categorie_parente: categorie.cat_parent_id,
        });

    const handleChangeCategorieParente = (e) => {
        setData("categorie_parente", e.value);
        // console.log(e);
    };

    const handleChangeCategorieParenteShown = (e) => {
        setIsParentCategorieShown(
            (isParentCategorieShown) => !isParentCategorieShown
        );

        // setData(
        //     "categorie_parente_show",
        //     isParentCategorieShown
        // );
    };

    const handleUpdateCategorie = (e) => {
        e.preventDefault();
        put(route("parametres.catalogue.categories.update"));
        console.log(data);
    };

    useEffect(() => {
        setData("categorie_parente_show", isParentCategorieShown);
    }, [isParentCategorieShown]);

    return (
        <>
            <Head title={title + categorie.cat_libelle} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateCategorie}>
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
                                                        onChange={
                                                            handleChangeCategorieParenteShown
                                                        }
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
                                                                Cat&eacute;gorie
                                                                parente
                                                            </label>
                                                            <Select
                                                                id="categorie_parente"
                                                                name="categorie_parente"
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
                                                                    categories
                                                                }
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
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                        <Link
                                                                            href={route(
                                                                                "produits.categories.create"
                                                                            )}
                                                                        >
                                                                            Ajouter
                                                                        </Link>
                                                                    </>
                                                                )}
                                                                onChange={
                                                                    handleChangeCategorieParente
                                                                }
                                                                // isMulti={true}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                                defaultValue={categories.filter(
                                                                    (cat) =>
                                                                        cat.id ===
                                                                        categorie.cat_parent_id
                                                                )}
                                                                // isOptionSelected={}
                                                                // defaultInputValue=""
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
                                                    ? "Modification en cours..."
                                                    : "Modifier catégorie"}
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

CategoriesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdCatCreate} />
    </SiteLayout>
);

export default CategoriesEditPage;
