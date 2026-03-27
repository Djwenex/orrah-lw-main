import React, { useState } from "react";
import { Link, router, usePage } from "@inertiajs/react";
import { useLaravelReactI18n } from "laravel-react-i18n";

import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import {
    capitalize,
    lowercasing,
    renderAccountType,
    renderArticleType,
} from "@/Helpers/Helpers";
import SubHeaderDropdown from "./Partials/SubHeaderDropdown";

// import CategoryDeleteConfirmModal from "@/Pages/Authenticated/Parametres/Comptes/Groupes/Partials/CategorieDeleteConfirmModal";
import GroupeDeleteConfirmModal from "@/Pages/Authenticated/Parametres/Comptes/Groupes/Partials/GroupeDeleteConfirmModal";
import CompteDeleteConfirmModal from "@/Pages/Authenticated/Comptes/Partials/CompteDeleteConfirmModal";
import DeleteConfirmDialog from "../Dialogs/DeleteConfirmDialog";

const BreadCrumb = ({ title, subTitle = "", breadcrumbLinks = [] }) => {
    const { t } = useLaravelReactI18n();

    const typeCompte = usePage().props.typeCompte;
    const typeArticle = usePage().props.typeArticle;

    // console.log(typeCompte);

    const [isBreadCrumbActive, setisBreadCrumbActive] = useState(true);
    const compte = usePage().props.compte;
    const proces = usePage().props.proces;
    const plainte = usePage().props.plainte;
    const victime = usePage().props.victime;
    const groupe = usePage().props.groupe;
    const categorie = usePage().props.categorie;
    const rapport = usePage().props.rapport;

    const [isOpen, setIsOpen] = useState(false);
    let [modalType, setModalType] = useState("");

    // For account deleting
    let [compteIdToDelete, setCompteIdToDelete] = useState("");
    let [compteNameToDelete, setCompteNameToDelete] = useState("");

    // For article deleting
    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");
    let [itemTypeToDelete, setItemTypeToDelete] = useState("");

    // For group account deleting
    let [groupeIdToDelete, setGroupeIdToDelete] = useState("");
    let [groupeNameToDelete, setGroupeNameToDelete] = useState("");

    // For category deleting
    let [categoryIdToDelete, setCategoryIdToDelete] = useState("");
    let [categoryNameToDelete, setCategoryNameToDelete] = useState("");

    const closeModal = () => {
        setIsOpen(false);
        setModalType("");
        // setCategoryIdToDelete("");
        // setCategoryNameToDelete("");
    };

    const handleShowDeleteCategorieModal = (e, categoryName, categorieId) => {
        e.preventDefault();
        setCategoryIdToDelete(categorieId);
        setCategoryNameToDelete(categoryName);
        setIsOpen(true);
    };

    // begin:: Victimes delete event
    // const [isOpen, setIsOpen] = useState(false);
    // let [itemIdToDelete, setItemIdToDelete] = useState("");
    // let [itemNameToDelete, setItemNameToDelete] = useState("");

    // const closeModal = () => {
    //     setIsOpen(false);
    // };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteVictime = (e, itemId) => {
        e.preventDefault();
        router.delete(route("dossiers.victimes.destroy", itemId));

        // setModalType("victime");
        setIsOpen(false);
    };

    const handleConfirmDeletePlainte = (e, itemId) => {
        e.preventDefault();
        router.delete(route("plaintes.destroy", itemId));

        // setModalType("victime");
        setIsOpen(false);
    };

    const handleConfirmDeleteRapport = (e, itemId) => {
        e.preventDefault();
        router.delete(route("rapports.destroy", itemId));

        // setModalType("victime");
        setIsOpen(false);
    };
    // end:: Victimes delete event

    // begin:: Account delete event
    const handleShowDeleteAccountModal = (e, compteName, compteId) => {
        e.preventDefault();
        setCompteIdToDelete(compteId);
        setCompteNameToDelete(compteName);
        setModalType("compte");
        setIsOpen(true);
    };

    const handleConfirmDeleteCompte = (e, compteId) => {
        e.preventDefault();
        router.delete(route("grc.comptes.destroy", compteId), {
            preserveScroll: true,
        });
        setIsOpen(false);
    };

    // end:: Account delete event

    // begin:: Group account delete event
    const handleShowDeleteGroupeModal = (e, groupeName, groupeId) => {
        e.preventDefault();
        setGroupeIdToDelete(groupeId);
        setGroupeNameToDelete(groupeName);
        setModalType("compte-groupe");
        setIsOpen(true);
    };

    const handleConfirmDeleteGroupe = (e, groupeId) => {
        e.preventDefault();
        router.delete(route("parametres.comptes.groupes.destroy", groupeId), {
            preserveScroll: true,
        });
        setIsOpen(false);
    };
    // end:: Group account delete event

    return (
        <>
            {isOpen && modalType === "compte" && (
                <CompteDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    compteNameToDelete={compteNameToDelete}
                    compteIdToDelete={compteIdToDelete}
                    onHandleConfirmDeleteCompte={handleConfirmDeleteCompte}
                    onCloseModal={closeModal}
                />
            )}

            {isOpen && modalType === "compte-groupe" && (
                <GroupeDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    groupeNameToDelete={groupeNameToDelete}
                    groupeIdToDelete={groupeIdToDelete}
                    onHandleConfirmDeleteGroupe={handleConfirmDeleteGroupe}
                    onCloseModal={closeModal}
                />
            )}

            {isOpen && modalType === "victime" && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the victime :victimeName ?",
                        {
                            victimeName: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete victime")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteVictime}
                    onCloseModal={closeModal}
                />
            )}

            {isOpen && modalType === "plainte" && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the case :plaintRef ?",
                        {
                            plaintRef: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete case")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeletePlainte}
                    onCloseModal={closeModal}
                />
            )}

            {isOpen && modalType === "rapport" && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":reportTitle" report ?',
                        {
                            reportTitle: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete report")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteRapport}
                    onCloseModal={closeModal}
                />
            )}

            <div className="header__comp title__ctn d-flex align-items-center justify-content-between c-w-100">
                <div className="left__section d-flex- flex-column me-auto">
                    <h1>
                        {title}
                        {typeCompte && (
                            <span
                                className={
                                    "cust-badge " +
                                    renderAccountType(typeCompte)
                                }
                            >
                                {typeCompte.toUpperCase()}
                            </span>
                        )}

                        {typeArticle && (
                            <span
                                className={
                                    "cust-badge ms-3px" +
                                    renderArticleType(typeArticle)
                                }
                            >
                                {typeArticle.toUpperCase()}
                            </span>
                        )}
                    </h1>
                    {subTitle !== "" && <h2>{subTitle}</h2>}

                    {isBreadCrumbActive && breadcrumbLinks.length > 0 && (
                        <ul className="breadcumb__ul d-flex">
                            <li key={`dashboard_link`}>
                                <Link
                                    preserveScroll
                                    href={route("admin.home")}
                                >
                                    <span className="icon-home c-fw-bolder-forced"></span>
                                </Link>
                            </li>
                            {subTitle === "" &&
                                breadcrumbLinks.map(({ text, link }, index) => {
                                    return route().current(
                                        "*.proces-verbaux.dresser"
                                    ) |
                                        route().current(
                                            "*.proces-verbaux.show"
                                        ) ? (
                                        <>
                                            {index === 1 &&
                                            route().current(
                                                "*.proces-verbaux.dresser"
                                            ) ? (
                                                <li
                                                    key={`proces_first_${index}`}
                                                >
                                                    <Link
                                                        preserveScroll
                                                        href={route(
                                                            "plaintes.show",
                                                            plainte.id
                                                        )}
                                                    >
                                                        {plainte.plt_reference}
                                                    </Link>
                                                </li>
                                            ) : (
                                                <li key={`proces_top_${index}`}>
                                                    {link ? (
                                                        <Link
                                                            preserveScroll
                                                            href={route(link)}
                                                        >
                                                            {t(text)}
                                                        </Link>
                                                    ) : (
                                                        <span className="__disabled_link">
                                                            {t(text)}
                                                        </span>
                                                    )}
                                                </li>
                                            )}

                                            {(index === 0) &
                                            route().current(
                                                "*.proces-verbaux.show"
                                            ) ? (
                                                <li key={`proces_${index}`}>
                                                    <Link
                                                        preserveScroll
                                                        href={route(
                                                            "plaintes.show",
                                                            proces
                                                                .get_dossier_relation
                                                                .id
                                                        )}
                                                    >
                                                        {
                                                            proces
                                                                .get_dossier_relation
                                                                .plt_reference
                                                        }
                                                    </Link>
                                                </li>
                                            ) : (
                                                ""
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <li key={`dresser_show_${index}`}>
                                                {link ? (
                                                    <Link
                                                        preserveScroll
                                                        href={route(link)}
                                                    >
                                                        {t(text)}
                                                    </Link>
                                                ) : (
                                                    <span className="__disabled_link">
                                                        {t(text)}
                                                    </span>
                                                )}
                                            </li>
                                        </>
                                    );
                                })}

                            <li key={`title__path`}>
                                <span>{t(title)}</span>
                            </li>

                            {route().current("*.edit") && (
                                <li key={`edit__path`}>
                                    <span className="__disabled_link">
                                        {t("Edit")}
                                    </span>
                                </li>
                            )}
                            {/* {route().current("*.proces-verbaux.dresser") && (
                                <>
                                    <li key={4}>
                                        <span className="__disabled_link">
                                            {t("Proces verbal")}
                                        </span>
                                    </li>
                                    <li key={5}>
                                        <span className="__disabled_link">
                                            {t("Dresser")}
                                        </span>
                                    </li>
                                </>
                            )} */}
                        </ul>
                    )}

                    {isBreadCrumbActive &&
                        breadcrumbLinks.length === 0 &&
                        !route().current("admin.home") && (
                            <ul className="breadcumb__ul d-flex">
                                <li key={`dashboard_empty`}>
                                    <Link
                                        preserveScroll
                                        href={route("admin.home")}
                                    >
                                        <span className="icon-home c-fw-bolder-forced"></span>
                                    </Link>
                                </li>
                                <li key={`breadcrumb__page`}>
                                    <span>{t(title)}</span>
                                </li>
                            </ul>
                        )}
                </div>

                <div className="right__section d-flex">
                    <button
                        // onClick={(e) => [router.back()]}
                        onClick={(e) => [window.history.back()]}
                        className="back__btn"
                    >
                        <span
                            style={{ fontWeight: "bold" }}
                            className="icon-arrow-left"
                        ></span>
                    </button>
                    <button
                        onClick={(e) => [router.reload([]), console.log(e)]}
                        className="refresh__btn"
                    >
                        <span
                            style={{ fontWeight: "bold" }}
                            className="icon-rotate-cw"
                        ></span>
                    </button>

                    {route().current("rapports.show") && (
                        <>
                            <div className="__separator">&bull;</div>
                            <a
                                // style={{display: "inline-block"}}
                                className=""
                                target="_blank"
                                href={route("rapports.generate", [
                                    rapport.id,
                                    "print",
                                ])}
                            >
                                <span className="icon-printer"></span>
                                {/* {t("Print")} */}
                            </a>
                            <a
                                className=""
                                // preserveScroll
                                // target="_blank"
                                href={route("rapports.generate", [
                                    rapport.id,
                                    "download",
                                ])}
                            >
                                <span
                                    style={{ fontWeight: "bold" }}
                                    className="icon-download1"
                                ></span>
                                {/* {t("Download")} */}
                            </a>

                            <div className="__separator">&bull;</div>

                            <Link
                                // as="button"
                                // className={`DropdownMenuItem`}
                                preserveScroll
                                href={route("rapports.edit", rapport.id)}
                            >
                                <span className="icon-edit-3"></span>
                                {/* {t("Edit")} */}
                            </Link>

                            <Link
                                as="button"
                                onClick={(e) => [
                                    setModalType("rapport"),
                                    handleShowDeleteItemModal(
                                        e,
                                        rapport.id,
                                        `${rapport.rpt_titre}`
                                    ),
                                ]}
                                className=""
                            >
                                <span className="icon-trash-2"></span>
                                {/* Supprimer */}
                            </Link>
                        </>
                    )}

                    {route().current("rapports.edit") && <>
                        <div className="__separator">&bull;</div>
                        <Link
                                // as="button"
                                // className={`DropdownMenuItem`}
                                preserveScroll
                                href={route("rapports.show", rapport.id)}
                            >
                                <span className="icon-eye"></span>
                                {/* {t("Edit")} */}
                            </Link>
                        <Link
                            as="button"
                            onClick={(e) => [
                                setModalType("rapport"),
                                handleShowDeleteItemModal(
                                    e,
                                    rapport.id,
                                    `${rapport.rpt_titre}`
                                ),
                            ]}
                            className=""
                        >
                            <span className="icon-trash-2"></span>
                            {/* Supprimer */}
                        </Link>
                    </>}

                    <SubHeaderDropdown icon={`more-vertical`}>
                        <DropdownMenu.Item
                            className={`DropdownMenuItem`}
                            onClick={(e) => [window.history.back()]}
                        >
                            <span className="icon-arrow-left"></span>
                            {t("Back")}
                        </DropdownMenu.Item>

                        <DropdownMenu.Item
                            className={`DropdownMenuItem`}
                            onClick={(e) => [router.reload([]), console.log(e)]}
                        >
                            <span className="icon-rotate-cw"></span>
                            {t("Refresh")}
                        </DropdownMenu.Item>
                        <DropdownMenu.Item
                            className={`DropdownMenuItem`}
                            onClick={(e) => [
                                // router.reload({ preserveScroll: true }),
                                console.log(e),
                            ]}
                        >
                            <span className="icon-maximize-2"></span>
                            {t("Focus mode")}
                        </DropdownMenu.Item>
                        {/* <button
                            className="dropdown-item"
                            type="button"
                            onClick={(e) => [window.history.back()]}
                        >
                            <span className="icon-tag"></span>
                            {t("Back")}
                        </button> */}
                        {/* <button
                            className="dropdown-item"
                            type="button"
                            onClick={(e) => [
                                router.reload({ preserveScroll: true }),
                                console.log(e),
                            ]}
                        >
                            <span className="icon-tag"></span>
                            {t("Refresh")}
                        </button> */}
                        {/* <button className="dropdown-item">
                            <span className="icon-tag"></span>
                            {t("Focus mode")}
                        </button> */}

                        {/* If Dashboard page */}
                        {route().current("admin.home") && (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                {/* <Link className="dropdown-item" as="button">
                                    <span className="icon-tag"></span>
                                    Personnaliser
                                </Link> */}
                                <DropdownMenu.Item
                                    className={`DropdownMenuItem`}
                                >
                                    <span className="icon-settings"></span>
                                    {t("Customize")}
                                </DropdownMenu.Item>
                            </>
                        )}

                        {/* If Victime Show page */}
                        {route().current("dossiers.victimes.edit") && (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                {/* <Link
                                    preserveScroll
                                    className="dropdown-item"
                                    href={route("victimes.show", victime.id)}
                                >
                                    <span className="icon-tag"></span>
                                    Consulter
                                </Link> */}
                                <DropdownMenu.Item
                                    className={`DropdownMenuItem`}
                                    onClick={() =>
                                        router.visit(
                                            route(
                                                "dossiers.victimes.show",
                                                victime.id
                                            ),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-eye"></span>
                                    Consulter
                                </DropdownMenu.Item>
                            </>
                        )}

                        {/* If Victime Show page */}
                        {route().current("dossiers.victimes.show") && (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                <DropdownMenu.Item
                                    // preserveScroll
                                    className="DropdownMenuItem"
                                    onClick={() =>
                                        router.visit(
                                            route(
                                                "dossiers.victimes.edit",
                                                victime.id
                                            ),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-edit-3"></span>
                                    Modifier
                                </DropdownMenu.Item>
                            </>
                        )}

                        {/* If Victime Show page */}
                        {route().current("plaintes.show") ? (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                <DropdownMenu.Item
                                    className="DropdownMenuItem"
                                    // onClick={() =>
                                    //     router.visit(
                                    //         route(
                                    //             "plaintes.proces-verbal.dresser",
                                    //             plt.id
                                    //         ),
                                    //         {
                                    //             preserveScroll: true,
                                    //         }
                                    //     )
                                    // }
                                    // preserveScroll
                                    onClick={() =>
                                        router.visit(
                                            route(
                                                "dossiers.proces-verbaux.dresser",
                                                plainte.id
                                            ),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-tag"></span>
                                    Dresser procès verbal
                                </DropdownMenu.Item>

                                {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}
                                <DropdownMenu.Item
                                    // preserveScroll
                                    className="DropdownMenuItem"
                                    onClick={() =>
                                        router.visit(
                                            route("plaintes.edit", plainte.id),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-edit-3"></span>
                                    Modifier
                                </DropdownMenu.Item>
                                {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}

                                <DropdownMenu.Item
                                    onClick={(e) => [
                                        setModalType("plainte"),
                                        handleShowDeleteItemModal(
                                            e,
                                            plainte.id,
                                            `${plainte.plt_reference}`
                                        ),
                                    ]}
                                    className="DropdownMenuItem"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Plainte Edit page */}
                        {route().current("plaintes.edit") ? (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}
                                <DropdownMenu.Item
                                    // preserveScroll
                                    className="DropdownMenuItem"
                                    onClick={() =>
                                        router.visit(
                                            route("plaintes.show", plainte.id),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-eye"></span>
                                    Consulter
                                </DropdownMenu.Item>
                                {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}

                                <DropdownMenu.Item
                                    onClick={(e) => [
                                        setModalType("plainte"),
                                        handleShowDeleteItemModal(
                                            e,
                                            plainte.id,
                                            `${plainte.plt_reference}`
                                        ),
                                    ]}
                                    className="DropdownMenuItem"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Proces verbaux Show page */}
                        {route().current("*.proces-verbaux.show") ? (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                <DropdownMenu.Item>
                                    <a
                                        // style={{display: "inline-block"}}
                                        className="DropdownMenuItem"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route(
                                        //             "plaintes.proces-verbal.dresser",
                                        //             plt.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //         }
                                        //     )
                                        // }
                                        // preserveScroll
                                        target="_blank"
                                        href={route(
                                            "dossiers.proces-verbaux.imprimer",
                                            [
                                                proces.get_dossier_relation.id,
                                                proces.id,
                                                "print",
                                            ]
                                        )}
                                    >
                                        <span className="icon-printer"></span>
                                        Imprimer
                                    </a>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item>
                                    <a
                                        className="DropdownMenuItem"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route(
                                        //             "plaintes.proces-verbal.dresser",
                                        //             plt.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //         }
                                        //     )
                                        // }
                                        // preserveScroll
                                        // target="_blank"
                                        href={route(
                                            "dossiers.proces-verbaux.imprimer",
                                            [
                                                proces.get_dossier_relation.id,
                                                proces.id,
                                                "download",
                                            ]
                                        )}
                                    >
                                        <span className="icon-download1"></span>
                                        Telecharger
                                    </a>
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Rapports Show page */}
                        {route().current("rapports.show") ? (
                            <>
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                <DropdownMenu.Item>
                                    <a
                                        // style={{display: "inline-block"}}
                                        className="DropdownMenuItem"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route(
                                        //             "plaintes.proces-verbal.dresser",
                                        //             plt.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //         }
                                        //     )
                                        // }
                                        // preserveScroll
                                        target="_blank"
                                        href={route("rapports.generate", [
                                            rapport.id,
                                            "print",
                                        ])}
                                    >
                                        <span className="icon-printer"></span>
                                        {t("Print")}
                                    </a>
                                </DropdownMenu.Item>
                                <DropdownMenu.Item>
                                    <a
                                        className="DropdownMenuItem"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route(
                                        //             "plaintes.proces-verbal.dresser",
                                        //             plt.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //         }
                                        //     )
                                        // }
                                        // preserveScroll
                                        // target="_blank"
                                        href={route("rapports.generate", [
                                            rapport.id,
                                            "download",
                                        ])}
                                    >
                                        <span className="icon-download1"></span>
                                        {t("Download")}
                                    </a>
                                </DropdownMenu.Item>

                                <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                <DropdownMenu.Item
                                    className={`DropdownMenuItem`}
                                    onClick={() =>
                                        router.visit(
                                            route("rapports.edit", rapport.id),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-edit-3"></span>
                                    {t("Edit")}
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Victime Show page */}
                        {route().current("dossiers.victimes.show") |
                        route().current("dossiers.victimes.edit") ? (
                            <>
                                {/* <Dropdown.Divider /> */}

                                <DropdownMenu.Item
                                    onClick={(e) => [
                                        setModalType("victime"),
                                        handleShowDeleteItemModal(
                                            e,
                                            victime.id,

                                            `[${
                                                victime.vic_reference
                                            }] ${victime.vic_nom.toUpperCase()} ${
                                                victime.vic_prenom
                                            }`
                                        ),
                                    ]}
                                    className="DropdownMenuItem"
                                >
                                    <span className="icon-trash-2"></span>
                                    {t("Delete")}
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Rapport edit page */}
                        {route().current("rapports.edit") ? (
                            <>
                                {/* <Dropdown.Divider /> */}
                                <DropdownMenu.Separator className="DropdownMenuSeparator" />

                                <DropdownMenu.Item
                                    className={`DropdownMenuItem`}
                                    onClick={() =>
                                        router.visit(
                                            route("rapports.show", rapport.id),
                                            {
                                                preserveScroll: true,
                                            }
                                        )
                                    }
                                >
                                    <span className="icon-eye"></span>
                                    Consulter
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}
                        {/* If Rapport Show or edit page */}
                        {route().current("rapports.show") |
                        route().current("rapports.edit") ? (
                            <>
                                {/* <Dropdown.Divider /> */}
                                {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}

                                <DropdownMenu.Item
                                    onClick={(e) => [
                                        setModalType("rapport"),
                                        handleShowDeleteItemModal(
                                            e,
                                            rapport.id,
                                            `${rapport.rpt_titre}`
                                        ),
                                    ]}
                                    className="DropdownMenuItem"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </DropdownMenu.Item>
                            </>
                        ) : (
                            ""
                        )}

                        {/* If Compte Show page */}
                        {route().current("grc.comptes.show") && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    preserveScroll
                                    className="dropdown-item"
                                    href={route("grc.comptes.edit", compte.id)}
                                >
                                    <span className="icon-edit-3"></span>
                                    Modifier
                                </Link>
                                <Link
                                    onClick={(e) =>
                                        handleShowDeleteAccountModal(
                                            e,
                                            compte.compte_nom,
                                            compte.id
                                        )
                                    }
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </Link>
                            </>
                        )}

                        {/* {route().current("grc.comptes.edit") && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    onClick={(e) =>
                                        handleShowDeleteAccountModal(
                                            e,
                                            compte.compte_professionnel
                                                ? compte.compte_nom
                                                : `${compte.compte_nom} ${compte.compte_prenom}`,
                                            compte.id
                                        )
                                    }
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-tag"></span>
                                    Supprimer
                                </Link>
                            </>
                        )} */}

                        {/* If Group Edit page */}
                        {route().current(
                            "parametres.catalogue.categories.edit"
                        ) && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    // onClick={(e) =>
                                    //     handleShowDeleteGroupeModal(
                                    //         e,
                                    //         groupe.groupe_nom,
                                    //         groupe.id
                                    //     )
                                    // }
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </Link>
                            </>
                        )}

                        {/* If Group Edit page */}
                        {route().current("parametres.comptes.groupes.edit") && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    onClick={(e) =>
                                        handleShowDeleteGroupeModal(
                                            e,
                                            groupe.groupe_nom,
                                            groupe.id
                                        )
                                    }
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </Link>
                            </>
                        )}

                        {/* If Devise Edit page */}
                        {route().current(
                            "parametres.tresorerie.devises.edit"
                        ) && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    // onClick={(e) =>
                                    //     handleShowDeleteDeviseModal(
                                    //         e,
                                    //         groupe.groupe_nom,
                                    //         groupe.id
                                    //     )
                                    // }
                                    onClick={(e) => e.preventDefault()}
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </Link>
                            </>
                        )}

                        {/* If Article Edit page */}
                        {route().current("catalogue.articles.edit") && (
                            <>
                                <Dropdown.Divider />

                                <Link
                                    // onClick={(e) =>
                                    //     handleShowDeleteDeviseModal(
                                    //         e,
                                    //         groupe.groupe_nom,
                                    //         groupe.id
                                    //     )
                                    // }
                                    onClick={(e) => e.preventDefault()}
                                    className="dropdown-item"
                                    as="button"
                                >
                                    <span className="icon-trash-2"></span>
                                    Supprimer
                                </Link>
                            </>
                        )}
                    </SubHeaderDropdown>
                </div>
            </div>
        </>
    );
};

export default BreadCrumb;
