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
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter une unité de mesure";
const subTitle = "Ajouter un unité de mesure";
const page = "mesures";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdMesuresCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },

    {
        text: "Unités de mesure",
        link: "parametres.catalogue.mesures.index",
    },
];

const UnitesMesureCreatePage = ({ auth }) => {
    const { errors } = usePage().props;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        // console.log(errors)
    }, []);

    // const initial = {
    //     nom: '',
    //     nom_court: '',
    //     store_id: null,
    // };

    // const [devise, setDevise] = useState(initial);
    const { data, setData, post, processing, hasErrors } = useForm("");

    const handleAddUniteMesure = (e) => {
        e.preventDefault();
        post(route("parametres.catalogue.mesures.store"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddUniteMesure}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card">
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
                                    <div className="cust-card-body">
                                        <div className="col-lg-8 p-0-forced">
                                            {/* <div className="colg-lg-6"> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="mesure_nom">
                                                            Nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="mesure_nom"
                                                            name="mesure_nom"
                                                            className={
                                                                errors.mesure_nom
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom de l'unité de mesure; ex: Kilogramme, Milligramme, Litre"
                                                            value={
                                                                data.mesure_nom ||
                                                                null
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "mesure_nom",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.mesure_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.mesure_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="mesure_short">
                                                            Symbole{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="mesure_short"
                                                            name="mesure_short"
                                                            className={
                                                                errors.mesure_short
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom court de l'unité de mesure; ex: kg, mg, l"
                                                            value={
                                                                data.mesure_short ||
                                                                null
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "mesure_short",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.mesure_short && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.mesure_short
                                                                }
                                                            </span>
                                                        )}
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
                                                    : "Ajouter mesure"}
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

UnitesMesureCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdMesuresCreate}
        />
    </SiteLayout>
);

export default UnitesMesureCreatePage;
