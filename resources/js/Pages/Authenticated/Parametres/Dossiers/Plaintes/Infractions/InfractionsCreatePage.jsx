import "../../../../../../../css/admin/posts/tables.css";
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
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

import Select from "react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";

import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
    showDateNaissance,
    showDate,
    parseToDateObject,
    dateRangeOptions,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";
// import NoProductAlert from "./Partials/NoProductAlert";

import Chart from "react-apexcharts";

// const {data, setData}

const title = "Ajouter une nouvelle infraction";
// const subTitle = "Ajouter un groupe de compte";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdInfractionsCreate = [
    {
        text: "Réglages",
    },
    {
        text: "Dossiers",
    },
    {
        text: "Plaintes",
    },
    {
        text: "Infractions",
        link: "parametres.dossiers.plaintes.infractions.index",
    },
    // {
    //     text: "Dossiers",
    // },
    // {
    //     text: "Taxes",
    //     link: "parametres.tresorerie.taxes.index",
    // },

    // The latest will be the title page text
];

const InfractionsCreatePage = ({ auth }) => {
    const { errors } = usePage().props;
    const taxeRef = useRef();

    // const dataInfractions = usePage().props.infractions;

    // const [startDate, setStartDate] = useState(
    //     route().params.start_date
    //         ? parseToDateObject(route().params.start_date)
    //         : new Date()
    // );

    // const [endDate, setEndDate] = useState(
    //     route().params.end_date
    //         ? parseToDateObject(route().params.end_date)
    //         : null
    // );

    // const [clearing, setClearing] = useState(false);
    // const [isOnAllInfractions, setIsOnAllInfractions] = useState(true);

    // const [infractions, setInfractions] = useState(
    //     dataInfractions.map(({ id, vio_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: vio_nom,
    //     }))
    // );

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        // taxeRef.current.focus();
        registerLocale("fr", fr);
        // console.log("Cas", cas);
        // console.log("Violences", violences);
        // console.log("Route params: ", route().params);
        // console.log("Cas teest: ", cas_test);
    }, []);

    // useEffect(() => {
    //     setData("rpt_start_date", showDate(startDate));
    // }, [startDate]);

    // useEffect(() => {
    //     setData("rpt_end_date", showDate(endDate));
    // }, [endDate]);

    // const [taxeStatus, setTaxeStatus] = useState(true);

    // const initialData = {
    //     start_date: showDate(startDate),
    //     end_date: showDate(endDate),
    // };

    // useEffect(() => {
    //     setData("statut", taxeStatus);
    // }, [taxeStatus]);

    const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);

    const { data, setData, post, processing, hasErrors, isDirty } = useForm({
        vio_nom: "",
        vio_description: "",
        vio_statut: "",
        categorie_id: "",

        cat_inf_parente_show: false,
        cat_inf_parente: "",
        // rpt_end_date: showDate(endDate),
        // rpt_all_infractions: isOnAllInfractions,
        // infractions: [],
    });

    // const handleChangeDates = (dates) => {
    //     console.log(dates);
    //     const [start, end] = dates;

    //     setStartDate(start);
    //     setEndDate(end);

    //     setData("start_date", showDate(startDate));
    //     setData("end_date", showDate(endDate));

    //     console.log("Data on change: ", data);
    // };

    const handleAddInfraction = (e) => {
        e.preventDefault();
        console.log("Data on submit: ", data);
        post(route("parametres.dossiers.plaintes.infractions.store"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row ctn-br-rad body-before">
                        <form onSubmit={handleAddInfraction}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div className="cust-card-header">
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
                                    </div>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-md-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="vio_nom">
                                                            Désignation{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.vio_nom &&
                                                                "input-error"
                                                            }`}
                                                            name="vic_adresse"
                                                            id="vic_adresse"
                                                            value={
                                                                data.vio_nom
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "vio_nom",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="2"
                                                            placeholder="Désignation de l'infraction"
                                                        ></textarea>
                                                        {errors.vio_nom && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.vio_nom
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="vio_description">
                                                            Description{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.vio_description &&
                                                                "input-error"
                                                            }`}
                                                            name="vic_adresse"
                                                            id="vic_adresse"
                                                            value={
                                                                data.vio_description
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "vio_description",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="3"
                                                            placeholder="Description de l'infraction"
                                                        ></textarea>
                                                        {errors.vio_description && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.vio_description
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <div className="form-row d-flex">
                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id="rpt_all_infractions"
                                                            name="rpt_all_infractions"
                                                            type="checkbox"
                                                            checked={
                                                                data.rpt_all_infractions
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "rpt_all_infractions",
                                                                    !data.rpt_all_infractions
                                                                )
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="lbl-brand mb-0 ms-10px"
                                                        htmlFor="rpt_all_infractions"
                                                    >
                                                        Rapport sur toutes les
                                                        infractions
                                                    </label>
                                                </div>
                                            </div> */}



                                            {/* <div className="form-group d-flex align-items-center">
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
                                            </div> */}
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
                                                <span
                                                    className={"icon-save me-5px-forced"}
                                                ></span>{" "}
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter infraction"}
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
                    {/* <div className="row ctn-br-rad body-before"></div> */}
                </Container>
            </section>
        </>
    );
};

InfractionsCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInfractionsCreate}
        />
    </SiteLayout>
);

export default InfractionsCreatePage;
