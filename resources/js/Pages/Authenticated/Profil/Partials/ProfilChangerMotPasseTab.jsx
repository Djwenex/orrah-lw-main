import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";

import { SubMenuContext } from "@/Components/Main/Main";
import { scrollToTop } from "@/Helpers/Helpers";

const ProfilChangerMotPasseTab = () => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const oldPassRef = useRef();
    const passwordInput = useRef();
    const currentPasswordInput = useRef();

    const openSubMenu = useContext(SubMenuContext);

    const {
        data,
        setData,
        errors,
        put,
        reset,
        processing,
        isDirty,
        recentlySuccessful,
    } = useForm({
        current_password: "",
        password: "",
        password_confirmation: "",
    });

    const handleUpdateMotDePasse = (e) => {
        e.preventDefault();

        put(route("admin.password.update"), {
            preserveScroll: true,
            onSuccess: () => reset(),
            onError: (errors) => {
                if (errors.password) {
                    reset("password", "password_confirmation");
                    passwordInput.current.focus();
                }

                if (errors.current_password) {
                    reset("current_password");
                    currentPasswordInput.current.focus();
                }
            },
        });
    };

    useEffect(() => {
        currentPasswordInput.current.focus();
        scrollToTop();
    }, []);

    return (
        <>
            <form onSubmit={handleUpdateMotDePasse}>
                <div className="cust-card shadow-none mb-0">
                    <div className="cust-card-header flex-column">
                        <h5
                            style={{
                                margin: "0",
                                // fontWeight: "450",
                                color: "var(--color-txt)",
                            }}
                        >
                            Changer de mot de passe
                        </h5>

                        {/* <hr /> */}
                    </div>
                    <div className="cust-card-body cust-shadow">
                        <div
                            className={`p-0-forced ${
                                openSubMenu ? "col-md-12" : "col-md-8"
                            }`}
                        >
                            <p
                                style={{
                                    // marginBottom: "0",
                                    fontWeight: "450",
                                }}
                            >
                                Les champs marqués d'un ast&eacute;risque (
                                <span className="__ast">*</span>) sont
                                obligatoires.
                            </p>
                            <div className="form-row d-flex">
                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                    <div className="form-group">
                                        <label htmlFor="current_password">
                                            Mot de passe actuel{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <input
                                            ref={currentPasswordInput}
                                            id="current_password"
                                            name="current_password"
                                            className={
                                                errors.current_password
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            // className="input-brand-sm form-control br-xs"
                                            type="password"
                                            placeholder="Votre mot de passe actuel"
                                            value={data.current_password || ""}
                                            onChange={(e) =>
                                                setData(
                                                    "current_password",
                                                    e.target.value
                                                )
                                            }
                                            // onChange={handleChange}
                                        />

                                        {errors.current_password && (
                                            <span className="error-msg">
                                                {errors.current_password}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <hr />

                            <div className="form-row d-flex">
                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                    <div className="form-group">
                                        <label htmlFor="password">
                                            Nouveau mot de passe{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <input
                                            ref={passwordInput}
                                            id="password"
                                            name="password"
                                            className={
                                                errors.password
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            // className="input-brand-sm form-control br-xs"
                                            type="password"
                                            placeholder="Votre nouveau mot de passe"
                                            value={data.password || ""}
                                            onChange={(e) =>
                                                setData(
                                                    "password",
                                                    e.target.value
                                                )
                                            }
                                            // onChange={handleChange}
                                        />

                                        {errors.password && (
                                            <span className="error-msg">
                                                {errors.password}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="form-row d-flex">
                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                                    {/* <div className="col-lg-6 p-0-forced"> */}
                                    <div className="form-group">
                                        <label htmlFor="password_confirmation">
                                            Confirmation mot de passe{" "}
                                            <span className="__ast">*</span>
                                        </label>
                                        <input
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            className={
                                                errors.password_confirmation
                                                    ? "input-brand-sm form-control br-xs input-error"
                                                    : "input-brand-sm form-control br-xs"
                                            }
                                            // className="input-brand-sm form-control br-xs"
                                            type="password"
                                            placeholder="Confirmer nouveau mot de passe"
                                            value={
                                                data.password_confirmation || ""
                                            }
                                            onChange={(e) =>
                                                setData(
                                                    "password_confirmation",
                                                    e.target.value
                                                )
                                            }
                                            // onChange={handleChange}
                                        />
                                        {errors.password_confirmation && (
                                            <span className="error-msg">
                                                {errors.password_confirmation}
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
                                disabled={!isDirty | processing}
                            >
                                {processing
                                    ? "En cours..."
                                    : "Changer le mot de passe"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default ProfilChangerMotPasseTab;
