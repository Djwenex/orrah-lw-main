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
import { screenLoaderFadeOutAnimation, handleGoBack, scrollToTop } from "@/Helpers/Helpers";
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

const breadcrumdRubriquesCreate = [
    // {
    //     text: "Réglages",
    // },
    // {
    //     text: "Catalogue",
    // },
    {
        text: "Rubriques",
        link: "admin.rubriques.index",
    },

    // The latest will be the title page text
];

const RubriquesEditPage = ({ auth, rubrique }) => {
    // const { errors } = usePage().props;
    // const rubrique = usePage().props.rubrique;
    const dataCategories = usePage().props.rubriques;
    const dataAllRubriques = usePage().props.allRubriques;

    const categorieNomRef = useRef();

    const [rangs, setRangs] = useState(
        dataAllRubriques.map((rub, index) => ({
            index,
            id: index+1,
            value: index+1,
            label: index+1,
        }))
    );
    const [categories, setCategories] = useState(
        dataCategories.map((rub, index) => ({
            index,
            id: rub.ID,
            value: rub.ID,
            label: rub.rub_libelle,
        }))
    );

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
        scrollToTop();
        screenLoaderFadeOutAnimation();

        // setCategories(
        //     dataCategories.map((rub, index) => ({
        //         index,
        //         id: rub.ID,
        //         value: rub.ID,
        //         label: rub.rub_libelle,
        //     }))
        // );

        categorieNomRef.current.focus();
        console.log("Rub: ", rubrique)
    }, []);

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(rubrique.rub_parent_id != null && true);

    const initialData = {
        id: rubrique.ID,
        rub_libelle: rubrique.rub_libelle,
        rub_description: rubrique.rub_description,
        rub_status: Boolean(rubrique.rub_status),
        rub_parente_show: isParentCategorieShown,
        rub_parent_id: parseInt(rubrique.rub_parent_id),
        rub_rank: parseInt(rubrique.rub_rank),
        rub_home_index: Boolean(rubrique.rub_home_index),
    };

    const { data, setData, put, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    const handleChangeCategorieParente = (e) => {
        setData("rub_parent_id", e.value);
        console.log(e);
    };

    const handleUpdateRubrique = (e) => {
        e.preventDefault();
        put(route("admin.rubriques.update"), {
            preserveScroll: true,
        });
        console.log(data);
    };

    useEffect(() => {
        setData("rub_parente_show", isParentCategorieShown);
    }, [isParentCategorieShown]);

    return (
        <>
            <Head title={t(title)} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateRubrique}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="shadow-none cust-card">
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
                                                <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="rub_libelle">
                                                            D&eacute;signation
                                                            de la rubrique{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={
                                                                categorieNomRef
                                                            }
                                                            id="rub_libelle"
                                                            name="rub_libelle"
                                                            className={
                                                                errors.rub_libelle
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="D&eacute;signation de la rubrique"
                                                            value={
                                                                data.rub_libelle ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "rub_libelle",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />

                                                        {errors.rub_libelle && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rub_libelle
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="rub_description">
                                                            Description
                                                        </label>
                                                        <textarea
                                                            id="rub_description"
                                                            name="rub_description"
                                                            className={
                                                                errors.rub_description
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder="Description de la catégorie"
                                                            onChange={(e) =>
                                                                setData(
                                                                    "rub_description",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            value={
                                                                data.rub_description ||
                                                                ""
                                                            }
                                                        ></textarea>
                                                        {errors.rub_description && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rub_description
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="rub_status"
                                                        name="rub_status"
                                                        type="checkbox"
                                                        checked={
                                                            data.rub_status
                                                        }
                                                        onChange={(e) => {
                                                            // console.log(e.target.checked);
                                                            setData(
                                                                "rub_status",
                                                                !data.rub_status
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="mb-0 lbl-brand ms-10px"
                                                    htmlFor="rub_status"
                                                >
                                                    Rendre active
                                                </label>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="rub_parente_show"
                                                        name="rub_parente_show"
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
                                                                "rub_parente_show",
                                                                isParentCategorieShown
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>

                                                <label
                                                    className="mb-0 lbl-brand ms-10px"
                                                    htmlFor="rub_parente_show"
                                                >
                                                    Ajouter comme sous-rubrique
                                                </label>
                                            </div>

                                            {isParentCategorieShown && (
                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="rub_parent_id">
                                                                Rubrique
                                                                parente{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="rub_parent_id"
                                                                name="rub_parent_id"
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
                                                                defaultValue={categories.filter(cat => cat.value === rubrique.rub_parent_id)}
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
                                                                            Rubrique parente
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}

                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "rub_parent_id",
                                                                        e.value
                                                                    )
                                                                }
                                                                // isMulti={true}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {errors.rub_parent_id && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.rub_parent_id
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            <hr />

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="rub_home_index"
                                                        name="rub_home_index"
                                                        type="checkbox"
                                                        checked={
                                                            data.rub_home_index
                                                        }
                                                        onChange={(e) => {
                                                            // console.log(e.target.checked);
                                                            setData(
                                                                "rub_home_index",
                                                                !data.rub_home_index
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="mb-0 lbl-brand ms-10px"
                                                    htmlFor="rub_home_index"
                                                >
                                                    Indexer à la page d'accueil
                                                </label>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="rub_rank">
                                                            Rang de la rubrique à l'accueil
                                                        </label>
                                                        <Select
                                                            isDisabled={!data.rub_home_index}
                                                            id="rub_rank"
                                                            name="rub_rank"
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
                                                            options={rangs}
                                                            defaultValue={rangs.filter(r => r.value === rubrique.rub_rank)}
                                                            // isClearable
                                                            isSearchable
                                                            placeholder="Rang de la rubrique"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Rang
                                                                        non
                                                                        trouvé.
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "rub_rank",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={true}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.rub_rank && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rub_rank
                                                                }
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
                                                disabled={!isDirty || processing}
                                            >
                                                {processing
                                                    ? "Modif..."
                                                    : "Modifier rubrique"}
                                            </button>
                                            <Link
                                                // onClick={
                                                //     handleAnnulerAjoutCompte
                                                // }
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

RubriquesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdRubriquesCreate}
        />
    </SiteLayout>
);

export default RubriquesEditPage;
