import "../../../../css/admin/posts/tables.css";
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
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack } from "@/Helpers/Helpers";

const title = "Ajouter un fournisseur";
const subTitle = "Ajouter un fournisseur";
const page = "fournisseurs";

const breadcrumdFournisseursCreate = [
    {
        "text": "GRC",
    },
    {
        "text" : "Fournisseurs",
        "link" : "grc.fournisseurs.index"
    },
];

const FournisseursCreatePage = ({ auth }) => {
    const {errors} = usePage().props;
    const fournisseurNomRef = useRef();
    const { data, setData, post, processing, hasErrors } = useForm("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        fournisseurNomRef.current.focus()
    }, []);

    const handlleAddFournisseur = (e) => {
        e.preventDefault();
        // alert("Form submitted");
        post(route('grc.fournisseurs.store'));
        console.log(data)
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <div className="container-fluid">
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handlleAddFournisseur}>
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
                                        <div className="col-lg-6 col-md-7 p-0-forced">
                                            {/* <div className="colg-lg-6"> */}

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_nom">
                                                            Nom fournisseur{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={fournisseurNomRef}
                                                            id="fournisseur_nom"
                                                            name="fournisseur_nom"
                                                            value={data.fournisseur_nom || ''}
                                                            onChange={(e) => setData("fournisseur_nom", e.target.value)}
                                                            className={errors.fournisseur_nom
                                                                ? "input-brand-sm form-control br-xs input-error"
                                                                : "input-brand-sm form-control br-xs"}
                                                            type="text"
                                                            placeholder="Nom du fournisseur"

                                                        />

                                                        {errors.fournisseur_nom && (
                                                            <span className="error-msg">
                                                                {errors.fournisseur_nom}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>





                                            {/* <h6 style={{ color: "var(--color-txt)" }}>
                                                Mail ou t&eacute;l&eacute;phone requis{" "}
                                                <span className="__ast">*</span>
                                            </h6> */}
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_tel">
                                                            T&eacute;l&eacute;phone{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="fournisseur_tel"
                                                            name="fournisseur_tel"
                                                            value={data.fournisseur_tel || ''}
                                                            onChange={(e) => setData("fournisseur_tel", e.target.value)}
                                                            className={errors.fournisseur_tel
                                                                ? "input-brand-sm form-control br-xs input-error"
                                                                : "input-brand-sm form-control br-xs"}
                                                            type="text"
                                                            placeholder="T&eacute;l&eacute;phone du fournisseur"
                                                        />
                                                        {errors.fournisseur_tel && (
                                                            <span className="error-msg">
                                                                {errors.fournisseur_tel}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>

                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_mail">
                                                            Mail{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="fournisseur_mail"
                                                            name="fournisseur_mail"
                                                            value={data.fournisseur_mail || ''}
                                                            onChange={(e) => setData("fournisseur_mail", e.target.value)}
                                                            className={errors.fournisseur_mail
                                                                ? "input-brand-sm form-control br-xs input-error"
                                                                : "input-brand-sm form-control br-xs"}
                                                            type="text"
                                                            placeholder="Courrier du fournisseur"
                                                        />
                                                        {errors.fournisseur_mail && (
                                                            <span className="error-msg">
                                                                {errors.fournisseur_mail}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_web">
                                                            Site web
                                                        </label>
                                                        <input
                                                            id="fournisseur_web"
                                                            name="fournisseur_web"
                                                            value={data.fournisseur_web || ''}
                                                            onChange={(e) => setData("fournisseur_web", e.target.value)}
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Site web du fournisseur"
                                                        />
                                                    </div>
                                                </div>
                                            </div>

                                            {/* <div className="form-row d-flex">
                                                <div className="col-md-6 p-0">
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
                                            </div> */}
                                            <div className="form-row">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_adresse">
                                                            Adresse
                                                        </label>
                                                        {/* <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        /> */}
                                                        <textarea
                                                            id="fournisseur_adresse"
                                                            name="fournisseur_adresse"
                                                            value={data.fournisseur_adresse || ''}
                                                            onChange={(e) => setData("fournisseur_adresse", e.target.value)}
                                                            className="input-brand-sm form-control br-xs"
                                                            cols="30"
                                                            rows="4"
                                                            placeholder="Renseigner l'adresse du fournisseur"
                                                        ></textarea>
                                                    </div>
                                                </div>
                                            </div>

                                            <h6 style={{ display: "inline-block", color: "var(--color-txt)", paddingTop: "5px" }}>
                                                Personne de contact
                                            </h6>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_contact_nom">
                                                            Nom de la personne
                                                        </label>
                                                        <input
                                                            id="fournisseur_contact_nom"
                                                            name="fournisseur_contact_nom"
                                                            value={data.fournisseur_contact_nom || ''}
                                                            onChange={(e) => setData("fournisseur_contact_nom", e.target.value)}
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom de la personne &agrave; contacter"
                                                        />
                                                        {errors.fournisseur_contact_nom && (
                                                            <span className="error-msg">
                                                                {errors.fournisseur_contact_nom}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="fournisseur_contact_tel">
                                                            T&eacute;l&eacute;phone
                                                        </label>
                                                        <input
                                                            id="fournisseur_contact_tel"
                                                            name="fournisseur_contact_tel"
                                                            value={data.fournisseur_contact_tel || ''}
                                                            onChange={(e) => setData("fournisseur_contact_tel", e.target.value)}
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="T&eacute;l&eacute;phone de la personne &agrave; contacter"
                                                        />

                                                        {errors.fournisseur_contact_tel && (
                                                            <span className="error-msg">
                                                                {errors.fournisseur_contact_tel}
                                                            </span>
                                                        )}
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
                                                {processing ? "Ajout en cours..." : "Ajouter fournisseur"}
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

FournisseursCreatePage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdFournisseursCreate} />
    </SiteLayout>
);

export default FournisseursCreatePage;
