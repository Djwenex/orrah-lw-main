// import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, scrollToTop } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Modifier une catégorie des dépenses";
const subTitle = "Modifier une catégorie des dépenses";
const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdGroupesCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Trésorerie",
        // link: "grc.comptes.index",
    },
    {
        text: "Catégories des dépenses",
        link: "parametres.tresorerie.depenses.categories.index",
    },

    // The latest will be the title page text
];

const CategoriesDepensesEditPage = ({ auth }) => {
    const { errors } = usePage().props;

    const categorieDepense = usePage().props.categorieDepense;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
    }, []);

    const [catDepenseStatus, setCatDepenseStatus] = useState(
        Boolean(categorieDepense.cat_dep_statut)
    );

    useEffect(() => {
        setData("cat_depense_statut", catDepenseStatus);
    }, [catDepenseStatus]);

    const { data, setData, put, processing, hasErrors, isDirty } = useForm(
        {
            id: categorieDepense.id,
            cat_designation: categorieDepense.cat_dep_designation,
            cat_description: categorieDepense.cat_dep_description,
            cat_depense_statut: catDepenseStatus,
        }
    );

    const handleUpdateGroupeCompte = (e) => {
        e.preventDefault();
        put(route("parametres.comptes.groupes.update"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateGroupeCompte}>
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
                                        <div className="col-md-8 p-0-forced">

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cat_designation">
                                                            Désignation du groupe{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="cat_designation"
                                                            name="cat_designation"
                                                            className={
                                                                errors.cat_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Désignation de la catégorie des dépenses"
                                                            value={
                                                                data.cat_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cat_designation",
                                                                    e.currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="cat_description">
                                                            Description
                                                        </label>
                                                        <textarea
                                                            id="cat_description"
                                                            name="cat_description"
                                                            className={
                                                                errors.cat_description
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder="Description de la catégorie des dépenses"
                                                            onChange={(e) =>
                                                                setData(
                                                                    "cat_description",
                                                                    e.currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            value={
                                                                data.cat_description ||
                                                                ""
                                                            }
                                                        ></textarea>
                                                        {errors.cat_description && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.cat_description
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="cat_statut"
                                                        name="cat_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.cat_depense_statut
                                                        }
                                                        onChange={(e) =>
                                                            setCatDepenseStatus(
                                                                catDepenseStatus =>
                                                                !catDepenseStatus
                                                            )
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="cat_statut"
                                                >
                                                    Rendre active
                                                </label>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cust-card-footer">
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={!isDirty | processing}
                                            >
                                                {processing
                                                    ? "Modification en cours..."
                                                    : "Modifier catégorie de dépenses"}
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

CategoriesDepensesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesCreate}
        />
    </SiteLayout>
);

export default CategoriesDepensesEditPage;
