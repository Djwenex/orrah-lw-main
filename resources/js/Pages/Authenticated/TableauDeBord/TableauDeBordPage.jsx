// import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import Layout from "@/Layouts/Layout";
import AuthenticatedLayoutUpd from "@/Layouts/AuthenticatedLayoutUpd";

// import { Head } from "@inertiajs/react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Navigation from "@/Components/Sidebars/SidebarLeft";
import Header from "@/Components/Header/Header";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
    showWidthMode,
    scrollToTop,
    parseToDateObject,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";
import { useLaravelReactI18n } from "laravel-react-i18n";
import ApexCharts from "apexcharts";
import Chart from "react-apexcharts";

const title = "Tableau de bord";

const subTitle = "";
const p = "dashboard";

const TableauDeBordPage = ({ auth, modeLargeur, violences, statsPlaintes, victimesCount, plaignantsCount, plaintesCount, procesCount }) => {
    const { t } = useLaravelReactI18n();
    // const defCompName = usePage().props.defaultCompany;
    const loggedIn = usePage().props.flash.loggedIn;
    // const statsPlaintes = usePage().props.statsPlaintes;
    // const violences = usePage().props.violences;

    let options = {
        series: [
            {
                name: "XYZ MOTORS",
                // data: dates,
                data: [33, 23, 76, 33],
            },
        ],
        chart: {
            type: "line",
            stacked: false,
            height: 350,
            zoom: {
                type: "x",
                enabled: true,
                autoScaleYaxis: true,
            },
            toolbar: {
                autoSelected: "zoom",
            },
        },
        dataLabels: {
            enabled: true,
        },
        markers: {
            size: 0,
        },
        title: {
            text: "Plaintes",
            align: "left",
        },
        fill: {
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                inverseColors: false,
                opacityFrom: 0.5,
                opacityTo: 0,
                stops: [0, 90, 100],
            },
        },
        yaxis: {
            labels: {
                formatter: function (val) {
                    return (val / 1000000).toFixed(0);
                },
            },
            title: {
                text: "Price",
            },
        },
        xaxis: {
            categories: [
                "Jan",
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
            ],
            // type: "datetime",
        },

        tooltip: {
            shared: false,
            y: {
                formatter: function (val) {
                    return (val / 1000000).toFixed(0);
                },
            },
        },
    };

    let series = [
        {
            name: "Net Profit",
            data: [44, 55, 57, 56, 61, 58, 63, 60, 66],
        },
        {
            name: "Revenue",
            data: [76, 85, 101, 98, 87, 105, 91, 114, 94],
        },
        {
            name: "Free Cash Flow",
            data: [35, 41, 36, 26, 45, 48, 52, 53, 41],
        },
    ];

    let options_old = {
        chart: { type: "bar", height: 350 },
        plotOptions: {
            bar: {
                horizontal: false,
                columnWidth: "55%",
                endingShape: "rounded",
            },
        },
        dataLabels: {
            enabled: true,
        },
        stroke: {
            show: true,
            width: 2,
            colors: ["transparent"],
        },
        xaxis: {
            categories: [
                "Feb",
                "Mar",
                "Apr",
                "May",
                "Jun",
                "Jul",
                "Aug",
                "Sep",
                "Oct",
            ],
        },
        yaxis: {
            title: {
                text: "$ (thousands)",
            },
        },
        fill: {
            opacity: 1,
        },
        tooltip: {
            y: {
                formatter: function (val) {
                    return "$ " + val + " thousands";
                },
            },
        },
    };

    const chartOptions = {
        // Define your chart options here
        chart: {
            type: "area",
            fontFamily: "PoppinsExtraBold, sans-serif",
            //   width: 20
            // defaultLocale: 'fr'
            toolbar: {
                show: true,
                autoSelected: "zoom",

                tools: {
                    download: false,
                    zoomIn: false,
                    zoomOut: false,
                },
            },
        },
        plotOptions: {
            bar: {
                // columnWidth: "40%",
            },
        },
        theme: {
            mode: "light",
            palette: "palette1",
            monochrome: {
                enabled: true,
                color: "#057cb3",
                shadeTo: "light",
                shadeIntensity: 0.65,
            },
        },
        fill: {
            colors: ["#1A73E8", "#B32824"],
            type: "gradient",
            gradient: {
                shadeIntensity: 1,
                inverseColors: false,
                opacityFrom: 0.5,
                opacityTo: 0,
                stops: [0, 90, 100],
            },
        },
        // stroke: {
        //     show: true,
        //     curve: "straight",
        //     lineCap: "butt",
        //     colors: "#fff",
        //     width: 0,
        //     dashArray: 0,
        // },
        dataLabels: {
            enabled: true,
            enabledOnSeries: undefined,
            formatter: function (val, opts) {
                return val;
            },
            textAnchor: "middle",
            distributed: false,
            offsetX: 0,
            offsetY: 0,
            style: {
                // width: '20px',
                fontSize: "14px",
                fontFamily: "Inter, sans-serif",
                fontWeight: "bold",
                colors: undefined,
            },
            background: {
                enabled: true,
                colors: "#057cb3",
                foreColor: "#fff",
                //   padding: 4,
                borderRadius: 2,
                //   borderWidth: 1,
                //   borderColor: '#fff',
                opacity: 0.6,
                dropShadow: {
                    enabled: true,
                    top: 1,
                    left: 1,
                    blur: 1,
                    color: "#000",
                    opacity: 0,
                },
            },
            dropShadow: {
                enabled: false,
                top: 1,
                left: 1,
                blur: 1,
                color: "#000",
                opacity: 0.45,
            },
        },
        // dataLabels: {
        // }
        title: {
            text: "Plaintes",
            align: "left",
        },
        series: [
            {
                name: "Plaintes",
                data: statsPlaintes.map((p, index) => [
                    new Date(p.plt_date_entretien).getTime(),
                    // new Date.parse(parseToDateObject(p.created_at)),
                    p.nbre_plaintes,
                ]),
            },
        ],
        xaxis: {
            type: "datetime",
            labels: {
                show: true,
                rotate: -45,
                rotateAlways: false,
                hideOverlappingLabels: true,
                showDuplicates: false,
                trim: false,
                minHeight: undefined,
                maxHeight: 120,
                style: {
                    colors: [],
                    fontSize: "12px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    cssClass: "apexcharts-xaxis-label",
                },
                offsetX: 0,
                offsetY: 0,
                format: undefined,
                // formatter: undefined,
                // formatter: function (value, timestamp, opts) {
                //     return [

                //         opts
                //             .dateFormatter(new Date(timestamp))
                //             .format("dd MMM"),
                //     ];
                // },
                datetimeUTC: true,
                datetimeFormatter: {
                    year: "yyyy",
                    month: "MMM 'yy",
                    day: "dd MMM",
                    hour: "HH:mm",
                },
            },
        },
        // xaxis: {
        //     type: "datetime",
        //     tickAmount: undefined,
        //     tickPlacement: "between",
        //     min: undefined,
        //     max: undefined,
        //     stepSize: undefined,
        //     range: undefined,
        //     floating: false,
        //     decimalsInFloat: undefined,
        //     overwriteCategories: undefined,
        //     position: "bottom",
        //     labels: {
        //         show: true,
        //         rotate: -45,
        //         rotateAlways: false,
        //         hideOverlappingLabels: true,
        //         showDuplicates: false,
        //         trim: false,
        //         minHeight: undefined,
        //         maxHeight: 120,
        //         style: {
        //             colors: [],
        //             fontSize: "12px",
        //             fontFamily: "Inter, sans-serif",
        //             fontWeight: 400,
        //             cssClass: "apexcharts-xaxis-label",
        //         },
        //         offsetX: 0,
        //         offsetY: 0,
        //         format: undefined,
        //         formatter: undefined,
        //         datetimeUTC: true,
        //         datetimeFormatter: {
        //             year: "yyyy",
        //             month: "MMM 'yy",
        //             day: "dd MMM",
        //             hour: "HH:mm",
        //         },
        //     },
        //     group: {
        //         groups: [],
        //         style: {
        //             colors: [],
        //             fontSize: "12px",
        //             fontWeight: 400,
        //             fontFamily: undefined,
        //             cssClass: "",
        //         },
        //     },
        //     axisBorder: {
        //         show: true,
        //         color: "#78909C",
        //         height: 1,
        //         width: "100%",
        //         offsetX: 0,
        //         offsetY: 0,
        //     },
        //     axisTicks: {
        //         show: true,
        //         borderType: "solid",
        //         color: "#78909C",
        //         height: 6,
        //         offsetX: 0,
        //         offsetY: 0,
        //     },

        //     title: {
        //         text: undefined,
        //         offsetX: 0,
        //         offsetY: 0,
        //         style: {
        //             color: undefined,
        //             fontSize: "12px",
        //             fontFamily: "Helvetica, Arial, sans-serif",
        //             fontWeight: 600,
        //             cssClass: "apexcharts-xaxis-title",
        //         },
        //     },
        //     crosshairs: {
        //         show: true,
        //         width: 1,
        //         position: "back",
        //         opacity: 0.9,
        //         stroke: {
        //             color: "#b6b6b6",
        //             width: 0,
        //             dashArray: 0,
        //         },
        //         fill: {
        //             type: "solid",
        //             color: "#B1B9C4",
        //             gradient: {
        //                 colorFrom: "#D8E3F0",
        //                 colorTo: "#BED1E6",
        //                 stops: [0, 100],
        //                 opacityFrom: 0.4,
        //                 opacityTo: 0.5,
        //             },
        //         },
        //         dropShadow: {
        //             enabled: false,
        //             top: 0,
        //             left: 0,
        //             blur: 1,
        //             opacity: 0.4,
        //         },
        //     },
        //     tooltip: {
        //         enabled: true,
        //         formatter: undefined,
        //         offsetY: 0,
        //         style: {
        //             fontSize: 0,
        //             fontFamily: 0,
        //         },
        //     },
        // },
        yaxis: {
            show: true,
            showAlways: false,
            showForNullSeries: true,
            seriesName: undefined,
            opposite: true,
            reversed: false,
            logarithmic: false,
            logBase: 10,
            // min: 0,
            tickAmount: undefined,
            min: 0,
            max: undefined,
            stepSize: undefined,
            forceNiceScale: true,
            floating: false,
            decimalsInFloat: undefined,
            labels: {
                show: true,
                align: "left",
                minWidth: 0,
                trim: true,
                // position: 'top',
                maxWidth: 160,
                style: {
                    colors: [],
                    fontSize: "12px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 400,
                    cssClass: "apexcharts-yaxis-label",
                },
                offsetX: 0,
                offsetY: 0,
                rotate: 0,
                formatter: (value) => {
                    return value;
                },
                // formatter: function (value, timestamp, opts) {
                //     return [
                //         value,
                //         opts
                //             .dateFormatter(new Date(timestamp))
                //             .format("dd MMM"),
                //     ];
                // },
            },
            axisBorder: {
                show: true,
                color: "#78909C",
                offsetX: 0,
                offsetY: 0,
            },
            axisTicks: {
                show: true,
                borderType: "solid",
                color: "#78909C",
                width: 6,
                offsetX: 0,
                offsetY: 0,
            },
            title: {
                // text: "Plaintes enregistrees",
                text: undefined,
                rotate: 90,
                offsetX: -20,
                offsetY: 0,
                style: {
                    color: undefined,
                    fontSize: "10px",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 450,
                    cssClass: "apexcharts-yaxis-title",
                },
            },
            crosshairs: {
                show: true,
                position: "back",
                stroke: {
                    color: "#b6b6b6",
                    width: 1,
                    dashArray: 0,
                },
            },
            tooltip: {
                enabled: false,
                offsetX: -45,
            },
        },
    };

    const chartDonutOptions = {
        // Define your chart options here
        // labels: ['Apple', 'Mango', 'Orange', 'Watermelon'],
        labels: [...violences.map((vio, index) => vio.vio_nom)],

        chart: {
            type: "donut",
            fontFamily: "PoppinsExtraBold, sans-serif",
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

    var chartAreaOptions = {
        chart: {
            height: 380,
            width: "100%",
            type: "area",
            animations: {
                initialAnimation: {
                    enabled: true,
                },
            },
        },
        title: {
            text: "Plaintes",
            align: "left",
        },
        series: [
            {
                name: "Plaintes",
                data: [
                    [1486684800000, 34],
                    [1486771200000, 43],
                    [1486857600000, 31],
                    [1486944000000, 43],
                    [1487030400000, 33],
                    [1487116800000, 52],
                ],
            },
        ],

        // series: [
        //     {
        //         name: "Plaintes",
        //         data: [30, 40, 35, 50, 49, 60, 70, 91, 125],
        //     },
        // ],
        xaxis: {
            type: "datetime",
        },
    };

    // const [statsPlaintes, setStatsPlaintes] = useState(
    //     countPlaintes.map((p, index) => { parseInt(p.nbre_plaintes), new Date(p.created_at).getTime() })
    // );

    useEffect(() => {
        // screenLoaderFadeOutAnimation();
        loggedIn !== null
            ? [
                  window.location.reload(),
                  setTimeout(() => {
                      screenLoaderFadeOutAnimation();
                  }, 300),
              ]
            : screenLoaderFadeOutAnimation();

        handleCloseSubMenu();
        scrollToTop();
        console.log(violences);
        console.log("statsPlaintes", statsPlaintes);

        console.log(
            "statsPlaintesTest",
            statsPlaintes.map((p) => [
                new Date(`${p.created_at} ${auth.user.get_preferences_relation.get_timezone_relation.diff_from_gtm}`),
                p.nbre_plaintes,
            ])
        );

        // console.log(countPlaintes.map((p, index) => (`${parseInt(p.nbre_plaintes)}, ${new Date(p.created_at).getTime()}`)));
        console.log(
            "Simulating",
            statsPlaintes.map((p) => [
                new Date(p.created_at).getTime(),
                p.nbre_plaintes,
            ])
        );
    }, []);

    return (
        <>
            <Head title={`Tableau de bord`} />
            <section className="dash">
                <Container modeLargeur={modeLargeur}>
                    <div
                        className="row ctn-br-rad body-before"
                        style={{ display: "" }}
                    >
                        {/* {{-- <div className="col-lg-12"> --}} */}
                        {/* {{-- <div className="bloc"> --}} */}
                        {/* <!-- <div className="row"> --> */}
                        {/* {{-- <div className="col-lg-12"> */}
                        {/* <h2 className="bloc__title">Statistiques</h2> */}
                        {/* </div> --}} */}
                        {/* <!-- </div> --> */}
                        <div className="cust-card shadow-none">
                            <div className="cust-card-body bg-none p-0-forced d-flex flex-column">
                                <div className="col-lg-12 p-0-forced">
                                    {/* {{-- <div className="bloc__inner"> --}} */}
                                    {/* <small style={{ fontWeight: "bold" }}>
                                {auth.currentCompany.comp_nom}
                            </small> */}
                                    <h4>
                                        Bienvenu,
                                        {/* <br /> */}
                                        {` ${auth.user.user_nom} ${auth.user.user_prenom}`}
                                        <span
                                            style={{
                                                position: "relative",
                                                marginLeft: "7px",
                                                // marginBottom: "40px",
                                                top: "-1px",
                                                display: "inline",
                                                fontSize: ".60em",
                                                fontWeight: "bold !important",
                                            }}
                                            className="status __adm"
                                        >
                                            {auth.userRole.role_designation}
                                        </span>
                                    </h4>

                                    {/* <Link href={route("tableau-de-bord")}>Simple dashboard link</Link>

                            <Link href={route("settings.user.company.switch.invokeable", {
                                    compagnieSlug : "ghermatek-co",
                                    companyId : "ghermatek-co",
                            })}
                                >Accueil</Link>
                            <br /> */}

                                    {/* {{-- <p>Les statistiques a afficher ici</p> --}} */}
                                    {/* {{-- <input type="text" /> --}} */}
                                    {/* {{-- </div> --}} */}

                                    {/* {
                                auth.user
                                .get_default_company_relation[0]
                                .get_default_currency_relation[0]
                                .cur_abbreviation
                            } */}
                                </div>
                            </div>
                        </div>

                        {/* {{-- </div> --}} */}
                        {/* {{-- </div> --}} */}
                    </div>

                    <div className="row ctn-br-rad body-before charts">
                        <div className="col-md-8 p-0-forced">
                            <div
                                className="cust-card shadow-none"
                                style={{ marginRight: "5px !important" }}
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
                                                // options={options}
                                                // options={chartAreaOptions}
                                                // series={chartAreaOptions.series}
                                                options={chartOptions}
                                                series={chartOptions.series}
                                                type="area"
                                                height={250}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4 p-0-forced">
                            <div
                                className="cust-card shadow-none"
                                style={{ marginLeft: "5px !important" }}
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
                                                // options={options}
                                                // series={options.series}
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
                    </div>

                    <div className="row ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-body bg-none p-0-forced d-flex flex-column">
                                <div className="col-lg-12 p-0-forced">
                                    <h2 className="bloc__title">
                                        Statistiques globales
                                    </h2>
                                    <div className="main__col col-lg-8 p-0-forced">
                                        <div
                                            className="row"
                                            style={{
                                                marginRight: "-10px !important",
                                            }}
                                        >
                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <Link
                                                preserveScroll
                                                    href={route(
                                                        "dossiers.victimes.index"
                                                    )}
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        {victimesCount}
                                                    </span>
                                                    <p className="stats__txt">
                                                        victimes
                                                    </p>
                                                </Link>
                                            </div>
                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <Link
                                                preserveScroll
                                                    href={route(
                                                        "plaignants.index"
                                                    )}
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        {plaignantsCount}
                                                    </span>
                                                    <p className="stats__txt">
                                                        plaignants
                                                    </p>
                                                </Link>
                                            </div>

                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <Link
                                                preserveScroll
                                                    href={route(
                                                        "plaintes.index"
                                                    )}
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        {plaintesCount}
                                                    </span>
                                                    <p className="stats__txt">
                                                        plaintes
                                                    </p>
                                                </Link>
                                            </div>
                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <Link
                                                preserveScroll
                                                    href={route(
                                                        "dossiers.proces-verbaux.index"
                                                    )}
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        {procesCount}
                                                    </span>
                                                    <p className="stats__txt">
                                                        {" "}
                                                        procès-verbaux
                                                    </p>
                                                </Link>
                                            </div>
                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <a
                                                    href="#"
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        7
                                                    </span>
                                                    <p className="stats__txt">
                                                        {" "}
                                                        dossiers en cours
                                                    </p>
                                                </a>
                                            </div>
                                            <div className="col-lg-3 col-md-3 col-sm-6">
                                                <a
                                                    href="#"
                                                    className="bloc__inner cust-shadow"
                                                >
                                                    <span className="stats__nb">
                                                        7
                                                    </span>
                                                    <p className="stats__txt">
                                                        {" "}
                                                        dossiers archiv&eacute;s
                                                    </p>
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* @endcan */}
                        {/* <div className="cust-card shadow-none">
                            <div className="cust-card-body bg-none p-0-forced d-flex flex-column">
                                <div className="col-lg-12 p-0-forced">
                                    <h2 className="bloc__title">Mes stats</h2>
                                </div>
                                <div className="main__col col-lg-12 p-0-forced">
                                    <div className="row">
                                        <div className="col-lg-2 col-md-3 col-sm-6">
                                            <a
                                                href="{{ route('admin.articles.index-published') }}"
                                                className="bloc__inner alrt__published"
                                            >
                                                <span className="stats__nb">
                                                    123
                                                </span>
                                                <p className="stats__txt">
                                                    articles publi&eacute;s
                                                </p>
                                            </a>
                                        </div>
                                        <div className="col-lg-2 col-md-3 col-sm-6">
                                            <a
                                                href="{{ route('admin.articles.index-waiting') }}"
                                                className="bloc__inner alrt__waiting__approval"
                                            >
                                                <span className="stats__nb">
                                                    6
                                                </span>
                                                <p className="stats__txt">
                                                    3 articles en attente
                                                </p>
                                            </a>
                                        </div>

                                        <div className="col-lg-2 col-md-3 col-sm-6">
                                            <a
                                                href="{{ route('admin.articles.index-unpublished') }}"
                                                className="bloc__inner alrt__unpublished"
                                            >
                                                <span className="stats__nb">
                                                    5
                                                </span>
                                                <p className="stats__txt">
                                                    3 articles
                                                    d&eacute;publi&eacute;s
                                                </p>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </div>

                    {/* </div> */}
                </Container>
            </section>
            {/* </AuthenticatedLayoutUpd> */}
        </>
    );
};

TableauDeBordPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} />
    </AppLayout>
);

export default TableauDeBordPage;
