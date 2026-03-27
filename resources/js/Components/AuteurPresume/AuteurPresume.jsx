import React, { useEffect, useState } from "react";
import Select from "react-select";
import { liensParente } from "@/Helpers/Helpers";
import * as RadioGroup from "@radix-ui/react-radio-group";
import { useLaravelReactI18n } from "laravel-react-i18n";

const AuteurPresume = ({
    index = 0,
    id = "",
    totalAuteurs = 0,
    professions = [],
    liens = [],
    totalMembers = 0,
    civilite = "",
    sexe = "",
    age = "",
    nom = "",
    prenom = "",
    lien = "",
    lienAuteurVictime = "",
    lienInconnu,
    fonction = "",
    adresse = "",
    professionPrincipale = "",
    professionPrincipaleInconnue,
    decede,
    responsable,
    errors = [],
    onHandleChangeRespStatus = false,
    onHandleChangeLienInconnu = false,
    onHandleChangePrincipaleProfession = false,
    onHandleChangePrincipaleProfessionUnknown = false,
    onHandleChangeDeathStatus = false,
    onHandleChangeAuthorInputs = false,
    onHandleChangeAuthorAge,
    onHandleChangeAuthorSexe,
    onHandleChangeParental = false,
    onHandleChangeLiensAuteurVictime,
    onHandleChangeMemberCivilite = false,
    onHandleRemoveRow = false,
}) => {
    const { t } = useLaravelReactI18n();
    const civilites = [
        {
            id: "m",
            value: "m",
            label: "M",
        },
        {
            id: "mme",
            value: "mme",
            label: "Mme",
        },
    ];
    // let idSct;

    const [isResponsable, setIsResponsable] = useState(responsable);

    const [isLienInconnu, setIsLienInconnu] = useState(lienInconnu);
    const [isProfessionPrincipaleInconnue, setIsProfessionPrincipaleInconnue] =
        useState(professionPrincipaleInconnue);

    const [isDead, setIsDead] = useState(decede);
    const [familyType, setFamilyType] = useState("");

    // const [liens, setLiens] = useState([]);

    const [isPrincipaleProfessionUnknown, setIsPrincipaleProfessionUnknown] =
        useState(professionPrincipaleInconnue);

    useEffect(() => {
        setIsResponsable(responsable);
        setIsDead(decede);
        console.log("ProfessionsArray: ", professionPrincipale, professions);
        console.log("Liens from Auteur component: ", liens);
    }, []);

    // useEffect(() => {
    //     onHandleChangeLiensAuteurVictime(liens)
    // }, [liens]);

    // useEffect(() => {
    //     setIsDead(decede);
    // }, [isDead]);

    // useEffect(() => {
    //     setIsDead(decede);
    // }, [isDead]);

    const handleChangeFamilyType = (familyType) => {
        setFamilyType(familyType);
    };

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
                    {`Auteur présumé #${index + 1} sur ${totalAuteurs}`}

                    {index + 1 > 1 && route().current("plaintes.edit") && (
                        <button
                            onClick={(e) => onHandleRemoveRow(e, index)}
                            type="button"
                            className="d-flex align-items-center justify-content-center btn__delete_row"
                            style={{
                                width: "40px",
                                height: "40px",
                                margin: "0",
                                // float: "right",
                            }}
                        >
                            <span
                                style={{
                                    fontWeight: "bolder",
                                }}
                                className="icon-minus"
                            ></span>
                        </button>
                    )}


                    {parseInt(index) >= 4 && (
                        <button
                            onClick={(e) => onHandleRemoveRow(e, index)}
                            type="button"
                            className="d-flex align-items-center justify-content-center btn__delete_row"
                            style={{
                                width: "40px",
                                height: "40px",
                                margin: "0",
                                // float: "right",
                            }}
                        >
                            <span
                                style={{
                                    fontWeight: "bolder",
                                }}
                                className="icon-minus"
                            ></span>
                        </button>
                    )}
                </h5>
                <div className="form-row d-flex">
                    <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                        <div className="form-group">
                            <label htmlFor="">
                                {`Sexe de l'auteur présumé #${index + 1}`}
                                <span className="__ast">*</span>
                            </label>
                            <RadioGroup.Root
                                className="RadioGroupRoot"
                                defaultValue={sexe}
                                aria-label="Sexe d'auteur"
                                onValueChange={(value) =>
                                    onHandleChangeAuthorSexe(value, index)
                                }
                            >
                                <ul className="m-0 p-0 mouvement__type__ctn d-flex align-items-baseline">
                                    <li
                                        key={`aut_s_male_${index}`}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="m"
                                            id={`aut_s_male_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`aut_s_male_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Masculin")}
                                            </span>
                                        </label>
                                    </li>

                                    <li
                                        key={`aut_s_female_${index}`}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="f"
                                            id={`aut_s_female_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`aut_s_female_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Feminin")}
                                            </span>
                                        </label>
                                    </li>

                                    <li
                                        key={`aut_s_mf_${index}`}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="m-f"
                                            id={`aut_s_mf_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`aut_s_mf_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Masculin et feminin")}
                                            </span>
                                        </label>
                                    </li>
                                </ul>
                            </RadioGroup.Root>
                            {sexe === "" &&
                                errors["auteurs." + index + ".au_sexe"] && (
                                    <span className="error-msg">
                                        {
                                            errors[
                                                "auteurs." + index + ".au_sexe"
                                            ]
                                        }
                                    </span>
                                )}
                        </div>
                    </div>
                </div>
                {/* <hr /> */}
                <div className="form-row d-flex">
                    <div className="col-md-12 col-sm-12 col-xs-12 p-0 me-10px">
                        <div className="form-group">
                            <label htmlFor="">
                                {`Age de l'auteur présumé #${index + 1}`}{" "}
                                <span className="__ast">*</span>
                            </label>
                            <RadioGroup.Root
                                className="RadioGroupRoot"
                                defaultValue={age}
                                aria-label="Age"
                                onValueChange={(value) =>
                                    onHandleChangeAuthorAge(value, index)
                                }
                            >
                                <ul className="m-0 p-0 mouvement__type__ctn d-flex flex-wrap align-items-baseline">
                                    <li
                                        key={`age_aut_mineur_${index}`}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="mineur"
                                            id={`age_aut_mineur_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`age_aut_mineur_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Mineur")}
                                            </span>
                                        </label>
                                    </li>

                                    <li
                                        key={"age_aut_adulte"}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="adulte"
                                            id={`age_aut_adulte_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`age_aut_adulte_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Adulte")}
                                            </span>
                                        </label>
                                    </li>
                                    <li
                                        key={`age_aut_min_adu_${index}`}
                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                    >
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value="mineur-adulte"
                                            id={`age_aut_min_adu_${index}`}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                        <label
                                            className="Label d-flex align-items-center ms-10px"
                                            htmlFor={`age_aut_min_adu_${index}`}
                                        >
                                            <span className="label__txt">
                                                {t("Mineur et adulte")}
                                            </span>
                                        </label>
                                    </li>
                                </ul>
                            </RadioGroup.Root>
                            {age === "" &&
                                errors["auteurs." + index + ".au_age"] && (
                                    <span className="error-msg">
                                        {errors["auteurs." + index + ".au_age"]}
                                    </span>
                                )}
                        </div>
                    </div>
                </div>
                {/* <hr /> */}

                <div className="form-row d-flex">
                    <div className={"col-md-6 col-sm-6 p-0 pe-5px-forced"}>
                        <div className="form-group">
                            <label htmlFor="plaignant_nom">
                                Nom de l'auteur présumé
                            </label>
                            <input
                                className={
                                    errors["auteurs." + index + ".au_nom"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder="Nom"
                                // id="contact_nom"
                                name="au_nom"
                                value={nom}
                                onChange={(e) =>
                                    onHandleChangeAuthorInputs(e, index)
                                }
                            />
                            {errors["auteurs." + index + ".au_nom"] && (
                                <span className="error-msg">
                                    {errors["auteurs." + index + ".au_nom"]}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* <div className="col-md-6 col-sm-6 p-0">
                        <div className="form-group">
                            <label htmlFor="plaignant_prenom">
                                Pr&eacute;nom <span className="__ast">*</span>
                            </label>
                            <input
                                className={
                                    errors["auteurs." + index + ".au_prenom"]
                                        ? "input-brand-sm form-control br-xs input-error"
                                        : "input-brand-sm form-control br-xs"
                                }
                                type="text"
                                placeholder="Prénom"
                                name="au_prenom"
                                value={prenom}
                                onChange={(e) =>
                                    onHandleChangeMemberInputs(e, index)
                                }
                            />
                            {errors["auteurs." + index + ".au_prenom"] && (
                                <span className="error-msg">
                                    {errors["auteurs." + index + ".au_prenom"]}
                                </span>
                            )}
                        </div>
                    </div> */}
                </div>
                <hr />

                <div className="form-row d-flex align-items-baseline">
                    <div
                        className={
                            "col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced"
                        }
                    >
                        <div className="form-group">
                            <label
                                htmlFor={`${
                                    "auteurs_" +
                                    index +
                                    "_au_profession_principale"
                                }`}
                            >
                                Profession principale de l'auteur{" "}
                                <span className="__ast">*</span>
                            </label>
                            <Select
                                id={`${
                                    "auteurs_" +
                                    index +
                                    "_au_profession_principale"
                                }`}
                                name="au_profession_principale"
                                className="custom-select-container"
                                classNamePrefix="custom-select"
                                classNames={{
                                    control: (state) => {
                                        state.isFocused ? "is__focused" : "";
                                        errors[
                                            "auteurs." +
                                                index +
                                                ".au_profession_principale"
                                        ]
                                            ? "input-error"
                                            : "";
                                    },
                                }}
                                // ref={selectFournisseursInputRef}
                                options={professions}
                                // options={liensParente(civilite)}
                                defaultValue={professions.filter(
                                    (p) => p.value === professionPrincipale
                                )}
                                // isMulti
                                isClearable
                                isSearchable
                                placeholder="--"
                                loadingMessage={() => "Recherche..."}
                                noOptionsMessage={() => (
                                    <>
                                        <span>Profession non trouvée.</span>{" "}
                                    </>
                                )}
                                onChange={(e) =>
                                    onHandleChangePrincipaleProfession(e, index)
                                }
                                isDisabled={isProfessionPrincipaleInconnue}
                            />
                            {errors[
                                "auteurs." + index + ".au_profession_principale"
                            ] && (
                                <span className="error-msg">
                                    {
                                        errors[
                                            "auteurs." +
                                                index +
                                                ".au_profession_principale"
                                        ]
                                    }
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="form-group d-flex align-items-center">
                    <label className="switch">
                        <input
                            id={`resp__check__${index}`}
                            name="au_responsable"
                            type="checkbox"
                            checked={professionPrincipaleInconnue}
                            onChange={(e) => [
                                setIsProfessionPrincipaleInconnue(
                                    !isProfessionPrincipaleInconnue
                                ),
                                onHandleChangePrincipaleProfessionUnknown(
                                    e,
                                    index
                                ),
                            ]}
                        />
                        <span className="slider round icon-check3"></span>
                    </label>
                    <label
                        className="lbl-brand mb-0 ms-10px"
                        htmlFor={`resp__check__${index}`}
                    >
                        Profession inconnue
                    </label>
                </div>

                <hr />
                <div className="form-row d-flex align-items-baseline">
                    <div
                        className={
                            "col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced"
                        }
                    >
                        <div className="form-group">
                            <label
                                htmlFor={`${
                                    "auteurs_" +
                                    index +
                                    "au_lien_auteur_victime"
                                }`}
                            >
                                Lien entre l'auteur et la victime{" "}
                                {/* <span className="__ast">*</span> */}
                            </label>
                            <Select
                                id={`${
                                    "auteurs_" +
                                    index +
                                    "au_lien_auteur_victime"
                                }`}
                                name="au_lien_auteur_victime"
                                className={`custom-select-container ${
                                    errors[
                                        "auteurs." +
                                            index +
                                            ".au_lien_auteur_victime"
                                    ] && "input-error"
                                }`}
                                classNamePrefix="custom-select"
                                classNames={{
                                    control: (state) => {
                                        state.isFocused ? "is__focused" : "";
                                    },
                                }}
                                // ref={selectFournisseursInputRef}
                                options={liens}
                                defaultValue={liens.filter((li) =>
                                    lienAuteurVictime.includes(li.value)
                                )}
                                isMulti
                                isClearable
                                isSearchable
                                placeholder="--"
                                loadingMessage={() => "Recherche..."}
                                noOptionsMessage={() => (
                                    <>
                                        <span>Lien non trouvé.</span>{" "}
                                    </>
                                )}
                                onChange={(e) =>
                                    onHandleChangeLiensAuteurVictime(e, index)
                                }
                                isDisabled={isLienInconnu}
                            />
                            {errors[
                                "auteurs." + index + ".au_lien_auteur_victime"
                            ] && (
                                <span className="error-msg">
                                    {
                                        errors[
                                            "auteurs." +
                                                index +
                                                ".au_lien_auteur_victime"
                                        ]
                                    }
                                </span>
                            )}
                        </div>
                    </div>
                </div>
                <div className="form-group d-flex align-items-center">
                    <label className="switch">
                        <input
                            id={`lien__inconnu__check__${index}`}
                            name="au_lien_inconnu"
                            type="checkbox"
                            checked={lienInconnu}
                            onChange={(e) => [
                                setIsLienInconnu(!lienInconnu),
                                onHandleChangeLienInconnu(e, index),
                            ]}
                        />
                        <span className="slider round icon-check3"></span>
                    </label>
                    <label
                        className="lbl-brand mb-0 ms-10px"
                        htmlFor={`lien__inconnu__check__${index}`}
                    >
                        Lien inconnu
                    </label>
                </div>

                <hr />

                <div className="form-row d-flex">
                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 pe-5px-forced">
                        <div className="form-group">
                            <label htmlFor="au_adresse">Adresse</label>
                            <textarea
                                className={`input-brand-sm form-control br-xs ${
                                    errors[
                                        "auteurs." + index + ".au_adresse"
                                    ] && "input-error"
                                }`}
                                name="au_adresse"
                                // id="plaignant_facturation_adresse"
                                value={adresse}
                                onChange={(e) =>
                                    onHandleChangeAuthorInputs(e, index)
                                }
                                cols="30"
                                rows="2"
                                placeholder="Adresse"
                            ></textarea>
                            {errors["auteurs." + index + ".au_adresse"] && (
                                <span className="error-msg">
                                    {errors["auteurs." + index + ".au_adresse"]}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

export default AuteurPresume;
