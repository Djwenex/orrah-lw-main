import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";
import { Link, router, useForm } from "@inertiajs/react";
import Select from "react-select";
import {
    capitalize,
    formatsDate,
    longueursCompteur,
    ordres,
    separateurs,
    showReference,
} from "@/Helpers/Helpers";
import { useState } from "react";

const NumerotationDialog = ({
    isOpen,
    onSetIsOpen,
    entityId,
    entityName,
    racine,
    formatDate,
    separator,
    compteurValeur,
    compteurLength,
    ordre,
    onCloseModal,
    onHandleConfirmDelete = null,
}) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    let [fDate] = useState(
        formatDate &&
            formatsDate.filter((fD) => fD.value === formatDate)[0].value
    );
    let [sep] = useState(
        separator && separateurs.filter((s) => s.value === separator)[0].value
    );
    let [ordr] = useState(
        ordres.filter((ord) => ord.value === ordre.toString())[0].value
    );
    let [cLength] = useState(
        longueursCompteur.filter((cL) => cL.value === compteurLength)[0].value
    );

    const [fmtsDate, setFmtsDate] = useState(
        formatsDate.map((fD, index) => ({
            id: fD.id,
            value: fD.value,
            label: t(fD.label),
        }))
    );

    const [cLongueurs, setCLongueurs] = useState(
        longueursCompteur.map((cL, index) => ({
            id: cL.id,
            value: cL.value,
            label: t(cL.label),
        }))
    );

    const [seps, setSeps] = useState(
        separateurs.map((s, index) => ({
            id: s.id,
            value: s.value,
            label: t(s.label),
        }))
    );

    const [ordrs, setOrdr] = useState(
        ordres.map((or, index) => ({
            id: or.id,
            value: or.value,
            label: t(or.label),
        }))
    );

    const initial = {
        id: entityId,
        n_entite: entityName,
        racine: racine,
        format_date: fDate,
        separateur: sep,
        compteur_longueur: cLength,
        compteur_valeur: compteurValeur,
        ordre: ordr,
    };

    const {
        data,
        setData,
        put,
        processing,
        hasErrors,
        errors,
        isDirty,
        progress,
    } = useForm(initial);

    const handleUpdateNumerotation = (e) => {
        e.preventDefault();
        // console.log(data);
        put(route("parametres.numerotation.update"), {
            preserveScroll: true,
            onSuccess: () => onCloseModal(e),
        });
    };

    return (
        <Dialog.Root open={isOpen} onOpenChange={onSetIsOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay pt-20px pb-20px">
                    <Dialog.Content
                        className="DialogContent __form __form__numerotation"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                        // onInteractOutside={onCloseModal}
                        onInteractOutside={(e) => e.preventDefault()}
                    >
                        <form onSubmit={handleUpdateNumerotation}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div
                                        style={{
                                            top: "0",
                                            // fontWeight: "450",
                                        }}
                                        className="cust-card-header p-sticky for-p-sticky-head d-flex flex-column"
                                    >
                                        <span className="rounded__design__left_head"></span>
                                        <span className="rounded__design__right_head"></span>
                                        <h5
                                            style={{
                                                margin: "0",
                                                // fontWeight: "450",
                                                color: "var(--color-txt)",
                                            }}
                                        >
                                            {`Numérotation de ${t(
                                                entityName
                                            )}: ${showReference(
                                                data.racine.toUpperCase(),
                                                data.separateur,
                                                data.format_date,
                                                data.compteur_longueur,
                                                data.compteur_valeur,
                                                data.ordre
                                            )}`}
                                        </h5>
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
                                    <div className="cust-card-body">
                                        <div className="col-md-12 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="racine">
                                                            Racine{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="racine"
                                                            name="racine"
                                                            className={
                                                                errors.racine
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            // min=
                                                            placeholder="Prefixe de numerotation"
                                                            value={
                                                                data.racine.toUpperCase() ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "racine",
                                                                    e.target
                                                                        .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.racine && (
                                                            <span className="error-msg">
                                                                {errors.racine}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="format_date">
                                                            Format de la date{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="format_date"
                                                            name="format_date"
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
                                                            options={fmtsDate}
                                                            defaultValue={fmtsDate.filter(
                                                                (fD) =>
                                                                    fD.value ===
                                                                    formatDate
                                                            )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataDevises.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataDevises.map(d => d.id))
                                                            // }
                                                            // isDisabled
                                                            escapeClearsValue={
                                                                true
                                                            }
                                                            backspaceRemovesValue
                                                            isSearchable
                                                            // placeholder="Ajouter nouvelle unité monétaire"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Format
                                                                        de date
                                                                        non
                                                                        trouvé
                                                                    </span>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "format_date",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.format_date && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.format_date
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="compteur_valeur">
                                                            Valeur du compteur{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            id="compteur_valeur"
                                                            name="compteur_valeur"
                                                            className={
                                                                errors.compteur_valeur
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="number"
                                                            // min=
                                                            placeholder="Valeur du compteur"
                                                            // value={
                                                            //     data.compteur_valeur ||
                                                            //     ""
                                                            // }
                                                            value={Number(
                                                                data.compteur_valeur <=
                                                                    0
                                                                    ? 1
                                                                    : data.compteur_valeur
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "compteur_valeur",
                                                                    e.target
                                                                        .value <=
                                                                        0
                                                                        ? 1
                                                                        : e
                                                                              .target
                                                                              .value
                                                                )
                                                            }
                                                            // onChange={handleChange}
                                                        />
                                                        {errors.compteur_valeur && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.compteur_valeur
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="compteur_longueur">
                                                            Longueur du compteur{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="compteur_longueur"
                                                            name="compteur_longueur"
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
                                                            options={cLongueurs}
                                                            defaultValue={cLongueurs.filter(
                                                                (fD) =>
                                                                    fD.value ===
                                                                    compteurLength
                                                            )}
                                                            // isOptionDisabled
                                                            // isOptionDisabled={(option) => dataDevises.map(d => d.id !== option. value) }
                                                            // isOptionDisabled={(
                                                            //     option
                                                            // ) =>
                                                            //     option.includes(dataDevises.map(d => d.id))
                                                            // }
                                                            // isDisabled
                                                            escapeClearsValue={
                                                                true
                                                            }
                                                            backspaceRemovesValue
                                                            isSearchable
                                                            // placeholder="Ajouter nouvelle unité monétaire"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Longueur
                                                                        de
                                                                        compteur
                                                                        non
                                                                        trouvée
                                                                    </span>
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "compteur_longueur",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.compteur_longueur && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.compteur_longueur
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="separateur">
                                                            Séparateur{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="separateur"
                                                            name="separateur"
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
                                                            menuPlacement={
                                                                "top"
                                                            }
                                                            // ref={selectFournisseursInputRef}
                                                            options={seps}
                                                            defaultValue={seps.filter(
                                                                (s) =>
                                                                    s.value ===
                                                                    separator
                                                            )}
                                                            isClearable
                                                            placeholder="Position"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            // noOptionsMessage={() => (
                                                            //     <>
                                                            //         <span>
                                                            //             Unité monétaire
                                                            //             non
                                                            //             trouvé
                                                            //         </span>{" "}
                                                            //     </>
                                                            // )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "separateur",
                                                                    e.value
                                                                )
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex">
                                                <div className="col-md-12 col-sm-12 p-0">
                                                    <div className="form-group">
                                                        <label htmlFor="ordre">
                                                            Ordre{" "}
                                                            {/* <span className="__ast">
                                                                *
                                                            </span> */}
                                                        </label>
                                                        <Select
                                                            id="ordre"
                                                            name="ordre"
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
                                                            options={ordrs}
                                                            defaultValue={ordrs.filter(
                                                                (o) =>
                                                                    o.value ===
                                                                    ordre.toString()
                                                            )}
                                                            isClearable
                                                            // isSearchable={false}
                                                            placeholder="Position"
                                                            loadingMessage={() =>
                                                                "Recherche..."
                                                            }
                                                            noOptionsMessage={() => (
                                                                <>
                                                                    <span>
                                                                        Ordre
                                                                        non
                                                                        trouvée
                                                                    </span>{" "}
                                                                </>
                                                            )}
                                                            onChange={(e) =>
                                                                setData(
                                                                    "ordre",
                                                                    e.value
                                                                )
                                                            }
                                                            menuPlacement={
                                                                "top"
                                                            }
                                                            // isMulti={allowedMultiCategorie}
                                                            // onSelectResetsInput={
                                                            //     true
                                                            // }
                                                        />
                                                        {errors.ordre && (
                                                            <span className="error-msg">
                                                                {errors.ordre}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    {/* <div className="cust-card-footer"> */}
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
                                                <span className={"icon-save"}></span>{" "}
                                                {processing
                                                    ? "Enregistrement..."
                                                    : "Enregistrer"}
                                            </button>
                                            <Link
                                                onClick={(e) => onCloseModal(e)}
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel-bordered ms-7px"
                                                as="button"
                                            >
                                                {/* <span className={"icon-x"}></span>{" "} */}
                                                Annuler
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default NumerotationDialog;
