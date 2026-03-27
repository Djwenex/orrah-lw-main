import React, { useState } from "react";
import Select from "react-select";

const ContactRow = ({
    index = "",
    id = "",
    civilite = "",
    nom = "",
    prenom = "",
    fonction = "",
    mail = "",
    mobile = "",
    fixe = "",
    errors = [],
    onHandleChange = false,
    onHandleChangeContactCivilite = false,
    onHandleRemoveContactRow = false,
}) => {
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

    return (
        <tr key={index}>
            <td>
                <Select
                    name="contact_civilite"
                    className="custom-select-container"
                    classNamePrefix="custom-select"
                    classNames={{
                        control: (state) =>{
                            state.isFocused ? "is__focused" : "";
                            errors["contacts."+index+".contact_civilite"] ? "input-error" : ""
                        }

                    }}
                    // ref={selectFournisseursInputRef}
                    options={civilites}
                    defaultValue={
                        civilites.filter(c => c.value === civilite)
                    }
                    // isClearable
                    isSearchable
                    placeholder="Civilité"
                    loadingMessage={() => "Recherche..."}
                    noOptionsMessage={() => (
                        <>
                            <span>Type de compte non trouvé.</span>{" "}
                        </>
                    )}
                    onChange={(e) => onHandleChangeContactCivilite(e, index)}
                />
                {errors["contacts."+index+".contact_civilite"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_civilite"]
                        }
                    </span>
                )}
            </td>
            <td>
                <input
                    className={
                        errors["contacts."+index+".contact_nom"]
                            ? "input-brand-sm form-control br-xs input-error"
                            : "input-brand-sm form-control br-xs"
                    }
                    type="text"
                    placeholder="Nom"
                    // id="contact_nom"
                    name="contact_nom"
                    value={nom}
                    onChange={(e) => onHandleChange(e, index)}
                />
                {errors["contacts."+index+".contact_nom"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_nom"]
                        }
                    </span>
                )}
            </td>
            <td>
                <input
                    className={
                        errors["contacts."+index+".contact_prenom"]
                            ? "input-brand-sm form-control br-xs input-error"
                            : "input-brand-sm form-control br-xs"
                    }
                    type="text"
                    placeholder="Prénom"
                    // id="contact_prenom"
                    name="contact_prenom"
                    value={prenom}
                    onChange={(e) => onHandleChange(e, index)}
                />
                {errors["contacts."+index+".contact_prenom"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_prenom"]
                        }
                    </span>
                )}
            </td>
            <td>
                <input
                    className="input-brand-sm form-control br-xs"
                    type="text"
                    placeholder="Fonction"
                    // id="contact_fonction"
                    name="contact_fonction"
                    value={fonction}
                    onChange={(e) => onHandleChange(e, index)}
                />
            </td>
            <td>
                <input
                    className={
                        errors["contacts."+index+".contact_mail"]
                            ? "input-brand-sm form-control br-xs input-error"
                            : "input-brand-sm form-control br-xs"
                    }
                    type="email"
                    placeholder="Email"
                    // id="contact_email"
                    name="contact_mail"
                    value={mail}
                    onChange={(e) => onHandleChange(e, index)}
                />
                {errors["contacts."+index+".contact_mail"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_mail"]
                        }
                    </span>
                )}
            </td>
            <td>
                <input
                    className={
                        errors["contacts."+index+".contact_mobile"]
                            ? "input-brand-sm form-control br-xs input-error"
                            : "input-brand-sm form-control br-xs"
                    }
                    type="text"
                    placeholder="Mobile"
                    // id="contact_mobile"
                    name="contact_mobile"
                    value={mobile}
                    onChange={(e) => onHandleChange(e, index)}
                />
                {errors["contacts."+index+".contact_mobile"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_mobile"]
                        }
                    </span>
                )}
            </td>
            <td>
                <input
                    className={
                        errors["contacts."+index+".contact_fixe"]
                            ? "input-brand-sm form-control br-xs input-error"
                            : "input-brand-sm form-control br-xs"
                    }
                    type="text"
                    placeholder="Fixe"
                    id="contact_fixe"
                    name="contact_fixe"
                    value={fixe}
                    onChange={(e) => onHandleChange(e, index)}
                />
                {errors["contacts."+index+".contact_fixe"] && (
                    <span className="error-msg">
                        {
                            errors["contacts."+index+".contact_fixe"]
                        }
                    </span>
                )}
            </td>
            <td>
                <button
                    onClick={(e) => onHandleRemoveContactRow(e, index)}
                    type="button"
                    className="d-flex align-items-center justify-content-center btn__delete_row"
                    style={{
                        width: "40px",
                        height: "40px",
                        margin: "0",
                        float: "right",
                    }}
                >
                    <span
                        style={{
                            fontWeight: "bolder",
                        }}
                        className="icon-minus"
                    ></span>
                </button>
            </td>
        </tr>
    );
};

export default ContactRow;
