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

const title = "Modifier une catégorie des dépenses";
const subTitle = "Modifier une catégorie des dépenses";
// const page = "groupes";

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

const MPEditPage = ({ auth }) => {
    const { errors } = usePage().props;

    const modePaiement = usePage().props.modePaiement;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
    }, []);

    const [modePaiementStatus, setModePaiementStatus] = useState(
        Boolean(modePaiement.mp_statut)
    );

    useEffect(() => {
        setData("mp_statut", modePaiementStatus);
    }, [modePaiementStatus]);

    const { data, setData, put, processing, hasErrors, isDirty } = useForm({
        id: modePaiement.id,
        mp_designation: modePaiement.mp_designation,
        // cat_description: modePaiement.cat_rec_description,
        mp_statut: modePaiementStatus,
    });

    const handleUpdateModePaiement = (e) => {
        e.preventDefault();
        put(route("parametres.tresorerie.modes-paiement.update"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateModePaiement}>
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
                                                        <label htmlFor="mp_designation">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="mp_designation"
                                                            name="mp_designation"
                                                            className={
                                                                errors.mp_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Désignation de la mode de paiement"
                                                            value={
                                                                data.mp_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "mp_designation",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.mp_designation && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.mp_designation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="mp_statut"
                                                        name="mp_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.mp_statut
                                                        }
                                                        onChange={(e) =>
                                                            setModePaiementStatus(
                                                                (
                                                                    modePaiementStatus
                                                                ) =>
                                                                    !modePaiementStatus
                                                            )
                                                        }
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="mp_statut"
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
                                                    ? "Modif en cours..."
                                                    : "Modifier mode de paiement"}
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

MPEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesCreate}
        />
    </SiteLayout>
);

export default MPEditPage;
