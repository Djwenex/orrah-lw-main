import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
    capitalize,
    scrollToTop,
} from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import ManageAccessDialog from "@/Components/Dialogs/ManageAccessDialog";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des roles d'officiers";
const subTitle = "";
const page = "roles";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdPVIndex = [
    {
        text: "Dossiers",
        link: "plaintes.index",
    },

    // The latest will be the title page text
];

const ProcesVerbauxIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const proces = usePage().props.proces.data;
    const links = usePage().props.proces.links;

    const [isOpen, setIsOpen] = useState(false);
    const [accessIsOpen, setAccessIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    let [roleId, setRoleId] = useState("");
    let [roleName, setRoleName] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        // console.log(devises);
        scrollToTop();
    }, []);

    const closeModal = () => {
        setIsOpen(false);
    };

    const closeManageAccessModal = () => {
        setAccessIsOpen(false);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteItem = (e, procesId) => {
        e.preventDefault();
        router.delete(route("dossiers.proces-verbaux.destroy", procesId));

        setIsOpen(false);
    };

    const handleShowManagePermissionsModal = (e, roleId, roleName) => {
        e.preventDefault();
        setRoleId(roleId);
        setRoleName(roleName);
        setIsOpen(true);
    };

    const options = {
        // weekday: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        // time: "short",
    };

    return (
        <>
            <Head title={title} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":roleName" role ?',
                        { roleName: itemNameToDelete }
                    )}
                    buttonText={t("Delete role")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
                    onCloseModal={closeModal}
                />
            )}

            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header">
                                {/* <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un role"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div> */}
                                <div className="actions__btn__ctn ms-auto">
                                    <Link
                                        href={route(
                                            "dossiers.proces-verbaux.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Dresser un procès verbal
                                    </Link>
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {proces.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>No. P.V.</th>
                                                            <th>No. dossier</th>
                                                            {/* <th>Statut</th> */}
                                                            <th className="ms-auto">
                                                                Date
                                                            </th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {proces.map(
                                                            (pv, index) => (
                                                                <tr
                                                                    key={`${pv.id}_${index}`}
                                                                >
                                                                    <td>
                                                                        <h5>
                                                                            <Link
                                                                                preserveScroll
                                                                                href={route(
                                                                                    "dossiers.proces-verbaux.show",
                                                                                    [
                                                                                        pv
                                                                                            .get_dossier_relation
                                                                                            .id,
                                                                                        pv.id,
                                                                                    ]
                                                                                )}
                                                                            >
                                                                                {
                                                                                    pv.pv_reference
                                                                                }
                                                                            </Link>
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        <Link
                                                                            href={route(
                                                                                "plaintes.show",
                                                                                pv
                                                                                    .get_dossier_relation
                                                                                    .id
                                                                            )}
                                                                        >
                                                                            <span className="cust-badge c-fw-700">
                                                                                {
                                                                                    pv
                                                                                        .get_dossier_relation
                                                                                        .plt_reference
                                                                                }
                                                                            </span>
                                                                        </Link>
                                                                    </td>

                                                                    <td className="ms-auto">
                                                                        {/* {plt.created_at} */}
                                                                        {new Date(
                                                                            pv.created_at
                                                                        ).toLocaleDateString(
                                                                            "fr",
                                                                            options
                                                                        )}
                                                                    </td>

                                                                    {/* <td>
                                                                {role_statut ? (
                                                                    <span className="status active__value">
                                                                        Actif
                                                                    </span>
                                                                ) : (
                                                                    <span className="status inactive__value">
                                                                        Inactif
                                                                    </span>
                                                                )}
                                                            </td> */}

                                                                    <td className="">
                                                                        <DropdownMenu.Root
                                                                            modal={
                                                                                false
                                                                            }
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
                                                                                sideOffset={
                                                                                    5
                                                                                }
                                                                                align={
                                                                                    "end"
                                                                                }
                                                                                aria-modal={
                                                                                    false
                                                                                }
                                                                            >
                                                                                <DropdownMenu.Item
                                                                                    className={`DropdownMenuItem`}
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "dossiers.proces-verbaux.show",
                                                                                                [
                                                                                                    pv
                                                                                                        .get_dossier_relation
                                                                                                        .id,
                                                                                                    pv.id,
                                                                                                ]
                                                                                            ),
                                                                                            {
                                                                                                preserveScroll: true,
                                                                                            }
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </DropdownMenu.Item>

                                                                                <DropdownMenu.Separator className="DropdownMenuSeparator" />


                                                                                <DropdownMenu.Item
                                                                                // className={`DropdownMenuItem`}
                                                                                >
                                                                                    {/* <span className="icon-tag"></span> */}
                                                                                    {/* Imprimer */}
                                                                                    {/* <a href={"#"}>
                                                                    Imprimer
                                                                </a> */}
                                                                                    <a
                                                                                        className={`DropdownMenuItem`}
                                                                                        href={route(
                                                                                            "dossiers.proces-verbaux.imprimer",
                                                                                            [
                                                                                                pv
                                                                                                    .get_dossier_relation
                                                                                                    .id,
                                                                                                pv.id,
                                                                                                "print",
                                                                                            ]
                                                                                        )}
                                                                                        target="_blank"
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Imprimer
                                                                                    </a>
                                                                                </DropdownMenu.Item>
                                                                                <DropdownMenu.Item
                                                                                // className={`DropdownMenuItem`}
                                                                                >
                                                                                    <a
                                                                                        className={`DropdownMenuItem`}
                                                                                        href={route(
                                                                                            "dossiers.proces-verbaux.imprimer",
                                                                                            [
                                                                                                pv
                                                                                                    .get_dossier_relation
                                                                                                    .id,
                                                                                                pv.id,
                                                                                                "download",
                                                                                            ]
                                                                                        )}
                                                                                        // target="_blank"
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Telecharger
                                                                                    </a>
                                                                                </DropdownMenu.Item>

                                                                                {/* <DropdownMenu.Item
                                                                                    className={`DropdownMenuItem`}
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "dossiers.proces-verbaux.imprimer",
                                                                                                [
                                                                                                    pv
                                                                                                        .get_dossier_relation
                                                                                                        .id,
                                                                                                    pv.id,
                                                                                                    "download"
                                                                                                ]
                                                                                            ),
                                                                                            {
                                                                                                preserveScroll: true,
                                                                                            }
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Télécharger
                                                                                </DropdownMenu.Item> */}
                                                                                {/* <DropdownMenu.Item
                                                                                disabled={
                                                                                    role_deletable ===
                                                                                    0
                                                                                }
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(e) =>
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
                                                                                                  "collaborateurs.proces.edit",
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
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    handleShowManagePermissionsModal(
                                                                                        e,
                                                                                        id,
                                                                                        capitalize(
                                                                                            role_designation
                                                                                        )
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Gérer
                                                                                les
                                                                                accès
                                                                            </DropdownMenu.Item> */}

                                                                                {/* <DropdownMenu.Item
                                                                                disabled={
                                                                                    collaboCount >
                                                                                        0 ||
                                                                                    role_deletable ===
                                                                                        0
                                                                                }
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
                                                            )
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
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

                            {proces.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de procès-verbaux
                                            dressés.
                                        </h5>
                                    </div>
                                </div>
                            )}
                            {/* )} */}

                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

ProcesVerbauxIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdPVIndex} />
    </AppLayout>
);

export default ProcesVerbauxIndexPage;
