import "../../../../../css/admin/posts/tables.css";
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

const breadcrumdUtilisateursIndex = [
    {
        text: "Officiers",
        link: "collaborateurs.index",
    },

    // The latest will be the title page text
];

const RolesIndexPage = ({ auth }) => {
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

    const roles = usePage().props.roles.data;
    const links = usePage().props.roles.links;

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

    const handleConfirmDeleteItem = (e, roleId) => {
        e.preventDefault();
        router.delete(route("collaborateurs.roles.destroy", roleId));

        setIsOpen(false);
    };

    const handleShowManagePermissionsModal = (e, roleId, roleName) => {
        e.preventDefault();
        setRoleId(roleId);
        setRoleName(roleName);
        setIsOpen(true);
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

            {accessIsOpen && (
                <ManageAccessDialog
                    isOpen={accessIsOpen}
                    onSetIsOpen={setAccessIsOpen}
                    entityId={numerotation.id}
                    entityName={numerotation.n_entite}
                    // racine={numerotation.racine}
                    // formatDate={numerotation.format_date}
                    // separator={numerotation.separateur}
                    // compteurValeur={numerotation.compteur_valeur}
                    // compteurLength={numerotation.compteur_longueur}
                    // ordre={numerotation.ordre}
                    onCloseManageAccessModal={closeManageAccessModal}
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
                                    {auth.permissions.includes(
                                        "collaborateurs.roles.create"
                                    ) && (
                                        <Link
                                            href={route(
                                                "collaborateurs.roles.create"
                                            )}
                                            className="btn btn-brand-xs br-brand"
                                        >
                                            <span className={"icon-plus1 c-fw-700 me-5px-forced"}></span>{" "}
                                            Ajouter role
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {roles.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Role</th>
                                                        <th>Officiers</th>
                                                        <th>Statut</th>
                                                        {/* <th>Date ajout</th> */}
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {roles.map(
                                                        (
                                                            {
                                                                id,
                                                                role_designation,
                                                                role_statut,
                                                                collaboCount,
                                                                role_editable,
                                                                role_deletable,
                                                                created_at,
                                                                updated_at,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${id}_${index}`}
                                                            >
                                                                <td>
                                                                    <h5>
                                                                        {
                                                                            role_designation
                                                                        }
                                                                    </h5>
                                                                </td>
                                                                <td>
                                                                    <span className="cust-badge n-a">
                                                                        {
                                                                            collaboCount
                                                                        }
                                                                    </span>
                                                                </td>

                                                                <td>
                                                                    {role_statut ? (
                                                                        <span className="status active__value">
                                                                            {/* <span className="icon-avatar"></span>{" "} */}
                                                                            Actif
                                                                        </span>
                                                                    ) : (
                                                                        <span className="status inactive__value">
                                                                            Inactif
                                                                        </span>
                                                                    )}
                                                                </td>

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
                                                                            <DropdownMenu.Item
                                                                                disabled={
                                                                                    role_deletable ===
                                                                                    0
                                                                                }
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
                                                                                                  "collaborateurs.roles.edit",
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
                                                                            </DropdownMenu.Item>
                                                                            <DropdownMenu.Item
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
                                                                            </DropdownMenu.Item>

                                                                            <DropdownMenu.Item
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
                                                                            </DropdownMenu.Item>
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

                                    {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {roles.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de role ajouté.</h5>
                                    </div>
                                </div>
                            )}
                            {/* )} */}

                            {/* {data.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'unité monétaire ajoutée.</h5>
                                    </div>
                                </div>
                            )} */}

                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

RolesIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdUtilisateursIndex}
        />
    </AppLayout>
);

export default RolesIndexPage;
