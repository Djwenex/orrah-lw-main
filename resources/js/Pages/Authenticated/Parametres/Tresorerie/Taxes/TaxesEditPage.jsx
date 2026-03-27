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
import { useRef } from "react";
// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Modifier taxe: ";
// const subTitle = "Modifier une catégorie des dépenses";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdTaxesEdit = [
    {
        text: "Réglages",
    },
    {
        text: "Trésorerie",
        // link: "grc.comptes.index",
    },
    {
        text: "Taxes",
        link: "parametres.tresorerie.taxes.index",
    },
    // The latest will be the title page text
];

const TaxesEditPage = ({ auth }) => {
    const taxeRef = useRef();
    // const { errors } = usePage().props;
    const taxe = usePage().props.taxe;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        taxeRef.current.focus();
    }, []);

    const [taxeStatus, setTaxeStatus] = useState(
        Boolean(taxe.statut)
    );

    useEffect(() => {
        setData("statut", taxeStatus);
    }, [taxeStatus]);

    const { data, setData, put, processing, errors, hasErrors, isDirty } = useForm(
        {
            id: taxe.id,
            pourcentage: taxe.pourcentage,
            statut: taxeStatus,
        }
    );

    const handleUpdateTaxe = (e) => {
        e.preventDefault();
        put(route("parametres.tresorerie.taxes.update"));
    };

    return (
        <>
            <Head title={title +taxe.pourcentage +"%"} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateTaxe}>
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
                                                        <label htmlFor="pourcentage">
                                                            Pourcentage{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <div className="input-group d-flex">
                                                            <input
                                                                id="pourcentage"
                                                                name="pourcentage"
                                                                ref={taxeRef}
                                                                className={
                                                                    errors.taxe
                                                                        ? "input-brand-sm form-control br-xs input-error"
                                                                        : "input-brand-sm form-control br-xs"
                                                                }
                                                                // className="input-brand-sm form-control br-xs"
                                                                type="number"
                                                                placeholder="Poucentage"
                                                                value={
                                                                    data.pourcentage ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "pourcentage",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    // disabled
                                                                    className="input-brand-sm br-xs"
                                                                    id="categorie_parente"
                                                                    name="categorie_parente"
                                                                >
                                                                    %
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.pourcentage && (
                                                            <span className="error-msg">
                                                                {errors.pourcentage}
                                                            </span>
                                                        )}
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
                                                            setTaxeStatus(
                                                                (taxeStatus) =>
                                                                    !taxeStatus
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
                                                disabled={!isDirty | processing}
                                            >
                                                {processing
                                                    ? "Modif en cours..."
                                                    : "Modifier taxe"}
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

TaxesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdTaxesEdit}
        />
    </SiteLayout>
);

export default TaxesEditPage;
