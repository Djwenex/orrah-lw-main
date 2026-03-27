import "../../../../../css/admin/posts/tables.css";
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
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
    showDateNaissance,
    showDate,
    parseToDateObject,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";
// import NoProductAlert from "./Partials/NoProductAlert";

import Chart from "react-apexcharts";

// const {data, setData}

const title = "Rapport de cas enregistrés";
// const subTitle = "Ajouter un groupe de compte";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdTaxesCreate = [
    {
        text: "Rapports",
    },
    {
        text: "Dossiers",
    },
    // {
    //     text: "Taxes",
    //     link: "parametres.tresorerie.taxes.index",
    // },

    // The latest will be the title page text
];

const CasEnregistresPage = ({ auth, cas, violences, cas_test, violences_test }) => {
    const { errors } = usePage().props;
    const taxeRef = useRef();

    var options = {
        series: [
            {
                name: "Income",
                type: "column",
                data: [1.4, 2, 2.5, 1.5, 2.5, 2.8, 3.8, 4.6],
            },
            {
                name: "Cashflow",
                type: "column",
                data: [1.1, 3, 3.1, 4, 4.1, 4.9, 6.5, 8.5],
            },
            {
                name: "Revenue",
                type: "line",
                data: [20, 29, 37, 36, 44, 45, 50, 58],
            },
        ],
        chart: {
            height: 350,
            type: "line",
            stacked: false,
        },
        dataLabels: {
            enabled: false,
        },
        stroke: {
            width: [1, 1, 4],
        },
        title: {
            text: "XYZ - Stock Analysis (2009 - 2016)",
            align: "left",
            offsetX: 110,
        },
        xaxis: {
            // show:false,
            categories: [2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016],
        },
        yaxis: [
            {
                axisTicks: {
                    show: true,
                },
                axisBorder: {
                    show: true,
                    color: "#008FFB",
                },
                labels: {
                    // show: false,
                    style: {
                        colors: "#008FFB",
                    },
                },
                title: {
                    enabled: false,
                    text: "Income (thousand crores)",
                    style: {
                        color: "#008FFB",
                    },
                },
                tooltip: {
                    enabled: true,
                },
            },
            {
                seriesName: "Income",
                opposite: true,
                axisTicks: {
                    show: true,
                },
                axisBorder: {
                    show: true,
                    color: "#00E396",
                },
                labels: {
                    style: {
                        colors: "#00E396",
                    },
                },
                title: {
                    text: "Operating Cashflow (thousand crores)",
                    style: {
                        color: "#00E396",
                    },
                },
            },
            {
                seriesName: "Revenue",
                opposite: true,
                axisTicks: {
                    show: true,
                },
                axisBorder: {
                    show: true,
                    color: "#FEB019",
                },
                labels: {
                    style: {
                        colors: "#FEB019",
                    },
                },
                title: {
                    text: "Revenue (thousand crores)",
                    style: {
                        color: "#FEB019",
                    },
                },
            },
        ],
        tooltip: {
            fixed: {
                enabled: true,
                position: "topLeft", // topRight, topLeft, bottomRight, bottomLeft
                offsetY: 30,
                offsetX: 60,
            },
        },
        legend: {
            horizontalAlign: "left",
            offsetX: 40,
        },
    };

    const chartDonutOptions = {
        // Define your chart options here
        // labels: ['Apple', 'Mango', 'Orange', 'Watermelon'],
        labels: [...violences.map((vio, index) => vio.vio_nom)],

        chart: {
            type: "donut",
            fontFamily: "Inter, sans-serif",
        },
        theme: {
            mode: "light",
            monochrome: {
                enabled: true,
                color: "#057cb3",
                shadeTo: "light",
                shadeIntensity: 0.65,
            },
        },
        plotOptions: {
            pie: {
                startAngle: 0,
                endAngle: 360,
                expandOnClick: true,
                offsetX: 0,
                offsetY: 0,
                customScale: 1,
                dataLabels: {
                    offset: 0,
                    minAngleToShowLabel: 10,
                },

                labels: {
                    show: true,
                    name: {
                        show: true,
                        fontSize: "20px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                        color: "#000",
                        offsetY: -10,
                        formatter: function (val) {
                            return val;
                        },
                    },
                    value: {
                        show: true,
                        fontSize: "16px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 700,
                        color: "#000",
                        offsetY: 16,
                        formatter: function (val) {
                            return val;
                        },
                    },
                    total: {
                        show: true,
                        showAlways: true,
                        label: "Total",
                        fontSize: "22px",
                        fontFamily: "Inter, sans-serif",
                        fontWeight: 600,
                        color: "#373d3f",
                        formatter: function (w) {
                            return w.globals.seriesTotals.reduce((a, b) => {
                                return a + b;
                            }, 0);
                        },
                    },
                },
                donut: {
                    size: "50%",
                    background: "transparent",
                    labels: {
                        show: true,
                        name: {
                            show: true,
                            fontSize: "10px",
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 600,
                            color: "#000",
                            offsetY: -5,
                            formatter: function (val) {
                                return val;
                            },
                        },
                        value: {
                            show: true,
                            fontSize: "12px",
                            fontFamily: "Inter, sans-serif",
                            fontWeight: 600,
                            color: "#000",
                            offsetY: 5,
                            formatter: function (val) {
                                return val;
                            },
                        },
                        total: {
                            show: true,
                            showAlways: false,
                            label: "Total",
                            fontSize: "12px",
                            fontFamily: "Inter, sans-serif",
                            width: 40,
                            fontWeight: 600,
                            color: "#373d3f",
                            formatter: function (w) {
                                return w.globals.seriesTotals.reduce((a, b) => {
                                    return a + b;
                                }, 0);
                            },
                        },
                    },
                },
            },
        },
        title: {
            text: "Cas enregistrés",
            align: "left",
        },
        series: [
            ...violences.map((vio, index) => vio.get_plaintes_relation_count),
        ],
        legend: {
            show: false,
            showForSingleSeries: true,
            showForNullSeries: true,
            showForZeroSeries: true,
            position: "bottom",
            horizontalAlign: "center",
            floating: false,
            fontSize: "14px",
            fontFamily: "Helvetica, Arial",
            fontWeight: 400,
            formatter: undefined,
            inverseOrder: false,
            width: undefined,
            height: 20,
            tooltipHoverFormatter: undefined,
            customLegendItems: [],
            offsetX: 0,
            offsetY: 0,
            labels: {
                colors: undefined,
                useSeriesColors: false,
            },
        },
        markers: {
            width: 12,
            height: 12,
            strokeWidth: 0,
            strokeColor: "#fff",
            fillColors: undefined,
            radius: 12,
            customHTML: undefined,
            onClick: undefined,
            offsetX: 0,
            offsetY: 0,
        },
        itemMargin: {
            horizontal: 5,
            vertical: 0,
        },
        onItemClick: {
            toggleDataSeries: true,
        },
        onItemHover: {
            highlightDataSeries: true,
        },
    };

    const [startDate, setStartDate] = useState(
        route().params.start_date
            ? parseToDateObject(route().params.start_date)
            : new Date()
    );

    const [endDate, setEndDate] = useState(
        route().params.end_date
            ? parseToDateObject(route().params.end_date)
            : null
    );
    const [clearing, setClearing] = useState(false);

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        // taxeRef.current.focus();
        registerLocale("fr", fr);
        console.log("Cas", cas);
        console.log("Violences", violences);
        console.log("Route params: ", route().params);
        console.log("Cas teest: ", cas_test);
        console.log("Violences teest: ", violences_test);
    }, []);

    useEffect(() => {
        setData("start_date", showDate(startDate));
        setClearing(true);
    }, [startDate]);

    useEffect(() => {
        setData("end_date", showDate(endDate));
        setClearing(false);
    }, [endDate]);

    // const [taxeStatus, setTaxeStatus] = useState(true);

    // const initialData = {
    //     start_date: showDate(startDate),
    //     end_date: showDate(endDate),
    // };

    // useEffect(() => {
    //     setData("statut", taxeStatus);
    // }, [taxeStatus]);

    const { data, setData, post, processing, hasErrors, isDirty } = useForm({
        start_date: showDate(startDate),
        end_date: showDate(endDate),
    });

    const handleChangeDates = (dates) => {
        console.log(dates);
        const [start, end] = dates;

        setStartDate(start);
        setEndDate(end);

        setData("start_date", showDate(startDate));
        setData("end_date", showDate(endDate));

        console.log("Data on change: ", data);
    };

    const handleGetReport = (e) => {
        e.preventDefault();
        console.log("Data on submit: ", data);
        // post(route("rapports.dossiers.cas.get"));
        router.visit(route("rapports.dossiers.cas"), {
            method: "get",
            replace: true,
            data,
            preserveScroll: true,
        });
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row ctn-br-rad body-before">
                        <form onSubmit={handleGetReport}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    {/* <div className="cust-card-header">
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
                                    </div> */}
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-md-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group mb-0">
                                                        {/* <label htmlFor="pourcentage">
                                                            Pourcentage{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label> */}
                                                        <div className="input-group d-flex c-w-100">
                                                            <DatePicker
                                                                name="date"
                                                                id="date"
                                                                // excludeDates={[
                                                                //     { date: addDays(new Date(), 1) }
                                                                // ]}
                                                                // showTimeSelect
                                                                fixedHeight
                                                                placeholderText="Date de debut"
                                                                // placeholderText="Date, ex: 1/1/1970"
                                                                // showTimeSelect
                                                                // dateFormat="dd/MM/yyyy"
                                                                // dateFormat="MMMM d, yyyy h:mm aa"
                                                                dateFormat="d MMMM, yyyy"
                                                                style={{
                                                                    width: "100%",
                                                                }}
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.vic_date_naiss &&
                                                                    "input-error"
                                                                }`}
                                                                // selected={
                                                                //     startDate
                                                                // }

                                                                // selected={
                                                                //     startDate
                                                                // }
                                                                // onChange={
                                                                //     handleChangeDates
                                                                // }
                                                                // startDate={
                                                                //     startDate
                                                                // }
                                                                // endDate={
                                                                //     endDate
                                                                // }
                                                                // selectsRange
                                                                // isClearable={clearing}
                                                                // onChange={(
                                                                //     date
                                                                // ) => [
                                                                //     setStartDate(
                                                                //         date
                                                                //     ),
                                                                // ]}
                                                                locale="fr"
                                                                // maxDate={
                                                                //     new Date()
                                                                // }

                                                                selected={
                                                                    startDate
                                                                }
                                                                onChange={(
                                                                    date
                                                                ) =>
                                                                    setStartDate(
                                                                        date
                                                                    )
                                                                }
                                                                selectsStart
                                                                startDate={
                                                                    startDate
                                                                }
                                                                endDate={
                                                                    endDate
                                                                }

                                                                // maxDate={
                                                                //     endDate
                                                                // }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    className={`input-brand-sm br-xs ${
                                                                        errors.vic_date_naiss &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-avatar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.pourcentage && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.pourcentage
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                                    <div className="form-group mb-0">
                                                        {/* <label htmlFor="pourcentage">
                                                            Pourcentage{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label> */}
                                                        <div className="input-group d-flex c-w-100">
                                                            <DatePicker
                                                                name="date"
                                                                id="date"
                                                                // excludeDates={[
                                                                //     { date: addDays(new Date(), 1) }
                                                                // ]}
                                                                // showTimeSelect
                                                                fixedHeight
                                                                placeholderText="Date de fin"
                                                                // placeholderText="Date, ex: 1/1/1970"
                                                                // showTimeSelect
                                                                // dateFormat="dd/MM/yyyy"
                                                                dateFormat="d MMMM, yyyy"
                                                                style={{
                                                                    width: "100%",
                                                                }}
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.vic_date_naiss &&
                                                                    "input-error"
                                                                }`}
                                                                // selected={
                                                                //     startDate
                                                                // }

                                                                // selected={
                                                                //     startDate
                                                                // }
                                                                // onChange={
                                                                //     handleChangeDates
                                                                // }
                                                                // startDate={
                                                                //     startDate
                                                                // }
                                                                // endDate={
                                                                //     endDate
                                                                // }
                                                                // selectsRange
                                                                // isClearable={clearing}
                                                                // onChange={(
                                                                //     date
                                                                // ) => [
                                                                //     setStartDate(
                                                                //         date
                                                                //     ),
                                                                // ]}
                                                                locale="fr"
                                                                // maxDate={
                                                                //     new Date()
                                                                // }

                                                                selected={
                                                                    endDate
                                                                }
                                                                onChange={(
                                                                    date
                                                                ) =>
                                                                    setEndDate(
                                                                        date
                                                                    )
                                                                }
                                                                selectsEnd
                                                                startDate={
                                                                    startDate
                                                                }
                                                                endDate={
                                                                    endDate
                                                                }
                                                                minDate={
                                                                    startDate
                                                                }
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span
                                                                    className={`input-brand-sm br-xs ${
                                                                        errors.vic_date_naiss &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-avatar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.pourcentage && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.pourcentage
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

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
                                                {processing
                                                    ? "FIltrage..."
                                                    : "FIltrer"}
                                            </button>
                                            {/* <Link
                                                onClick={handleGoBack}
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel-bordered ms-7px"
                                                as="button"
                                            >
                                                Annuler
                                            </Link> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>

                    <div
                        className="row ctn-br-rad body-before d-flex charts"
                        style={{ paddingTop: "10px" }}
                    >
                        <div className="col-md-8 p-0-forced">
                            <div
                                className="cust-card shadow-none"
                                style={{
                                    marginTop: "10px",
                                    marginRight: "5px !important",
                                }}
                            >
                                <div
                                    className="cust-card-body cust-shadow d-flex flex-column"
                                    style={{ padding: "10px 3px" }}
                                >
                                    <div className="col-md-12 p-0-forced">
                                        <div
                                            id="chart__ctn"
                                            style={{ overflow: "hidden" }}
                                        >
                                            <Chart
                                                options={options}
                                                series={options.series}
                                                type="area"
                                                height={250}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="cust-card shadow-none">
                                <div className="cust-card-header">
                                    {/* <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un role"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div> */}
                                    <h5
                                        style={{
                                            fontSize: "1em",
                                            color: "var(--color-txt)",
                                        }}
                                    >
                                        Cas enregistrés pour la période allant
                                        de 1er janvier 2024 à 7 janvier 2024
                                    </h5>
                                </div>

                                {/* {data.length && ( */}
                                {violences.length > 0 && (
                                    <>
                                        <div className="cust-card-body cust-shadow">
                                            <div className="col-lg-12 p-0-forced">
                                                <table className="table table-responsive">
                                                    <thead>
                                                        <tr>
                                                            <th>Infraction</th>
                                                            <th
                                                                style={{
                                                                    width: "200px",
                                                                }}
                                                            >
                                                                {/* Cas enregistrés */}
                                                            </th>
                                                            {/* <th>Statut</th> */}
                                                            {/* <th>Date ajout</th> */}
                                                            {/* <th></th> */}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {violences.map(
                                                            (
                                                                {
                                                                    vio_nom,
                                                                    get_plaintes_relation_count,
                                                                },
                                                                index
                                                            ) => (
                                                                <tr
                                                                    key={`${"vio"}_${index}`}
                                                                >
                                                                    <td>
                                                                        <h5 style={{ opacity: get_plaintes_relation_count === 0 ? ".5" : "1" }}>
                                                                            {
                                                                                vio_nom
                                                                            }
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        <span className={`cust-badge ${get_plaintes_relation_count === 0 ? "n-a" : ""}`}>
                                                                            {
                                                                                get_plaintes_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>
                                                                </tr>
                                                            )
                                                        )}
                                                        <tr>
                                                            <td>
                                                                <h4
                                                                    style={{
                                                                        fontSize:
                                                                            "1.1em",
                                                                        fontWeight:
                                                                            "bold !important",
                                                                    }}
                                                                >
                                                                    {"Total de cas"}
                                                                </h4>
                                                            </td>
                                                            <td>
                                                                <span className="cust-badge c-fw-700">
                                                                    {/* {"10"} */}
                                                                    {violences.reduce(
                                                                        (
                                                                            acc,
                                                                            curr
                                                                        ) => {
                                                                            return (
                                                                                acc +
                                                                                curr.get_plaintes_relation_count
                                                                            );
                                                                        },
                                                                        0
                                                                    )}
                                                                </span>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                    {/* <foot>
                                                        <tr>
                                                            <th>Total</th>
                                                            <th
                                                                style={{
                                                                    width: "200px",
                                                                }}
                                                            >
                                                                10

                                                            </th>

                                                        </tr>
                                                    </foot> */}
                                                </table>
                                            </div>
                                        </div>

                                        {/* {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )} */}
                                    </>
                                )}

                                {violences.length === 0 && (
                                    <div className="cust-card-body cust-m-h-200">
                                        <div className="col-lg-12 p-0">
                                            <h5>
                                                Aucun cas n'a ete enregistre
                                                pour cette periode.
                                            </h5>
                                        </div>
                                    </div>
                                )}
                                {/* )} */}

                                {/* {data.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'unité monétaire ajoutée.</h5>
                                    </div>
                                </div>
                            )} */}

                                {/* <div className="cust-card-footer"></div> */}
                            </div>
                        </div>
                        {violences.length > 0 && (
                            <div className="col-md-4 p-0-forced ">
                                <div
                                    className="cust-card shadow-none rapport__right"
                                    // style={{ marginLeft: "5px !important" }}
                                    style={{
                                        marginTop: "10px",
                                        marginRight: "5px !important",
                                    }}
                                >
                                    <div
                                        className="cust-card-body cust-shadow d-flex flex-column"
                                        style={{
                                            padding: "10px 3px",
                                            height: "285px",
                                        }}
                                    >
                                        <div className="col-md-12 p-0-forced">
                                            <div
                                                id="chart__donut__ctn"
                                                style={{ overflow: "hidden" }}
                                            >
                                                <Chart
                                                    options={chartDonutOptions}
                                                    series={
                                                        chartDonutOptions.series
                                                    }
                                                    type="donut"
                                                    height={250}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* <div className="row ctn-br-rad body-before"></div> */}
                </Container>
            </section>
        </>
    );
};

CasEnregistresPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdTaxesCreate} />
    </SiteLayout>
);

export default CasEnregistresPage;
