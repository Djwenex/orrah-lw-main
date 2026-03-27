import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";

import { SubMenuContext } from "@/Components/Main/Main";
import { screenLoaderFadeOutAnimation, scrollToTop } from "@/Helpers/Helpers";

const ProfilTab = () => {
    const user = usePage().props.auth.user;
    useEffect(() => {
        nomRef.current.focus();
        scrollToTop();
        console.log;
    }, []);

    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    const nomRef = useRef();

    const openSubMenu = useContext(SubMenuContext);

    const {
        data,
        setData,
        patch,
        processing,
        reset,
        setDefaults,
        hasErrors,
        errors,
        isDirty,
    } = useForm({
        name: user.name,
        user_nom: user.user_nom,
        user_prenom: user.user_prenom,
        email: user.email,
    });

    const handleUpdateProfil = (e) => {
        e.preventDefault();

        patch(route("admin.profil.update"), {
            onSuccess: () => {
                // reset();
                setDefaults()
            }
        });
    };

    return (
        <>
            <form onSubmit={handleUpdateProfil}>
                <div className="cust-card shadow-none">
                    <div className="cust-card-header flex-column">
                        <h5
                            style={{
                                margin: "0",
                                // fontWeight: "450",
                                color: "var(--color-txt)",
                            }}
                        >
                            Profil
                        </h5>
                        <p
                            style={{
                                marginBottom: "0",
                                fontWeight: "450",
                            }}
                        >
                            Vos informations de compte.
                        </p>
                        {/* <hr /> */}
                    </div>
                    <div className="cust-card-body cust-shadow">
                        <div
                            className={`p-0-forced ${
                                openSubMenu ? "col-md-12" : "col-md-8"
                            }`}
                        >
                            <p
                                style={
                                    {
                                        // marginBottom: "0",
                                        // fontWeight: "450",
                                    }
                                }
                            >
                                Les champs marqués d'un ast&eacute;risque (
                                <span className="__ast">*</span>) sont
                                obligatoires.
                            </p>
                            {/* Sub menu open: {openSubMenu ? "True" : "False"} */}

                            <div className="form-row d-flex">
                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                    <div className="form-group">
                                        <label htmlFor="name">
                                            Nom <span className="__ast">*</span>
                                        </label>
                                        <input
                                            ref={nomRef}
                                            id="name"
                                            name="name"
                                            className={
                                                errors.name
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            // className="input-brand-sm form-control br-xs"
                                            type="text"
                                            placeholder="Votre nom"
                                            value={data.name || ""}
                                            onChange={(e) =>
                                                setData(
                                                    "name",
                                                    e.target.value
                                                )
                                            }
                                            // onChange={handleChange}
                                        />
                                        {errors.name && (
                                            <span className="error-msg">
                                                {errors.name}
                                            </span>
                                        )}
                                    </div>
                                </div>
                                {/* <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                                    <div className="form-group">
                                        <label htmlFor="user_prenom">
                                            Pr&eacute;nom{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <input
                                            id="user_prenom"
                                            name="user_prenom"
                                            className={
                                                errors.user_prenom
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            type="text"
                                            placeholder={"Votre prenom"}
                                            value={data.user_prenom || ""}
                                            onChange={(e) =>
                                                setData(
                                                    "user_prenom",
                                                    e.currentTarget.value
                                                )
                                            }
                                        />
                                        {errors.user_prenom && (
                                            <span className="error-msg">
                                                {errors.user_prenom}
                                            </span>
                                        )}
                                    </div>
                                </div> */}
                            </div>
                            <hr />

                            <div className="form-row d-flex">
                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                    <div className="form-group">
                                        <label htmlFor="email">
                                            Mail{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <input
                                            id="email"
                                            name="email"
                                            className={
                                                errors.email
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            // className="input-brand-sm form-control br-xs"
                                            type="text"
                                            placeholder="Votre adresse mail"
                                            value={data.email || ""}
                                            onChange={(e) =>
                                                setData("email", e.target.value)
                                            }
                                            // onChange={handleChange}
                                        />

                                        {errors.email && (
                                            <span className="error-msg">
                                                {errors.email}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cust-card-footer inner">
                        <span className="rounded__design__left"></span>
                        <span className="rounded__design__right"></span>
                        <div className="col-lg-12 p-0-forced">
                            <button
                                className="btn btn-brand-xs btn-br-xs"
                                type="submit"
                                disabled={!isDirty | processing}
                            >
                                {processing
                                    ? "Enregistrement..."
                                    : "Enregistrer"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default ProfilTab;
