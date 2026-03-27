import "../../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useRef,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Container from "@/Components/Main/Container";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";
// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Ajouter un compte";
const subTitle = "Ajouter un compte";
const page = "clients";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdClients = [
    {
        text: "GRC",
    },
    {
        text: "Accounts",
        link: "grc.comptes.index",
    },

    // {
    //     "text" : "Ajouter client",
    //     "link" : "clients.create"
    // }
];

const ClientsCreatePage = ({ auth }) => {
    const nomRef = useRef();

    useEffect(() => {
        nomRef.current.focus();
    }, []);

    const { data, setData, post, processing, hasErrors } = useForm("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // return () => console.log(breadcumdClients);
    }, []);

    // const link = window.location.history();

    const handlleAddClient = (e) => {
        e.preventDefault();
        alert("Form submitted");
    };
    const handleAnnulerAjoutClient = (e) => {
        e.preventDefault();
        // alert(window.location.history());
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <div className="container-fluid">
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handlleAddClient}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card">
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
                                    <div className="cust-card-body d-flex">
                                        <div className="col-md-8 p-0">
                                            {/* <div className="colg-lg-6"> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input

                                                            ref={nomRef}
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Pr&eacute;nom{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex align-items-baseline">
                                                <div className="col-md-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Sexe{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <select
                                                            className="custom-select input-brand-sm form-control br-xs"
                                                            id="categorie_parente"
                                                            name="categorie_parente"
                                                            style={
                                                                {
                                                                    // margin: "0 8px",
                                                                }
                                                            }
                                                        >
                                                            <option value="1">
                                                                Masculin
                                                            </option>
                                                            <option value="1">
                                                                F&eacute;minin
                                                            </option>
                                                            <option value="2">
                                                                Non
                                                                d&eacute;fini
                                                            </option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="col-md-6 p-0 d-flex flex-column">
                                                    <label
                                                        className=""
                                                        htmlFor=""
                                                    >
                                                        Date de naissance
                                                    </label>
                                                    <div
                                                        id="birthday"
                                                        className="date-ctn d-flex"
                                                        style={{
                                                            display: "flex",
                                                        }}
                                                    >
                                                        <input
                                                            required=""
                                                            type="text"
                                                            id="birthday_day"
                                                            name="birthday_day"
                                                            className="input-brand-sm form-control br-xs"
                                                            placeholder="Jour"
                                                            aria-label="12 dernieres chiffres"
                                                            aria-describedby="basic-addon1"
                                                        />
                                                        <select
                                                            required=""
                                                            className="custom-select input-brand-sm form-control br-xs"
                                                            id="birthday_month"
                                                            name="birthday_month"
                                                            style={{
                                                                margin: "0 8px",
                                                            }}
                                                        >
                                                            <option value="dfdf">
                                                                Mois
                                                            </option>
                                                            <option value="monthTxt">
                                                                Janvier
                                                            </option>
                                                            <option value="monthTxt">
                                                                Février
                                                            </option>
                                                            <option value="monthTxt">
                                                                Mars
                                                            </option>
                                                            <option value="monthTxt">
                                                                Avril
                                                            </option>
                                                            <option value="monthTxt">
                                                                Mai
                                                            </option>
                                                            <option value="monthTxt">
                                                                Juin
                                                            </option>
                                                            <option value="monthTxt">
                                                                Juillet
                                                            </option>
                                                            <option value="monthTxt">
                                                                Aout
                                                            </option>
                                                            <option value="monthTxt">
                                                                Septembre
                                                            </option>
                                                            <option value="monthTxt">
                                                                Octobre
                                                            </option>
                                                            <option value="monthTxt">
                                                                Novembre
                                                            </option>
                                                            <option value="monthTxt">
                                                                Décembre
                                                            </option>
                                                        </select>
                                                        <input
                                                            required=""
                                                            type="text"
                                                            id="birthday_year"
                                                            name="birthday_year"
                                                            className="input-brand-sm form-control br-xs"
                                                            placeholder="Année"
                                                            aria-label="12 dernieres chiffres"
                                                            aria-describedby="basic-addon1"
                                                        />
                                                    </div>
                                                    <div id="error-birthday-ctn"></div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex align-items-baseline">
                                                <div className="col-md-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Groupe sanguin
                                                        </label>
                                                        <select
                                                            className="custom-select input-brand-sm form-control br-xs"
                                                            id="categorie_parente"
                                                            name="categorie_parente"
                                                            style={
                                                                {
                                                                    // margin: "0 8px",
                                                                }
                                                            }
                                                        >
                                                            <option value="1">
                                                                Renseignez le
                                                                groupe sanguin
                                                            </option>
                                                            <option value="1">
                                                                A+
                                                            </option>
                                                            <option value="1">
                                                                AB+
                                                            </option>
                                                            <option value="2">
                                                                O+
                                                            </option>
                                                        </select>
                                                    </div>
                                                </div>
                                                <div className="col-md-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Groupes de client
                                                        </label>
                                                        <select
                                                            className="custom-select input-brand-sm form-control br-xs"
                                                            id="categorie_parente"
                                                            name="categorie_parente"
                                                            style={
                                                                {
                                                                    // margin: "0 8px",
                                                                }
                                                            }
                                                        >
                                                            <option value="1">
                                                                Renseignez le
                                                                groupe de client
                                                            </option>
                                                            <option value="1">
                                                                VIP
                                                            </option>

                                                        </select>
                                                    </div>
                                                </div>
                                            </div>

                                            <h6
                                                style={{
                                                    color: "var(--color-txt)",
                                                }}
                                            >
                                                Mail ou t&eacute;l&eacute;phone
                                                requis{" "}
                                                <span className="__ast">*</span>
                                            </h6>
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            T&eacute;l&eacute;phone
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="col-md-6 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Mail
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-6 p-0 pe-5px-forced">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Profession
                                                        </label>
                                                        <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="">
                                                            Adresse
                                                        </label>
                                                        {/* <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        /> */}
                                                        <textarea
                                                            className="input-brand-sm form-control br-xs"
                                                            name=""
                                                            id=""
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Renseigner l'adresse de l'acheteur"
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="cust-card-footer">
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                disabled={processing}
                                                type="submit"
                                                className="btn btn-brand-xs btn-br-xs"
                                            >
                                                {processing
                                                    ? "Enregistrement..."
                                                    : "Ajouter client"}
                                            </button>
                                            <Link
                                                onClick={handleGoBack}
                                                className="btn btn-brand-xs br btn-xs-cancel"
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
                </div>
            </section>
        </>
    );
};

ClientsCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdClients} />
    </SiteLayout>
);

export default ClientsCreatePage;
