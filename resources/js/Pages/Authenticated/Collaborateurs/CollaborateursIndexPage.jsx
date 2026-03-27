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

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
} from "@/Helpers/Helpers";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";

import { useLaravelReactI18n } from "laravel-react-i18n";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des officiers";
// const subTitle = "";
// const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdUtilisateursIndex = [
    // The latest will be the title page text
];

const CollaborateursIndexPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const collaborateurs = usePage().props.collaborateurs.data;
    const links = usePage().props.collaborateurs.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    const closeModal = () => {
        setIsOpen(false);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteItem = (e, itemId) => {
        e.preventDefault();
        router.delete(route("collaborateurs.destroy", itemId));

        setIsOpen(false);
    };

    const handleShowManagePermissionsModal = (e, roleId, roleName) => {
        e.preventDefault();
        setRoleId(roleId);
        setRoleName(roleName);
        setIsOpen(true);
    };

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        // console.log(devises);
    }, []);

    return (
        <>
            <Head title={title} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":officerName" officer ?',
                        { officerName: itemNameToDelete }
                    )}
                    buttonText={t("Delete officer")}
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
                                {/* <div className="col-lg-12">
                                    <h4>Informations de compte</h4>
                                    <p style={{ marginBottom: "0" }}>
                                        Mettre &agrave; jour vos informations de
                                        profil et votre adresse mail
                                    </p>
                                </div> */}

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un collaborateur"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    {auth.permissions.includes(
                                        "collaborateurs.create"
                                    ) && (
                                        <Link
                                            href={route(
                                                "collaborateurs.create"
                                            )}
                                            className="btn btn-brand-xs br-brand"
                                        >
                                            <span className={"icon-user-plus c-fw-700 me-5px-forced"}></span>{" "}
                                            Ajouter officier
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {collaborateurs.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Nom</th>
                                                        <th>Email</th>
                                                        <th>Pseudo</th>
                                                        <th>Role</th>
                                                        <th>Statut</th>
                                                        {/* <th>Date ajout</th> */}
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {collaborateurs.map(
                                                        (
                                                            {
                                                                id,
                                                                name,
                                                                user_nom,
                                                                user_prenom,
                                                                username,
                                                                email,
                                                                user_statut,
                                                                get_roles_relation,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${index}_${id}`}
                                                            >
                                                                <td>
                                                                    <span
                                                                        href="#"
                                                                        className="name__ctn align-items-center"
                                                                    >
                                                                        <span className="img__ctn">
                                                                            <span className="icon-avatar"></span>
                                                                        </span>
                                                                        <span className="text__ctn">
                                                                            <h5>
                                                                                <Link className="c-fw-700">
                                                                                    {`${user_nom} ${user_prenom}`}
                                                                                </Link>
                                                                                {
                                                                                    ""
                                                                                }
                                                                                {id ===
                                                                                    auth
                                                                                        .user
                                                                                        .id && (
                                                                                    <span>{`(${t(
                                                                                        "me"
                                                                                    )})`}</span>
                                                                                )}
                                                                            </h5>
                                                                        </span>
                                                                    </span>
                                                                </td>
                                                                <td>{email}</td>
                                                                <td>
                                                                    {username}
                                                                </td>
                                                                <td>
                                                                    <span className="user__niveau __adm">
                                                                        {get_roles_relation[0]
                                                                            ? get_roles_relation[0]
                                                                                  .role_designation
                                                                            : "N/A"}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {user_statut ? (
                                                                        <span className="status active__value">
                                                                            Actif
                                                                        </span>
                                                                    ) : (
                                                                        <span className="status inactive__value">
                                                                            Inactif
                                                                        </span>
                                                                    )}
                                                                </td>
                                                                {/* <td>1 Aout 2023</td> */}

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
                                                                                aria-label="Options pour les officiers"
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
                                                                                            "collaborateurs.show",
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
                                                                            </DropdownMenu.Item>
                                                                            <DropdownMenu.Item
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={() =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "collaborateurs.edit",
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
                                                                                    get_roles_relation[0]
                                                                                        .role_deletable ===
                                                                                    0
                                                                                }
                                                                                className="DropdownMenuItem"
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    get_roles_relation[0]
                                                                                        .role_deletable ===
                                                                                    0
                                                                                        ? [
                                                                                              e.preventDefault(),
                                                                                              alert(
                                                                                                  "Impossible de supprimer l'officier, car cette action n'est pas autorisée."
                                                                                              ),
                                                                                          ]
                                                                                        : handleShowDeleteItemModal(
                                                                                              e,
                                                                                              id,
                                                                                              `${user_nom} ${user_prenom}`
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

                            {collaborateurs.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de collaborateur ajouté.
                                        </h5>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

CollaborateursIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} />
    </AppLayout>
);

export default CollaborateursIndexPage;
