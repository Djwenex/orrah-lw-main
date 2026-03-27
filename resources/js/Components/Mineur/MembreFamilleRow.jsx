import React, { useEffect, useState } from "react";
import Select from "react-select";
import { capitalize, liensParente } from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";

const MembreFamilleRow = ({
    index = 0,
    id = "",
    totalMembers = 0,
    genre = "",
    lien = "",
    nom = "",
    prenom = "",
    fonction = "",
    mail = "",
    mobile = "",
    fixe = "",
    adresse = "",
    decede,
    responsable,
    errors = [],
    onHandleChangeRespStatus = false,
    onHandleChangeDeathStatus = false,
    onHandleChangeMemberInputs = false,
    onHandleChangeParental = false,
    onHandleChangeMemberCivilite = false,
    onHandleRemoveMemberRow = false,
}) => {
    const { t } = useLaravelReactI18n();

    const genres = [
        {
            id: "m",
            value: "m",
            label: capitalize(t("male")),
        },
        {
            id: "f",
            value: "f",
            label: capitalize(t("female")),
        },
    ];
    // let idSct;

    const [isResponsable, setIsResponsable] = useState(responsable);
    const [isDead, setIsDead] = useState(decede);

    useEffect(() => {
        setIsResponsable(responsable);
        setIsDead(decede);
        console.log("Genre: ", genre);
    }, []);

    // useEffect(() => {
    //     setIsDead(decede);
    // }, [isDead]);

    // useEffect(() => {
    //     setIsDead(decede);
    // }, [isDead]);

    return (
        <>
            <section
                key={index}
                id={`sct__item__${index}`}
                className={`sct__item__ctn`}
            >
                <h5
                    className="d-flex align-items-center justify-content-between"
                    style={{
                        color: "var(--color-txt)",
                        borderBottom: "1px solid #e4e4e4",
                        paddingBottom: "15px",
                    }}
                >
                    {`Membre ${index + 1}/${totalMembers}`}
                    <button
                        onClick={(e) => onHandleRemoveMemberRow(e, index)}
                        type="button"
                        className="d-flex align-items-center justify-content-center btn__delete_row"
                        style={{
                            width: "40px",
                            height: "40px",
                            margin: "0",
                        }}
                    >
                        <span
                            style={{
                                fontWeight: "bolder",
                            }}
                            className="icon-minus"
                        ></span>
                    </button>
                    {/* {parseInt(index) >= 2 &&
                        <button
                        onClick={(e) =>
                            onHandleRemoveMemberRow(e, index)
                        }
                        type="button"
                        className="d-flex align-items-center justify-content-center btn__delete_row"
                        style={{
                            width: "40px",
                            height: "40px",
                            margin: "0",
                        }}
                    >
                        <span
                            style={{
                                fontWeight: "bolder",
                            }}
                            className="icon-minus"
                        ></span>
                    </button>} */}
                </h5>
                <div className="form-row d-flex align-items-baseline">
                    <div className="col-md-6 col-sm-6 p-0 me-10px">
                        <div className="form-group">
                            <label
                                htmlFor={`${"membres_" + index + "_fm_genre"}`}
                            >
                                Genre <span className="__ast">*</span>
                            </label>
                            <Select
                                id={`${"membres_" + index + "_fm_genre"}`}
                                name="fm_genre"
                                className="custom-select-container"
                                classNamePrefix="custom-select"
                                classNames={{
                                    control: (state) => {
                                        state.isFocused ? "is__focused" : "";
                                        errors["membres." + index + ".fm_genre"]
                                            ? "input-error"
                                            : "";
                                    },
                                }}
                                // ref={selectFournisseursInputRef}
                                options={genres}
                                defaultValue={
                                    genre === "mme"
                                        ? genres.filter((c) => c.value === "f")
                                        : genres.filter(
                                              (c) => c.value === genre
                                          )
                                }
                                isClearable
                                isSearchable
                                placeholder="--"
                                loadingMessage={() => "Recherche..."}
                                noOptionsMessage={() => (
                                    <>
                                        <span>Genre non trouvé.</span>{" "}
                                    </>
                                )}
                                onChange={(e) =>
                                    onHandleChangeMemberCivilite(e, index)
                                }
                                // isDisabled={parseInt(index) >= 2 ? false : true}
                            />
                            {errors["membres." + index + ".fm_genre"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_genre"]}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className={"col-md-6 col-sm-6 col-xs-12 p-0"}>
                        <div className="form-group">
                            <label
                                htmlFor={`${
                                    "membres_" + index + "_fm_lien_parente"
                                }`}
                            >
                                Lien de parenté <span className="__ast">*</span>
                            </label>
                            <Select
                                id={`${
                                    "membres_" + index + "_fm_lien_parente"
                                }`}
                                name="fm_lien_parente"
                                className="custom-select-container"
                                classNamePrefix="custom-select"
                                classNames={{
                                    control: (state) => {
                                        state.isFocused ? "is__focused" : "";
                                        errors[
                                            "membres." +
                                                index +
                                                ".fm_lien_parente"
                                        ]
                                            ? "input-error"
                                            : "";
                                    },
                                }}
                                // ref={selectFournisseursInputRef}
                                options={liensParente(genre)}
                                defaultValue={liensParente(genre).filter(
                                    (lp) => lp.value === lien
                                )}
                                isClearable
                                isSearchable
                                placeholder="--"
                                loadingMessage={() => "Recherche..."}
                                noOptionsMessage={() => (
                                    <>
                                        <span>Type de compte non trouvé.</span>{" "}
                                    </>
                                )}
                                onChange={(e) =>
                                    onHandleChangeParental(e, index)
                                }
                                // isDisabled={parseInt(index) >= 2 ? false : true}
                            />
                            {errors[
                                "membres." + index + ".fm_lien_parente"
                            ] && (
                                <span className="error-msg">
                                    {
                                        errors[
                                            "membres." +
                                                index +
                                                ".fm_lien_parente"
                                        ]
                                    }
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="form-row d-flex">
                    <div className={"col-md-6 col-sm-6 p-0 me-10px"}>
                        <div className="form-group">
                            <label htmlFor="plaignant_nom">
                                Nom <span className="__ast">*</span>
                            </label>
                            <input
                                className={
                                    errors["membres." + index + ".fm_nom"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder="Nom"
                                // id="contact_nom"
                                name="fm_nom"
                                value={nom}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["membres." + index + ".fm_nom"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_nom"]}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="col-md-6 col-sm-6 p-0">
                        <div className="form-group">
                            <label htmlFor="plaignant_prenom">
                                Pr&eacute;nom <span className="__ast">*</span>
                            </label>
                            <input
                                className={
                                    errors["membres." + index + ".fm_prenom"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder="Prénom"
                                // id="contact_prenom"
                                name="fm_prenom"
                                value={prenom}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["membres." + index + ".fm_prenom"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_prenom"]}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="form-row d-flex">
                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                        <div className="form-group">
                            <label htmlFor="fm_mobile">
                                Portable{" "}
                                {/* <span className="__ast">*</span> */}
                            </label>
                            <input
                                name="fm_mobile"
                                // id="compte_portable"
                                className={
                                    errors["membres." + index + ".fm_mobile"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder={"Mobile"}
                                value={mobile}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["membres." + index + ".fm_mobile"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_mobile"]}
                                </span>
                            )}
                        </div>
                    </div>
                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                        <div className="form-group">
                            <label htmlFor="fixe">Fixe</label>
                            <input
                                name="fm_fixe"
                                // id="fm_fixe"
                                className={`input-brand-sm form-control br-xs ${
                                    errors["membres." + index + ".fm_fixe"] &&
                                    "input-error"
                                }`}
                                type="text"
                                placeholder={"Fixe"}
                                value={fixe}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["membres." + index + ".fm_fixe"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_fixe"]}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="form-row d-flex">
                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                        <div className="form-group">
                            <label htmlFor="compte_portable">Email</label>
                            <input
                                className={
                                    errors["membres." + index + ".fm_mail"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder="Mail"
                                // id="contact_mobile"
                                name="fm_mail"
                                value={mail}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["membres." + index + ".fm_mail"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_mail"]}
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="col-md-6 col-sm-6 col-xs-12 p-0">
                        <div className="form-group">
                            <label htmlFor="fm_adresse">
                                Adresse <span className="__ast">*</span>
                            </label>
                            <textarea
                                className={`input-brand-sm form-control br-xs ${
                                    errors[
                                        "membres." + index + ".fm_adresse"
                                    ] && "input-error"
                                }`}
                                name="fm_adresse"
                                // id="plaignant_facturation_adresse"
                                value={adresse}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                                cols="30"
                                rows="3"
                                placeholder="Adresse"
                            ></textarea>
                            {errors["membres." + index + ".fm_adresse"] && (
                                <span className="error-msg">
                                    {errors["membres." + index + ".fm_adresse"]}
                                </span>
                            )}
                        </div>
                    </div>
                </div>

                <div className="form-group d-flex align-items-center">
                    <label className="switch">
                        <input
                            id={`resp__check__${index}`}
                            name="fm_responsable"
                            type="checkbox"
                            checked={responsable}
                            onChange={(e) => [
                                setIsResponsable(!isResponsable),
                                onHandleChangeRespStatus(e, index),
                            ]}
                        />
                        <span className="slider round icon-check3"></span>
                    </label>
                    <label
                        className="lbl-brand mb-0 ms-10px"
                        htmlFor={`resp__check__${index}`}
                    >
                        Responsable
                    </label>
                </div>

                <div className="form-group d-flex align-items-center">
                    <label className="switch">
                        <input
                            id={`death__check__${index}`}
                            name="fm_decede"
                            type="checkbox"
                            checked={decede}
                            onChange={(e) => [
                                setIsDead(!isDead),
                                onHandleChangeDeathStatus(e, index),
                            ]}
                        />
                        <span className="slider round icon-check3"></span>
                    </label>
                    <label
                        className="lbl-brand mb-0 ms-10px"
                        htmlFor={`death__check__${index}`}
                    >
                        Membre de famille décédé
                    </label>
                </div>

                {/* <button
                    onClick={(e) => onHandleRemoveMemberRow(e, index)}
                    className="btn btn-brand-xs br-brand delete__fm__btn mb-15px"
                    type="button"
                >
                    Supprimer membre de famille
                </button> */}
            </section>
        </>
    );
};

export default MembreFamilleRow;
