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
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter un groupe de compte";
const subTitle = "Ajouter un groupe de compte";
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
        text: "Modes de paiement",
        link: "parametres.tresorerie.modes-paiement.index",
    },

    // The latest will be the title page text
];

const MPCreatePage = ({ auth }) => {
    const { errors } = usePage().props;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
    }, []);

    const [groupeStatus, setGroupeStatus] = useState(true);

    const initialData = {
        groupe_designation: "",
        groupe_description: "",
        groupe_statut: groupeStatus,
    };

    useEffect(() => {
        setData("groupe_statut", groupeStatus);
    }, [groupeStatus]);

    const { data, setData, post, processing, hasErrors, isDirty } =
        useForm(initialData);

    const handleAddModePaiement = (e) => {
        e.preventDefault();
        post(route("parametres.tresorerie.modes-paiement.store"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddModePaiement}>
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
                                                        <label htmlFor="groupe_designation">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="groupe_designation"
                                                            name="groupe_designation"
                                                            className={
                                                                errors.groupe_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Désignation de la mode de paiement"
                                                            value={
                                                                data.groupe_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "groupe_designation",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.groupe_designation && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.groupe_designation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>



                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="groupe_statut"
                                                        name="groupe_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.groupe_statut
                                                        }
                                                        onChange={(e) =>
                                                            setGroupeStatus(
                                                                (
                                                                    groupeStatus
                                                                ) =>
                                                                    !groupeStatus
                                                            )
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="groupe_statut"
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
                                                disabled={!isDirty | processing}
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter mode de paiement"}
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

MPCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesCreate}
        />
    </SiteLayout>
);

export default MPCreatePage;
