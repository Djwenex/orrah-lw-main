import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";

import { SubMenuContext } from "@/Components/Main/Main";
import { scrollToTop } from "@/Helpers/Helpers";

const ProfilSignatureTab = () => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const signatureRef = useRef();

    const openSubMenu = useContext(SubMenuContext);

    const initialData = {
        pourcentage: "",
        statut: true,
        // groupe_description: "",
    };
    const { data, setData, post, processing, hasErrors, errors, isDirty } =
        useForm(initialData);


    useEffect(() => {
        signatureRef.current.focus();
        scrollToTop();
    }, []);

    return (
        <>
            <form onSubmit={(e) => console.log("Submitted: ", e)}>
                <div className="cust-card shadow-none">
                    <div className="cust-card-header flex-column">
                        <h5
                            style={{
                                margin: "0",
                                // fontWeight: "450",
                                color: "var(--color-txt)",
                            }}
                        >
                            Signature
                        </h5>

                        {/* <hr /> */}
                    </div>
                    <div className="cust-card-body cust-shadow">
                        <div
                            className={`p-0-forced ${
                                openSubMenu ? "col-md-12" : "col-md-8"
                            }`}
                        >
                            {/* <p>D'autres parametres</p> */}
                            <div className="form-row d-flex">
                                <div className="col-md-12 col-sm-12 p-0">
                                    <p
                                        style={
                                            {
                                                // marginBottom: "0",
                                                // fontWeight: "450",
                                            }
                                        }
                                    >
                                        Les champs marqués d'un
                                        ast&eacute;risque (
                                        <span className="__ast">*</span>) sont
                                        obligatoires.
                                    </p>
                                    <div className="form-group">
                                        {/* <label htmlFor="item_description">
                                                            Description
                                                        </label> */}

                                        {/* <input
                                                            className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                        /> */}
                                        <textarea
                                            ref={signatureRef}
                                            id="item_description"
                                            name="item_description"
                                            className="input-brand-sm form-control br-xs"
                                            cols="30"
                                            rows="4"
                                            placeholder={`Description`}
                                            value={data.item_description || ""}
                                            onChange={(e) =>
                                                setData(
                                                    "item_description",
                                                    e.currentTarget.value
                                                )
                                            }
                                        ></textarea>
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
                                // disabled={!isDirty | processing}
                            >
                                {"Enregistrer"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </>
    );
};

export default ProfilSignatureTab;
