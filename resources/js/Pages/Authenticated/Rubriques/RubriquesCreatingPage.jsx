import "../../../../css/admin/posts/tables.css";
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

const title = "Créer rapport";
// const subTitle = "Ajouter un groupe de compte";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdRubriquesCreate = [
    {
        text: "Rapports",
        link: "rapports.index",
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

const RubriquesCreatePage = ({ auth }) => {
    const { errors } = usePage().props;
    const taxeRef = useRef();

    const dataInfractions = usePage().props.infractions;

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
    const [isOnAllInfractions, setIsOnAllInfractions] = useState(true);

    const [infractions, setInfractions] = useState(
        dataInfractions.map(({ id, vio_nom }, index) => ({
            index,
            id,
            value: id,
            label: vio_nom,
        }))
    );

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

    useEffect(() => {
        setData("rpt_start_date", showDate(startDate));
        // setClearing(true);
    }, [startDate]);

    useEffect(() => {
        setData("rpt_end_date", showDate(endDate));
        // setClearing(false);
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
        rpt_titre: "",
        rpt_start_date: showDate(startDate),
        rpt_end_date: showDate(endDate),
        rpt_all_infractions: isOnAllInfractions,
        infractions: [],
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

    const handleAddRapport = (e) => {
        e.preventDefault();
        console.log("Data on submit: ", data);
        // post(route("rapports.dossiers.cas.get"));
        post(route("rapports.store"));
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row ctn-br-rad body-before">
                        <form onSubmit={handleAddRapport}>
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
                                                        <label htmlFor="rapport_titre">
                                                            Titre{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.rpt_titre &&
                                                                "input-error"
                                                            }`}
                                                            name="vic_adresse"
                                                            id="vic_adresse"
                                                            value={
                                                                data.rpt_titre
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "rpt_titre",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="2"
                                                            placeholder="Titre de rapport"
                                                        ></textarea>
                                                        {errors.rpt_titre && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rpt_titre
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_id">
                                                            Période{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="entrepot_id"
                                                            name="entrepot_id"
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
                                                                dateRangeOptions
                                                            }
                                                            defaultValue={dateRangeOptions.filter(
                                                                (o) =>
                                                                    o.value ===
                                                                    "custom"
                                                            )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataEntrepots.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataEntrepots.map(d => d.id))
                                                            // }
                                                            isDisabled
                                                            escapeClearsValue={
                                                                true
                                                            }
                                                            backspaceRemovesValue
                                                            isSearchable
                                                            placeholder="--"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Entrepot
                                                                        non
                                                                        trouvé
                                                                    </span>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "entrepot_id",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.entrepot_id && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot_id
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="rpt_start_date">
                                                            De{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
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
                                                                    errors.rpt_start_date &&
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
                                                                        errors.rpt_start_date &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-calendar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.rpt_start_date && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rpt_start_date
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="rpt_end_date">
                                                            À{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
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
                                                                    errors.rpt_end_date &&
                                                                    "input-error"
                                                                }`}
                                                                locale="fr"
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
                                                                        errors.rpt_end_date &&
                                                                        "input-error"
                                                                    }`}
                                                                >
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-calendar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div>
                                                        {errors.rpt_end_date && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.rpt_end_date
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <hr />
                                            <div className="form-row d-flex">
                                                <div className="form-group d-flex align-items-center">
                                                    <label className="switch">
                                                        <input
                                                            id="rpt_all_infractions"
                                                            name="rpt_all_infractions"
                                                            type="checkbox"
                                                            checked={
                                                                data.rpt_all_infractions
                                                            }
                                                            // disabled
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
                                            </div>

                                            {!data.rpt_all_infractions && (
                                                <div className="form-row d-flex">
                                                    <div
                                                        className={`col-md-6 col-sm-6 col-xs-12 p-0 me-10px`}
                                                    >
                                                        {/* <div className="col-lg-6 p-0-forced"> */}
                                                        <div className="form-group">
                                                            <label htmlFor="infractions">
                                                                Infractions{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="infractions"
                                                                name="infractions"
                                                                className="custom-select-container"
                                                                classNamePrefix="custom-select"
                                                                classNames={{
                                                                    control: (
                                                                        state
                                                                    ) => {
                                                                        state.isFocused
                                                                            ? "is__focused"
                                                                            : "";
                                                                    },
                                                                }}
                                                                isDisabled={
                                                                    data.rpt_all_infractions
                                                                }
                                                                options={
                                                                    infractions
                                                                }
                                                                defaultValue={infractions.filter((li) =>
                                                                    data.infractions.includes(li.value)
                                                                )}
                                                                isSearchable
                                                                isMulti
                                                                placeholder="--"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Infraction
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "infractions",
                                                                        [
                                                                            ...e.map(
                                                                                (
                                                                                    inf
                                                                                ) =>
                                                                                    inf.value
                                                                            ),
                                                                        ]
                                                                    )
                                                                }
                                                            />

                                                            {errors.infractions && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.infractions
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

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
                                                    ? "Création..."
                                                    : "Créer rapport"}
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

RubriquesCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdRubriquesCreate}
        />
    </SiteLayout>
);

export default RubriquesCreatePage;
