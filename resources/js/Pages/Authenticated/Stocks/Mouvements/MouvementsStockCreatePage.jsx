import React, {
    Suspense,
    lazy,
    useEffect,
    useRef,
    useState,
    forwardRef,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import { useRemember } from "@inertiajs/react";
import Select from "react-select";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";
import { useLaravelReactI18n } from "laravel-react-i18n";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";
import * as RadioGroup from "@radix-ui/react-radio-group";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";

import { format } from "date-fns";
// import { Calendar as CalendarIcon } from "lucide-react";

// import { cn } from "@/lib/utils";
// import { Button } from "@/components/ui/button";
// import { Calendar } from "@/components/ui/calendar";
// import {
//     Popover,
//     PopoverContent,
//     PopoverTrigger,
// } from "@/components/ui/popover";

// import NoProductAlert from "./Partials/NoProductAlert";

// const {data, setData}

const title = "Ajouter un mouvement de stock";
// const subTitle = "Ajouter un mouvement de stock";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdInventairesCreate = [
    {
        text: "Stocks",
        // "link" : "produits.index"
    },
    {
        text: "Mouvements de stock",
        link: "stocks.mouvements.index",
    },
];

const MouvementsStockCreatePage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    const nomDeviseRef = useRef();
    const dataEntrepots = usePage().props.entrepots;
    const dataArticles = usePage().props.articles;

    const [startDate, setStartDate] = useState(new Date());

    const [mouvementType, setMouvementType] = useState("in");

    const typesMouvements = [
        {
            id: 1,
            value: "in",
            label: t("In"),
        },
        {
            id: 2,
            value: "out",
            label: t("Out"),
        },
        {
            id: 2,
            value: "transfer",
            label: t("Transfer"),
        },
    ];

    const [entrepots, setEntrepots] = useState(
        dataEntrepots.map((entrepot) => ({
            id: entrepot.id,
            value: entrepot.id,
            label: `${entrepot.entrepot_designation}`,
            principal: Boolean(entrepot.entrepot_principal),
        }))
    );

    const [articles] = useState(
        dataArticles.map((article) => ({
            id: article.id,
            value: article.id,
            label: `${
                article.item_reference
                    ? "[" + article.item_reference + "] "
                    : ""
            }${article.item_designation}`,
        }))
    );

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();

        registerLocale("fr", fr);
    }, []);

    // useEffect(() => {
    //     setData('statut', deviseStatut);
    // }, [deviseStatut])

    const initial = {
        entrepot_id: "",
        to_entrepot_id: "",
        // entrepot: entrepots.filter(w => w.entrepot_principal === 1).value,
        mouv_type: mouvementType,
        mouv_date: startDate,
        mouv_commentaire: "",
    };

    const {
        data,
        setData,
        post,
        processing,
        hasErrors,
        errors,
        isDirty,
        progress,
    } = useForm(initial);

    const handleChangeMouvementType = (mouvementType) => {
        setMouvementType(mouvementType);
        mouvementType !== "transfer" &&
            setEntrepots(
                dataEntrepots
                    .map((entrepot) => ({
                        id: entrepot.id,
                        value: entrepot.id,
                        label: `${entrepot.entrepot_designation}`,
                        principal: Boolean(entrepot.entrepot_principal),
                    }))
            );

        mouvementType === "transfer" && [
            setEntrepots(
                dataEntrepots
                    .filter((w) => w.id !== data.entrepot_id)
                    .map((entrepot) => ({
                        id: entrepot.id,
                        value: entrepot.id,
                        label: `${entrepot.entrepot_designation}`,
                        principal: Boolean(entrepot.entrepot_principal),
                    }))
            ),
            scrollToTop(),
        ];
    };

    const handleChange = (e) => {
        const name = e.target.name;
        const value = e.target.value;
        // const valueO = evt.target.type === "checkbox" ? evt.target.checked : evt.target.value;
        // setDevise({
        //     ...devise,
        //     [name]: value,
        // });

        // setDevises(devises => ({}));
        // console.log(name, value);
    };

    const handleAddMouvement = (e) => {
        e.preventDefault();
        console.log(data);
        post(route("stocks.mouvements.store"), {
            preserveScroll: true,
        });
    };

    const handleChangeEntrepot = (e) => {
        // e.preventDefault();
        // console.log(data);
        setData("entrepot_id", e.value);
        setEntrepots(
            dataEntrepots
                .filter((w) => w.id !== e.value)
                .map((entrepot) => ({
                    id: entrepot.id,
                    value: entrepot.id,
                    label: `${entrepot.entrepot_designation}`,
                    principal: Boolean(entrepot.entrepot_principal),
                }))
        );
        // post(route("stocks.inventaires.store"), {
        //     preserveScroll: true,
        // });
    };

    const handleChangeEntrepotTo = (e) => {
        // e.preventDefault();
        // console.log(data);
        setData("to_entrepot_id", e.value);
        setEntrepots(
            dataEntrepots
                .filter((w) => w.id !== e.value)
                .map((entrepot) => ({
                    id: entrepot.id,
                    value: entrepot.id,
                    label: `${entrepot.entrepot_designation}`,
                    principal: Boolean(entrepot.entrepot_principal),
                }))
        );
        // post(route("stocks.inventaires.store"), {
        //     preserveScroll: true,
        // });
    };

    const ExampleCustomInput = forwardRef(({ value, onClick }, ref) => (
        <>
            {/* <button
                className="example-custom-input"
                onClick={onClick}
                ref={ref}
            >
                {value}
            </button> */}

            <input
                // id="date"
                // name="date"
                className={
                    errors.date
                        ? "input-brand-sm form-control br-xs input-error"
                        : "input-brand-sm form-control br-xs"
                }
                // type="text"
                // placeholder="Date"
                // value={data.date || ""}
                // onChange={(e) => setData("date", e.target.value)}
            />
        </>
    ));

    return (
        <>
            <Head title={`${title} - ${auth.currentCompany.comp_nom}`} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleAddMouvement}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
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
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-md-8 p-0-forced">
                                            {/* <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="transaction_type">
                                                            Type{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="transaction_type"
                                                            name="transaction_type"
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
                                                            options={typesMouvements}
                                                            defaultValue={typesMouvements[0]}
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
                                                                    "transaction_type",
                                                                    e.value
                                                                )
                                                            }
                                                        />
                                                        {errors.transaction_type && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.transaction_type
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div> */}

                                            {/* <hr /> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot">
                                                            {`${
                                                                mouvementType ===
                                                                "transfer"
                                                                    ? `Depuis l'entrepôt`
                                                                    : "Entrepôt"
                                                            }`}{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="entrepot"
                                                            name="entrepot"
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
                                                            options={entrepots}
                                                            // defaultValue={entrepots.filter(
                                                            //     (w) =>
                                                            //         w.principal ===
                                                            //         true
                                                            // )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataEntrepots.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataEntrepots.map(d => d.id))
                                                            // }
                                                            // isDisabled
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
                                                            onChange={mouvementType === "transfer" ? handleChangeEntrepot : (e) => setData("entrepot_id", e.value)}
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.entrepot && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {mouvementType === "transfer" && (
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                        <div className="form-group">
                                                            <label htmlFor="entrepot">
                                                                Vers l'entrepôt{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                id="entrepot"
                                                                name="entrepot"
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
                                                                    entrepots
                                                                }
                                                                // defaultValue={entrepots.filter(
                                                                //     (w) =>
                                                                //         w.principal ===
                                                                //         true
                                                                // )}
                                                                // isOptionDisabled
                                                                // isOptionDisabled={(option) => dataEntrepots.map(d => d.id !== option. value) }
                                                                // isOptionDisabled={(
                                                                //     option
                                                                // ) =>
                                                                //     option.includes(dataEntrepots.map(d => d.id))
                                                                // }
                                                                // isDisabled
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
                                                                onChange={handleChangeEntrepotTo}
                                                                // isMulti={allowedMultiCategorie}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {errors.entrepot && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.entrepot
                                                                    }
                                                                </span>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                            {/* <hr/> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot">
                                                            Produit{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <Select
                                                            id="entrepot"
                                                            name="entrepot"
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
                                                            options={articles}
                                                            // defaultValue={entrepots.filter(
                                                            //     (w) =>
                                                            //         w.principal ===
                                                            //         true
                                                            // )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataEntrepots.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataEntrepots.map(d => d.id))
                                                            // }
                                                            // isDisabled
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
                                                                    "entrepot",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.entrepot && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.entrepot
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Type de mouvement de stock */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Type{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <RadioGroup.Root
                                                            className="RadioGroupRoot"
                                                            defaultValue={
                                                                mouvementType
                                                            }
                                                            aria-label="Suivi stock"
                                                            // disabled={
                                                            //     !data.item_stocked
                                                            // }
                                                            onValueChange={
                                                                handleChangeMouvementType
                                                            }
                                                        >
                                                            <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                                                <li
                                                                    key={
                                                                        "radio_group_item_1"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="in"
                                                                        id="in"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="in"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "In"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_2"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="out"
                                                                        id="out"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="out"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Out"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                                <li
                                                                    key={
                                                                        "radio_group_item_3"
                                                                    }
                                                                    className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                >
                                                                    <RadioGroup.Item
                                                                        className="RadioGroupItem"
                                                                        value="transfer"
                                                                        id="transfer"
                                                                    >
                                                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                    </RadioGroup.Item>
                                                                    <label
                                                                        className="Label d-flex align-items-center ms-10px"
                                                                        htmlFor="transfer"
                                                                    >
                                                                        <span className="label__txt">
                                                                            {t(
                                                                                "Transfer"
                                                                            )}
                                                                        </span>
                                                                    </label>
                                                                </li>
                                                            </ul>
                                                        </RadioGroup.Root>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="titre">
                                                            Quantité{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="titre"
                                                            name="titre"
                                                            className={
                                                                errors.titre
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="number"
                                                            min="1"
                                                            placeholder="Quantité"
                                                            value={
                                                                data.titre || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "titre",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.titre && (
                                                            <span className="error-msg">
                                                                {errors.titre}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="date">
                                                            Date{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>

                                                        {/* <Popover>
                                                            <PopoverTrigger
                                                                asChild
                                                            >
                                                                <Button
                                                                    variant={
                                                                        "outline"
                                                                    }
                                                                    className={""}
                                                                >
                                                                    <CalendarIcon className="mr-2 h-4 w-4" />
                                                                    {date ? (
                                                                        format(
                                                                            date,
                                                                            "PPP"
                                                                        )
                                                                    ) : (
                                                                        <span>
                                                                            Pick
                                                                            a
                                                                            date
                                                                        </span>
                                                                    )}
                                                                </Button>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-0">
                                                                <Calendar
                                                                    mode="single"
                                                                    selected={
                                                                        date
                                                                    }
                                                                    onSelect={
                                                                        setDate
                                                                    }
                                                                    initialFocus
                                                                />
                                                            </PopoverContent>
                                                        </Popover> */}

                                                        <input
                                                            id="date"
                                                            name="date"
                                                            className={
                                                                errors.date
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="date"
                                                            placeholder="Date"
                                                            value={
                                                                data.date || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "date",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {/* <div className="input-group d-flex c-w-100">
                                                            <DatePicker
                                                                name="date"
                                                                id="date"
                                                                style={{
                                                                    width: "100%",
                                                                }}
                                                                className={
                                                                    "input-brand-sm form-control br-xs"
                                                                }
                                                                selected={
                                                                    startDate
                                                                }
                                                                onChange={(
                                                                    date
                                                                ) => [
                                                                    setStartDate(
                                                                        date
                                                                    ),
                                                                    setData(
                                                                        "date",
                                                                        startDate
                                                                    ),
                                                                ]}
                                                                locale="fr"
                                                            />
                                                            <div className="input-group-prepend">
                                                                <span className="input-brand-sm br-xs">
                                                                    <span
                                                                        style={{
                                                                            fontWeight:
                                                                                "bold",
                                                                        }}
                                                                        className="icon-avatar"
                                                                    ></span>
                                                                </span>
                                                            </div>
                                                        </div> */}
                                                        {errors.date && (
                                                            <span className="error-msg">
                                                                {errors.date}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="notes">
                                                            Commentaire{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name="notes"
                                                            id="notes"
                                                            value={data.notes}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "notes",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Commentaire"
                                                        ></textarea>
                                                    </div>
                                                </div>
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
                                                // as="button"
                                                disabled={
                                                    !isDirty || processing
                                                }
                                            >
                                                {processing
                                                    ? "Ajout en cours..."
                                                    : "Ajouter"}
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

MouvementsStockCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInventairesCreate}
        />
    </AppLayout>
);

export default MouvementsStockCreatePage;
