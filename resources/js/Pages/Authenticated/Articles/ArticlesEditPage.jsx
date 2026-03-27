import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useRef,
    useMemo,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";
import JoditEditor from "jodit-react";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";

import Select from "react-select";
import * as RadioGroup from "@radix-ui/react-radio-group";

import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    scrollToTop,
    typesArticle,
    showDateNaissance,
    showDate,
    parseToDateObject,
    dateRangeOptions,
    showDateTime,
} from "@/Helpers/Helpers";
import Container from "@/Components/Main/Container";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";
// import NoProductAlert from "./Partials/NoProductAlert";

import Chart from "react-apexcharts";
import InlineAlert from "@/Components/Alerts/InlineAlert";

// const {data, setData}

const title = "Rédiger un article";
// const subTitle = "Ajouter un groupe de compte";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdRapportsCreate = [
    {
        text: "Articles",
        link: "admin.articles.index",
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

const ArticlesEditPage = ({ auth, article }) => {
    const { errors } = usePage().props;
    const taxeRef = useRef();
    const contentRef = useRef();

    const dataTags = usePage().props.tags;
    const dataRubriques = usePage().props.rubriques;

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

    const [startDatePost, setStartDatePost] = useState(
        // article.post_date
        //     ? parseToDateObject(article.post_date)
        //     : new Date()

        article.post_date ? new Date(article.post_date) : new Date()
    );

    // const [clearing, setClearing] = useState(false);
    // const [isOnAllInfractions, setIsOnAllInfractions] = useState(true);
    const [postStatus, setPostStatus] = useState(article.post_status);

    const [isLaUne, setIsLaUne] = useState(Boolean(article.post_laune));
    const [isSelection, setIsSelection] = useState(
        Boolean(article.post_selection)
    );
    const [isCommentOpen, setIsCommentOpen] = useState(
        Boolean(article.post_comment)
    );

    const [isPublishNow, setIsPublishNow] = useState(true);

    const [content, setContent] = useState(article.post_content);

    // const [infractions, setInfractions] = useState(
    //     dataInfractions.map(({ id, vio_nom }, index) => ({
    //         index,
    //         id,
    //         value: id,
    //         label: vio_nom,
    //     }))
    // );
    const [rubriques, setRubriques] = useState(
        dataRubriques.map(({ ID, rub_libelle }, index) => ({
            index,
            id: ID,
            value: ID,
            label: rub_libelle,
        }))
    );

    const [tags, setTags] = useState(
        dataTags.map(({ term_id, term_name }, index) => ({
            index,
            id: term_id,
            value: term_id,
            label: term_name,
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
        console.log("Article to edit: ", article);
    }, []);

    // useEffect(() => {
    //     setData("rpt_start_date", showDate(startDate));
    // }, [startDate]);

    // useEffect(() => {
    //     setData("rpt_end_date", showDate(endDate));
    // }, [endDate]);

    useEffect(() => {
        setData("post_status", postStatus);
        // setClearing(false);
    }, [postStatus]);

    useEffect(() => {
        setData("post_comment", isCommentOpen);
        // setClearing(false);
    }, [isCommentOpen]);

    useEffect(() => {
        setData("post_selection", isSelection);
        // setClearing(false);
    }, [isSelection]);

    useEffect(() => {
        setData("post_laune", isLaUne);
        // setClearing(false);
    }, [isLaUne]);

    useEffect(() => {
        setData("post_publish_now", isPublishNow);
        // setClearing(false);
    }, [isPublishNow]);

    useEffect(() => {
        setData("post_date_custom", showDateTime(startDatePost));
    }, [startDatePost]);

    const editor = useRef(null);

    const config = useMemo(
        () => ({
            toolbarStickyOffset: 112,
            readonly: false,
            placeholder: "Tapez le texte de votre article",
            defaultActionOnPaste: "insert_as_html",
            defaultLineHeight: 1.5,
            height: "auto",
            minHeight: 800,
            enter: "p",
            triggerChangeEvent: true,
            toolbarButtonSize: "middle",
            theme: "default",
            // options that we defined in above step.
            // buttons: options,
            // buttonsMD: options,
            // buttonsSM: options,
            // buttonsXS: options,
            statusbar: false,
            sizeLG: 900,
            sizeMD: 700,
            sizeSM: 400,
            sizeSM: 400,
            toolbarAdaptive: true,
        }),
        []
    );

    // const [taxeStatus, setTaxeStatus] = useState(true);

    // const initialData = {
    //     start_date: showDate(startDate),
    //     end_date: showDate(endDate),
    // };

    // useEffect(() => {
    //     setData("statut", taxeStatus);
    // }, [taxeStatus]);

    const { data, setData, post, processing, progress, hasErrors, isDirty } =
        useForm({
            id: article.ID,
            post_title: article.post_title,
            post_excerpt: article.post_excerpt,
            post_content: article.post_content,
            post_coverture: article.post_cover,
            post_cover: null,
            post_cover_credit: article.post_cover_credit,
            post_date_custom: showDateTime(startDatePost),
            // rpt_end_date: showDate(endDate),
            // rpt_all_infractions: isOnAllInfractions,
            // infractions: [],
            categories:
                article.get_categories_relation.length > 0
                    ? article.get_categories_relation.map((cat) => cat.ID)
                    : [],

            tags:
                article.get_term_relation.length > 0
                    ? article.get_term_relation.map((tag) => tag.term_id)
                    : [],
            post_status: postStatus,
            post_type: article.post_type,

            post_comment: isCommentOpen,
            post_selection: isSelection,
            post_laune: isLaUne,
            post_publish_now: isPublishNow,
        });

    const handleChangeDates = (dates) => {
        console.log(dates);
        const [start, end] = dates;

        // setStartDate(start);
        // setEndDate(end);

        setData("start_date", showDate(startDate));
        setData("end_date", showDate(endDate));

        console.log("Data on change: ", data);
    };

    const handleChangePostStatus = (e) => {
        if (e === "publish" || e === "draft" || e === "private") {
            setPostStatus(e);
        }
    };

    const handleToggleCommentOpen = (e) => {
        setIsCommentOpen((isCommentOpen) => !isCommentOpen);
    };

    const handleToggleSelection = (e) => {
        setIsSelection((isSelection) => !isSelection);
    };

    const handleToggleLaUne = (e) => {
        setIsLaUne((isLaUne) => !isLaUne);
    };

    const handleTogglePublishNow = (e) => {
        setIsPublishNow((isPublishNow) => !isPublishNow);
    };

    const handleUpdateArticle = (e) => {
        e.preventDefault();
        console.log("Data on submit edit: ", data);
        // post(route("rapports.dossiers.cas.get"));
        router.post(route("admin.articles.update"), {
            _method: 'put',
            forceFormData: true,
            preserveScroll: true,
            ...data
        });
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row ctn-br-rad body-before">
                        <form onSubmit={handleUpdateArticle}
                            encType="multipart/form-data">
                            <div className="col-lg-12 p-0-forced">
                                <div className="shadow-none cust-card">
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
                                    <div className="cust-card-body cust-shadow d-flex">
                                        <div className="col-md-8 p-0-forced">
                                            {/* <div className="form-row d-flex">
                                                <div className="p-0 col-md-12 col-sm-12 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="post_title">
                                                            Titre{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.post_title &&
                                                                "input-error"
                                                            }`}
                                                            name="post_title"
                                                            id="post_title"
                                                            value={
                                                                data.post_title || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "post_title",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="2"
                                                            placeholder="Titre"
                                                        ></textarea>

                                                        {errors.post_title && (
                                                            <InlineAlert
                                                                className="error-msg"
                                                                icon="alert-triangle"
                                                                message={
                                                                    errors.post_title
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="p-0 col-md-12 col-sm-12 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="post_excerpt">
                                                            Extrait{" "}
                                                        </label>
                                                        <textarea
                                                            className={`input-brand-sm form-control br-xs ${
                                                                errors.post_excerpt &&
                                                                "input-error"
                                                            }`}
                                                            name="post_excerpt"
                                                            id="post_excerpt"
                                                            value={
                                                                data.post_excerpt || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "post_excerpt",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Extrait"
                                                        ></textarea>
                                                        {errors.post_excerpt && (
                                                            <InlineAlert
                                                                className="error-msg"
                                                                icon="alert-triangle"
                                                                message={
                                                                    errors.post_excerpt
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </div> */}

                                            <div className="form-row d-flex">
                                                <div className="p-0 col-md-12 col-sm-12 col-xs-12 me-10px">
                                                    <div className="form-group">
                                                        {/* <label htmlFor="post_content">
                                                            Contenu{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label> */}
                                                        <JoditEditor
                                                            ref={editor}
                                                            value={content}
                                                            config={config}
                                                            tabIndex={1} // tabIndex of textarea
                                                            onBlur={(
                                                                newContent
                                                            ) => [
                                                                setContent(
                                                                    newContent
                                                                ),
                                                                setData(
                                                                    "post_content",
                                                                    newContent
                                                                ),
                                                            ]} // preferred to use only this option to update the content for performance reasons
                                                            onChange={(
                                                                newContent
                                                            ) => {}}
                                                        />
                                                        {errors.post_content && (
                                                            <InlineAlert
                                                                className="error-msg"
                                                                icon="alert-triangle"
                                                                message={
                                                                    errors.post_content
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <div className="form-row d-flex">
                                                <div className="p-0 col-md-6 col-sm-6 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_id">
                                                            Période{" "}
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
                                                            options={
                                                                dateRangeOptions
                                                            }
                                                            defaultValue={dateRangeOptions.filter(
                                                                (o) =>
                                                                    o.value ===
                                                                    "custom"
                                                            )}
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
                                                <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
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
                                                                fixedHeight
                                                                placeholderText="Date de debut"
                                                                dateFormat="d MMMM, yyyy"
                                                                style={{
                                                                    width: "100%",
                                                                }}
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.rpt_start_date &&
                                                                    "input-error"
                                                                }`}
                                                                locale="fr"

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
                                                <div className="p-0 col-md-6 col-sm-6 col-xs-12 me-10px">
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
                                                                fixedHeight
                                                                placeholderText="Date de fin"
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
                                                        className="mb-0 lbl-brand ms-10px"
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
                                            )} */}
                                        </div>

                                        <div className="p-0 col-md-4 col-sm-12">
                                            <div className="aside__ctn">
                                                {/* <h5
                                                    style={{
                                                        color: "var(--color-txt)",
                                                        marginTop: "0",
                                                    }}
                                                >
                                                    Ventes{" "}
                                                </h5> */}
                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-6 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="post_cover">
                                                                Image de
                                                                couverture{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <div className="input-group d-flex">
                                                                <input
                                                                    style={{
                                                                        fontSize:
                                                                            ".9em",
                                                                    }}
                                                                    id="post_cover"
                                                                    name="post_cover"
                                                                    className="input-brand-sm form-control br-xs"
                                                                    type="file"
                                                                    // multiple="multiple"
                                                                    placeholder="Image de couverture"
                                                                    // value={
                                                                    //     data.post_cover ||
                                                                    //     null
                                                                    // }
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        setData(
                                                                            "post_cover",
                                                                            e
                                                                                .target
                                                                                .files[0]
                                                                        )
                                                                    }
                                                                />
                                                                <div className="input-group-prepend">
                                                                    <span
                                                                        // disabled
                                                                        className="input-brand-sm br-xs"
                                                                        // id="categorie_parente"
                                                                        // name="categorie_parente"
                                                                    >
                                                                        <span
                                                                            className={`icon-image`}
                                                                        ></span>
                                                                    </span>
                                                                </div>
                                                            </div>
                                                            {/* {progress && (
                                                                <progress
                                                                    value={
                                                                        progress.percentage
                                                                    }
                                                                    max="100"
                                                                >
                                                                    {
                                                                        progress.percentage
                                                                    }
                                                                    %
                                                                </progress>
                                                            )} */}

                                                            {/* <span className="input__tips">
                                                                Si cet
                                                                collaborteur est
                                                                un vendeur, vous
                                                                pouvez
                                                                specificer sa
                                                                commission sur
                                                                les ventes.
                                                            </span> */}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-6 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="post_cover_credit">
                                                                Description de
                                                                l'image de
                                                                couverture{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            {/* <div className="input-group d-flex"> */}
                                                            <input
                                                                id="post_cover_credit"
                                                                name="post_cover_credit"
                                                                className="input-brand-sm form-control br-xs"
                                                                type="text"
                                                                placeholder="Legende de l'image de couverture"
                                                                value={
                                                                    data.post_cover_credit ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "post_cover_credit",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                            />
                                                        </div>
                                                    </div>
                                                </div>

                                                <hr />

                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="post_title">
                                                                Titre{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <textarea
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.post_title &&
                                                                    "input-error"
                                                                }`}
                                                                name="post_title"
                                                                id="post_title"
                                                                value={
                                                                    data.post_title ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "post_title",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                // cols="30"
                                                                rows="2"
                                                                placeholder="Titre de l'article"
                                                            ></textarea>

                                                            {errors.post_title && (
                                                                <InlineAlert
                                                                    className="error-msg"
                                                                    icon="alert-triangle"
                                                                    message={
                                                                        errors.post_title
                                                                    }
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="post_excerpt">
                                                                Extrait{" "}
                                                            </label>
                                                            <textarea
                                                                className={`input-brand-sm form-control br-xs ${
                                                                    errors.post_excerpt &&
                                                                    "input-error"
                                                                }`}
                                                                name="post_excerpt"
                                                                id="post_excerpt"
                                                                value={
                                                                    data.post_excerpt ||
                                                                    ""
                                                                }
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "post_excerpt",
                                                                        e
                                                                            .currentTarget
                                                                            .value
                                                                    )
                                                                }
                                                                // cols="30"
                                                                rows="5"
                                                                placeholder="Extrait"
                                                            ></textarea>
                                                            {errors.post_excerpt && (
                                                                <InlineAlert
                                                                    className="error-msg"
                                                                    icon="alert-triangle"
                                                                    message={
                                                                        errors.post_excerpt
                                                                    }
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <hr />
                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="">
                                                                Statut article
                                                            </label>
                                                            <RadioGroup.Root
                                                                className="RadioGroupRoot"
                                                                defaultValue={
                                                                    postStatus
                                                                }
                                                                aria-label="Mode largeur"
                                                                onValueChange={
                                                                    handleChangePostStatus
                                                                }
                                                            >
                                                                <ul className="p-0 m-0 grouped__options d-flex justiy-content-between">
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_1"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="private"
                                                                            id="private"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                postStatus ===
                                                                                    "private" &&
                                                                                "width__selected n-a"
                                                                            }`}
                                                                            htmlFor="private"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Privé
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_3"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="draft"
                                                                            id="draft"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                postStatus ===
                                                                                    "draft" &&
                                                                                "width__selected draft"
                                                                            }`}
                                                                            htmlFor="draft"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Brouillon
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_2"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="publish"
                                                                            id="publish"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                postStatus ===
                                                                                    "publish" &&
                                                                                "width__selected published"
                                                                            }`}
                                                                            htmlFor="publish"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Public
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                </ul>
                                                            </RadioGroup.Root>
                                                        </div>
                                                    </div>
                                                </div>
                                                <hr />

                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="rub_parent_id">
                                                                Type de
                                                                publication{" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <Select
                                                                id="rub_parent_id"
                                                                name="rub_parent_id"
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
                                                                    typesArticle
                                                                }
                                                                defaultValue={typesArticle.filter(
                                                                    (t) =>
                                                                        t.value ===
                                                                        article.post_type
                                                                )}
                                                                isDisabled
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
															la catégorie parente"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Type
                                                                            de
                                                                            publication
                                                                            non
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "rub_parent_id",
                                                                        e.value
                                                                    )
                                                                }
                                                                // isMulti={true}
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {/* {errors.rub_parent_id && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.rub_parent_id
                                                                    }
                                                                </span>
                                                            )} */}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <hr/> */}

                                                {/* <p
                                                    style={{
                                                        fontWeight: "450",
                                                        fontSize: ".85em",
                                                        marginBottom: "15px",
                                                    }}
                                                >
                                                    Options de mode de largeur
                                                </p> */}

                                                <hr />

                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="categories">
                                                                Rubrique{" "}
                                                                <span className="__ast">
                                                                    *
                                                                </span>
                                                            </label>
                                                            <Select
                                                                // menuPlacement="top"
                                                                // menu
                                                                id="categories"
                                                                name="categories"
                                                                className={`custom-select-container ${
                                                                    errors.categories &&
                                                                    "input-error"
                                                                }`}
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
                                                                    rubriques
                                                                }
                                                                defaultValue={article.get_categories_relation?.map(
                                                                    (cat) => ({
                                                                        id: cat.ID,
                                                                        value: cat.ID,
                                                                        label: `${cat.rub_libelle}`,
                                                                    })
                                                                )}
                                                                isClearable
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
															la catégorie"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Rubrique
                                                                            non
                                                                            trouvée.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "categories",
                                                                        [
                                                                            ...e.map(
                                                                                (
                                                                                    cat
                                                                                ) =>
                                                                                    cat.value
                                                                            ),
                                                                        ]
                                                                    )
                                                                }
                                                                isMulti
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {errors.categories && (
                                                                <InlineAlert
                                                                    className="error-msg"
                                                                    icon="alert-triangle"
                                                                    message={
                                                                        errors.categories
                                                                    }
                                                                />
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                                <hr />
                                                <div className="form-row d-flex">
                                                    <div className="p-0 col-md-12 col-sm-12 col-xs-12">
                                                        <div className="form-group">
                                                            <label htmlFor="tags">
                                                                Mots-clés (tags){" "}
                                                                {/* <span className="__ast">
                                                                    *
                                                                </span> */}
                                                            </label>
                                                            <Select
                                                                // menuPlacement="top"
                                                                id="tags"
                                                                name="tags"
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
                                                                options={tags}
                                                                defaultValue={article.get_term_relation?.map(
                                                                    (tag) => ({
                                                                        id: tag.term_id,
                                                                        value: tag.term_id,
                                                                        label: `${tag.term_name}`,
                                                                    })
                                                                )}
                                                                // isClearable
                                                                isSearchable
                                                                placeholder="S&eacute;lectionner
															les mots-cles"
                                                                loadingMessage={() =>
                                                                    "Recherche..."
                                                                }
                                                                noOptionsMessage={() => (
                                                                    <>
                                                                        <span>
                                                                            Tag
                                                                            trouvé.
                                                                        </span>{" "}
                                                                    </>
                                                                )}
                                                                onChange={(e) =>
                                                                    setData(
                                                                        "tags",
                                                                        [
                                                                            ...e.map(
                                                                                (
                                                                                    tag
                                                                                ) =>
                                                                                    tag.value
                                                                            ),
                                                                        ]
                                                                    )
                                                                }
                                                                isMulti
                                                                // onSelectResetsInput={
                                                                //     true
                                                                // }
                                                            />
                                                            {/* {errors.tags && (
                                                                <span className="error-msg">
                                                                    {
                                                                        errors.tags
                                                                    }
                                                                </span>
                                                            )} */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <hr />
                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            id="post_laune"
                                                            name="post_laune"
                                                            type="checkbox"
                                                            checked={
                                                                data.post_laune
                                                            }
                                                            onChange={(e) => {
                                                                // console.log(e.target.checked);
                                                                setData(
                                                                    "post_laune",
                                                                    !data.post_laune
                                                                );
                                                            }}
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="mb-0 lbl-brand ms-10px d-flex flex-column"
                                                        htmlFor="post_laune"
                                                    >
                                                        A la une
                                                        <p
                                                            onClick={(e) =>
                                                                e.preventDefault()
                                                            }
                                                        >
                                                            Rendre visible à la
                                                            page d'accueil, dans
                                                            les slides
                                                        </p>
                                                    </label>
                                                </div>
                                                <hr />
                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            id="post_selection"
                                                            name="post_selection"
                                                            type="checkbox"
                                                            checked={
                                                                data.post_selection
                                                            }
                                                            onChange={(e) => {
                                                                // console.log(e.target.checked);
                                                                setData(
                                                                    "post_selection",
                                                                    !data.post_selection
                                                                );
                                                            }}
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="mb-0 lbl-brand ms-10px d-flex flex-column"
                                                        htmlFor="post_selection"
                                                    >
                                                        Sélection de la
                                                        rédaction
                                                        <p
                                                            onClick={(e) =>
                                                                e.preventDefault()
                                                            }
                                                        >
                                                            Sélectionner
                                                            l'article à afficher
                                                            dans la section
                                                            "Sélection de la
                                                            rédaction"
                                                        </p>
                                                    </label>
                                                </div>
                                                <hr />
                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            id="post_comment"
                                                            name="post_comment"
                                                            type="checkbox"
                                                            checked={
                                                                data.post_comment
                                                            }
                                                            onChange={(e) => {
                                                                // console.log(e.target.checked);
                                                                setData(
                                                                    "post_comment",
                                                                    !data.post_comment
                                                                );
                                                            }}
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="mb-0 lbl-brand ms-10px d-flex flex-column"
                                                        htmlFor="post_comment"
                                                    >
                                                        Commentaires
                                                        <p
                                                            onClick={(e) =>
                                                                e.preventDefault()
                                                            }
                                                        >
                                                            Autoriser les
                                                            commentaires pour
                                                            cet article
                                                        </p>
                                                    </label>
                                                </div>
                                                <hr />
                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            id="post_publish_now"
                                                            name="post_publish_now"
                                                            type="checkbox"
                                                            checked={
                                                                data.post_publish_now
                                                            }
                                                            onChange={
                                                                handleTogglePublishNow
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="mb-0 lbl-brand ms-10px d-flex flex-column"
                                                        htmlFor="post_publish_now"
                                                    >
                                                        Publication immédiate
                                                        <p
                                                            onClick={(e) =>
                                                                e.preventDefault()
                                                            }
                                                        >
                                                            Publier cet article
                                                            maintenant ou
                                                            désactiver cette
                                                            option pour
                                                            programmer une date
                                                            ou ajouter une date
                                                            antérieure.
                                                        </p>
                                                    </label>
                                                </div>
                                                {!isPublishNow && (
                                                    <>
                                                        <hr />
                                                        <div className="form-row d-flex">
                                                            <div className="p-0 col-md-12 col-sm-12 d-flex flex-column">
                                                                <div className="form-group">
                                                                    <label htmlFor="post_date_custom">
                                                                        Date
                                                                        personnalisée{" "}
                                                                        <span className="__ast">
                                                                            *
                                                                        </span>
                                                                    </label>
                                                                    <div className="input-group d-flex c-w-100">
                                                                        <DatePicker
                                                                            name="date"
                                                                            id="post_date_custom"
                                                                            // excludeDates={[
                                                                            //     { date: addDays(new Date(), 1) }
                                                                            // ]}
                                                                            // showTimeSelect
                                                                            fixedHeight
                                                                            placeholderText="Date personnalisée, ex: 1/1/1970 13:00:0"
                                                                            showTimeSelect
                                                                            dateFormat="dd/MM/yyyy h:mm aa"
                                                                            // dateFormat="MMMM d, yyyy h:mm aa"
                                                                            // style={{
                                                                            //     width: "100% !important",
                                                                            // }}
                                                                            className={`input-brand-sm form-control br-xs ${
                                                                                errors.post_date_custom &&
                                                                                "input-error"
                                                                            }`}
                                                                            selected={
                                                                                startDatePost
                                                                            }
                                                                            onChange={(
                                                                                date
                                                                            ) => [
                                                                                setStartDatePost(
                                                                                    date
                                                                                ),
                                                                            ]}
                                                                            // maxDate={
                                                                            //     new Date()
                                                                            // }
                                                                            locale="fr"
                                                                        />
                                                                        <div className="input-group-prepend">
                                                                            <span
                                                                                className={`input-brand-sm br-xs ${
                                                                                    errors.post_date_custom &&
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

                                                                    {errors.post_date_custom && (
                                                                        <InlineAlert
                                                                            className="error-msg"
                                                                            icon="alert-triangle"
                                                                            message={
                                                                                errors.post_date_custom
                                                                            }
                                                                        />
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </>
                                                )}
                                                {/* <hr/> */}
                                            </div>
                                            {/* <hr/> */}
                                        </div>
                                    </div>

                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={
                                                    !isDirty || processing
                                                }
                                            >
                                                {processing
                                                    ? postStatus === "publish"
                                                        ? "Republication..."
                                                        : "Enregistrement..."
                                                    : postStatus === "publish"
                                                    ? "Republier article"
                                                    : "Modifier article"}
                                            </button>
                                            <Link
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

ArticlesEditPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdRapportsCreate}
        />
    </SiteLayout>
);

export default ArticlesEditPage;
