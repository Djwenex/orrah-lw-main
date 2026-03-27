import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter un type de produit";
const subTitle = "Ajouter un type de produit";
const page = "types";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdTypesCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },
    {
        text: "Types",
        link: "parametres.catalogue.types.index",
    },

    // The latest will be the title page text
];

const TypesCreatePage = ({ auth }) => {
    const { errors } = usePage().props;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
    }, []);

    const initialData = {
        type_nom: "",
        type_description: "",
        // type_parente: null,
        type_statut: true,
    };

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);
    const { data, setData, post, processing, hasErrors } = useForm(initialData);

    const handleAddCategorie = (e) => {
        e.preventDefault();
        post(route("parametres.catalogue.types.store"));
        console.log(data);
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddCategorie}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card">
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
                                    <div className="cust-card-body">
                                        <div className="col-lg-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="type_nom">
                                                            Nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="type_nom"
                                                            name="type_nom"
                                                            className={
                                                                errors.type_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom du type de produit"
                                                            value={
                                                                data.type_nom ||
                                                                null
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "type_nom",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.type_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.type_nom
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
                                                            id="type_description"
                                                            name="type_description"
                                                            className={
                                                                errors.type_description
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="text"
                                                            placeholder="Description du type de produit"
                                                            onChange={(e) =>
                                                                setData(
                                                                    "type_description",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            value={
                                                                data.type_description ||
                                                                null
                                                            }
                                                        ></textarea>
                                                        {errors.type_description && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.type_description
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group d-flex align-items-center">
                                                        <label className="switch">
                                                            <input
                                                                // disabled
                                                                id="type_statut"
                                                                name="type_statut"
                                                                type="checkbox"
                                                                checked={
                                                                    data.type_statut
                                                                }
                                                                onChange={(
                                                                    e
                                                                ) => {
                                                                    setData(
                                                                        "type_statut",
                                                                        !data.type_statut
                                                                    );
                                                                }}
                                                            />
                                                            <span className="slider round icon-check3"></span>
                                                        </label>
                                                        <label
                                                            className="lbl-brand mb-0 ms-10px"
                                                            htmlFor="type_statut"
                                                        >
                                                            Rendre actif
                                                        </label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="cust-card-footer">
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={processing}
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter type"}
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

TypesCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdTypesCreate} />
    </SiteLayout>
);

export default TypesCreatePage;
