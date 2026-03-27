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

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { registerLocale, setDefaultLocale } from "react-datepicker";
import fr from "date-fns/locale/fr";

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

const title = "Créer un nouvel inventaire";
const subTitle = "Créer un nouvel inventaire";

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
        text: "Inventaires",
        link: "stocks.inventaires.index",
    },
];

const InventairesCreatePage = ({ auth }) => {
    const nomDeviseRef = useRef();
    const dataEntrepots = usePage().props.entrepots;

    const [startDate, setStartDate] = useState(new Date());

    // const [formState, setFormState] = useRemember(
    //     {
    //         first_name: null,
    //         last_name: null,
    //     },
    //     "Devises/Create"
    // );

    const [date, setDate] = useState();

    const devisesPosition = [
        {
            id: 1,
            value: "l",
            label: "Gauche",
        },
        {
            id: 2,
            value: "r",
            label: "Droite",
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
        // entrepot: entrepots.filter(w => w.entrepot_principal === 1).value,
        inv_titre: "",
        inv_date: startDate,
        inv_notes: "",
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

    const handleAddInventory = (e) => {
        e.preventDefault();
        console.log(data);
        post(route("stocks.inventaires.store"), {
            preserveScroll: true,
        });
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
                        <form onSubmit={handleAddInventory}>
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
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="entrepot_id">
                                                            Entrepots{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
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
                                                        <label htmlFor="inv_titre">
                                                            Titre{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="inv_titre"
                                                            name="inv_titre"
                                                            className={
                                                                errors.inv_titre
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            // min=
                                                            placeholder="Titre"
                                                            value={
                                                                data.inv_titre || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "inv_titre",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.inv_titre && (
                                                            <span className="error-msg">
                                                                {errors.inv_titre}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="inv_date">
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
                                                            id="inv_date"
                                                            name="inv_date"
                                                            className={
                                                                errors.inv_date
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            type="date"
                                                            placeholder="Date"
                                                            value={
                                                                data.inv_date || ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "inv_date",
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
                                                        {errors.inv_date && (
                                                            <span className="error-msg">
                                                                {errors.inv_date}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="inv_notes">
                                                            Notes{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name="notes"
                                                            id="notes"
                                                            value={data.inv_notes}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "inv_notes",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Notes"
                                                        ></textarea>
                                                        {errors.inv_notes && (
                                                            <span className="error-msg">
                                                                {errors.inv_notes}
                                                            </span>
                                                        )}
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
                                                    ? "Création en cours..."
                                                    : "Créer inventaire"}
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

InventairesCreatePage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInventairesCreate}
        />
    </AppLayout>
);

export default InventairesCreatePage;
