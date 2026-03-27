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

const title = "Liste des rapports";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdUtilisateursIndex = [
    // {
    //     text: "Rapports",
    //     link: "rapports.index",
    // },
    // The latest will be the title page text
];

const RapportsIndexPage = ({ auth }) => {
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

    const rapports = usePage().props.rapports.data;
    const links = usePage().props.rapports.links;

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

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteItem = (e, rapportId) => {
        e.preventDefault();
        router.delete(route("rapports.destroy", rapportId));

        setIsOpen(false);
    };

    // const options = {
    //     hour: "numeric",
    //     minute: "2-digit",
    //     weekday: "short",
    //     year: "numeric",
    //     month: "long",
    //     day: "numeric",
    // };

    const options = {
        // weekday: "short",
        year: "numeric",
        month: "long",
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
                        'Are you sure you want to delete the ":reportTitle" report ?',
                        { reportTitle: itemNameToDelete }
                    )}
                    buttonText={t("Delete report")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
                    onCloseModal={closeModal}
                />
            )}

            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                disabled
                                                type="text"
                                                placeholder="Rechercher un rapport"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    {/* {auth.permissions.includes(
                                        "rapports.create"
                                    ) && ( */}
                                    <Link
                                        href={route("rapports.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Créer un rapport
                                    </Link>
                                    {/* )} */}
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {rapports.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Titre</th>
                                                        {/* <th>Officiers</th> */}
                                                        {/* <th>Statut</th> */}
                                                        <th
                                                            style={{
                                                                width: "130px",
                                                            }}
                                                        >
                                                            Date
                                                        </th>
                                                        <th
                                                            style={{
                                                                width: "150px",
                                                            }}
                                                        >
                                                            Créé par
                                                        </th>

                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rapports.map(
                                                        (
                                                            {
                                                                id,
                                                                rpt_titre,
                                                                created_at,
                                                                updated_at,
                                                                get_user_relation,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${id}_${index}`}
                                                            >
                                                                <td className="title__report__col">
                                                                    <span
                                                                        href="#"
                                                                        className="name__ctn align-items-center"
                                                                    >
                                                                        <span className="img__ctn">
                                                                            <span className="icon-newspaper"></span>
                                                                        </span>
                                                                        <span className="text__ctn">
                                                                            <h5>
                                                                                <Link
                                                                                    preserveScroll
                                                                                    href={route(
                                                                                        "rapports.show",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    {rpt_titre}{" "}
                                                                                </Link>
                                                                            </h5>
                                                                            {/* <span
                                                                                style={{
                                                                                    fontSize:
                                                                                        ".9em",
                                                                                }}
                                                                            >
                                                                                {
                                                                                    plg.fm_adresse
                                                                                }
                                                                            </span> */}
                                                                        </span>
                                                                    </span>
                                                                </td>

                                                                {/* <td>
                                                                    <h5>
                                                                        <Link
                                                                            href={route(
                                                                                "rapports.show",
                                                                                id
                                                                            )}
                                                                        >
                                                                            {
                                                                                rpt_titre
                                                                            }
                                                                        </Link>
                                                                    </h5>
                                                                </td> */}
                                                                <td>
                                                                    {new Date(
                                                                        created_at
                                                                    ).toLocaleTimeString(
                                                                        "fr",
                                                                        // "en-US",
                                                                        options
                                                                    )}
                                                                </td>

                                                                <td>
                                                                    {get_user_relation
                                                                        ? `${get_user_relation.user_nom} ${get_user_relation.user_prenom}`
                                                                        : "--"}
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
                                                                                // disabled={
                                                                                //     role_deletable ===
                                                                                //     0
                                                                                // }
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "rapports.show",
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
                                                                                // disabled={
                                                                                //     role_deletable ===
                                                                                //     0
                                                                                // }
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "rapports.edit",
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
                                                                                className="DropdownMenuItem"
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    handleShowDeleteItemModal(
                                                                                        e,
                                                                                        id,
                                                                                        `${rpt_titre}`
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Supprimer
                                                                            </DropdownMenu.Item>
                                                                            <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                                                            <DropdownMenu.Item>
                                                                                <a
                                                                                    className={`DropdownMenuItem`}
                                                                                    href={route(
                                                                                        "rapports.generate",
                                                                                        [
                                                                                            id,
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
                                                                                        "rapports.generate",
                                                                                        [
                                                                                            id,
                                                                                            "download",
                                                                                        ]
                                                                                    )}
                                                                                    // target="_blank"
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    {t(
                                                                                        "Download"
                                                                                    )}
                                                                                </a>
                                                                            </DropdownMenu.Item>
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

                                    {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {rapports.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de rapports créés.</h5>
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

RapportsIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdUtilisateursIndex}
        />
    </AppLayout>
);

export default RapportsIndexPage;
