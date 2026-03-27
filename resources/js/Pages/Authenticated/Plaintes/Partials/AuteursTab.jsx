import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import { SubMenuContext } from "@/Components/Main/Main";
import CustPagination from "@/Components/Pagination/CustPagination";
import { capitalize, showAuthorAge, showSexe } from "@/Helpers/Helpers";

const AuteursTab = () => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const openSubMenu = useContext(SubMenuContext);

    const initialData = {
        pourcentage: "",
        statut: true,
        // groupe_description: "",
    };

    // const auteurs = auteursPresumes.data;
    // const links = auteursPresumes.links;
    const auteurs = usePage().props.auteursPresumes.data;
    const links = usePage().props.auteursPresumes.links;

    // const { data, setData, post, processing, hasErrors, errors, isDirty } = useForm(initialData);

    return (
        <>
            {/* <form onSubmit={(e) => console.log("Submitted: ", e)}> */}
            <div className="cust-card shadow-none">
                <div className="cust-card-header flex-column bg-white">
                    <h5
                        style={{
                            margin: "0",
                            // fontWeight: "450",
                            color: "var(--color-txt)",
                        }}
                    >
                        Auteurs présumés
                    </h5>

                    {/* <hr /> */}
                </div>
                {auteurs.length > 0 && (
                    <>
                        <div className="cust-card-body cust-shadow">
                            <div className="col-lg-12 p-0-forced">
                                <table className="table table-responsive">
                                    <thead>
                                        <tr>
                                            <th>Nom</th>
                                            <th>Sexe</th>
                                            <th>Age</th>
                                            <th>Adresse</th>
                                            <th>Profession</th>
                                            <th>Liens avec la victime</th>
                                            {/* <th>Date ajout</th> */}
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {auteurs.map((auteur, index) => (
                                            <tr key={`${auteur.id}_${index}`}>
                                                <td>
                                                    <h5>{auteur.au_nom === "" || auteur.au_nom === null ? <span className="cust-badge n-a">
                                                        Inconnu
                                                    </span> : auteur.au_nom}</h5>
                                                </td>
                                                <td>
                                                    <span className="cust-badge">
                                                        {showSexe(
                                                            auteur.au_sexe
                                                        )}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className="cust-badge">
                                                        {showAuthorAge(
                                                            auteur.au_age
                                                        )}
                                                    </span>
                                                </td>
                                                <td>{auteur.au_adresse}</td>
                                                <td>{`${
                                                    !auteur.au_profession_principale_inconnue
                                                        ? auteur
                                                              .get_profession_principale_relation
                                                              .profession
                                                        : t("Inconnue")
                                                }`}</td>

                                                <td>
                                                    {!auteur.au_lien_inconnu
                                                        ? auteur.get_liens_relation_count >
                                                          0
                                                            ? auteur.get_liens_relation?.map(
                                                                  (l, index) =>
                                                                      `${
                                                                          index ===
                                                                          0
                                                                              ? capitalize(
                                                                                    l.lien
                                                                                )
                                                                              : l.lien
                                                                      }${
                                                                          auteur.get_liens_relation_count -
                                                                              1 !==
                                                                          index
                                                                              ? ","
                                                                              : ""
                                                                      } `
                                                              )
                                                            : "Aucun"
                                                        : "Inconnu"}
                                                </td>

                                                <td
                                                    style={{ display: "none" }}
                                                    className=""
                                                >
                                                    <DropdownMenu.Root
                                                        modal={false}
                                                    >
                                                        <DropdownMenu.Trigger
                                                            asChild
                                                        >
                                                            <button
                                                                className="IconButton"
                                                                aria-label="Customise options"
                                                            >
                                                                <span style={{ fontWeight: "bold" }} className="icon-more-horizontal1"></span>
                                                            </button>
                                                        </DropdownMenu.Trigger>

                                                        <DropdownMenu.Content
                                                            className="DropdownMenuContent"
                                                            sideOffset={5}
                                                            align={"end"}
                                                            aria-modal={false}
                                                        >
                                                            {/* <DropdownMenu.Item
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={() =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "plaignants.show",
                                                                                            id
                                                                                        ),
                                                                                        {
                                                                                            preserveScroll: true,
                                                                                        }
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Consulter
                                                                            </DropdownMenu.Item> */}
                                                            {/* <DropdownMenu.Item
                                                                    className={`DropdownMenuItem`}
                                                                    onClick={(
                                                                        e
                                                                    ) =>
                                                                        role_editable ===
                                                                        0
                                                                            ? [
                                                                                  e.preventDefault(),
                                                                                  alert(
                                                                                      "Impossible de modifier le role, opération non autorisée."
                                                                                  ),
                                                                              ]
                                                                            : router.visit(
                                                                                  route(
                                                                                      "collaborateurs.auteurs.edit",
                                                                                      id
                                                                                  ),
                                                                                  {
                                                                                      preserveScroll: true,
                                                                                  }
                                                                              )
                                                                    }
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    Modifier
                                                                </DropdownMenu.Item> */}
                                                            {/* <DropdownMenu.Item
                                                                    className="DropdownMenuItem"
                                                                    onClick={(
                                                                        e
                                                                    ) =>
                                                                        collaboCount >
                                                                            0 ||
                                                                        role_deletable ===
                                                                            0
                                                                            ? [
                                                                                  e.preventDefault(),
                                                                                  alert(
                                                                                      "Impossible de supprimer le role car ce dernier a été attribué à au moins un officier."
                                                                                  ),
                                                                              ]
                                                                            : handleShowDeleteItemModal(
                                                                                  e,
                                                                                  id,
                                                                                  `${role_designation}`
                                                                              )
                                                                    }
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    Supprimer
                                                                </DropdownMenu.Item> */}
                                                        </DropdownMenu.Content>
                                                    </DropdownMenu.Root>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {links.length > 3 && (
                            <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                    <CustPagination links={links} />
                                </div>
                            </div>
                        )}
                    </>
                )}

                {auteurs.length === 0 && (
                    <div className="cust-card-body cust-m-h-200">
                        <div className="col-lg-12 p-0-forced">
                            <h5>
                                Pas d'auteurs présumés liés à cette plainte.
                            </h5>
                        </div>
                    </div>
                )}
                {/* <div className="cust-card-footer inner">
                        <span className="rounded__design__left"></span>
                        <span className="rounded__design__right"></span>
                        <div className="col-lg-12 p-0-forced">
                            <button
                                className="btn btn-brand-xs btn-br-xs"
                                type="submit"
                            >
                                {"Enregistrer"}
                            </button>
                        </div>
                    </div> */}
            </div>
            {/* </form> */}
        </>
    );
};

export default AuteursTab;
