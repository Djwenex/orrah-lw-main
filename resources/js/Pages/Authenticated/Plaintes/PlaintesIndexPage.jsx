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
    scrollToTop,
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

const title = "Liste des plaintes";
// const subTitle = "";
// const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdPlaintesIndex = [
    {
        text: "Dossiers",
        // "link" : "clients.create"
    },
    // The latest will be the title page text
];

const PlaintesIndexPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const plaintes = usePage().props.plaintes.data;
    const links = usePage().props.plaintes.links;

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
        router.delete(route("plaintes.destroy", itemId));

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
        scrollToTop();
    }, []);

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
                        "Are you sure you want to delete the case :plaintRef ?",
                        {
                            plaintRef: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete case")}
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
                                                disabled
                                                type="text"
                                                placeholder="Rechercher une plainte"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    {auth.permissions.includes(
                                        "dossiers.create"
                                    ) && (
                                        <Link
                                            preserveScroll
                                            href={route("plaintes.create")}
                                            className="btn btn-brand-xs br-brand"
                                        >
                                            <span style={{ fontWeight: "bold" }} className={"icon-plus1"}></span>{" "}
                                            Ajouter plainte
                                        </Link>
                                    )}
                                </div>
                            </div>

                            {plaintes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive table-hovered">
                                                <table className="table table-stripped">
                                                    <thead>
                                                        <tr>
                                                            <th>No. dossier</th>
                                                            <th>Infractions</th>
                                                            <th>Victime</th>
                                                            <th>Plaignant</th>
                                                            <th>
                                                                Zone incident
                                                            </th>
                                                            <th>
                                                                Date incident
                                                            </th>

                                                            <th>
                                                                Auteurs présumés
                                                            </th>
                                                            {/* <th>Pseudo</th> */}
                                                            {/* <th>Réf victime</th> */}
                                                            <th>Statut</th>
                                                            <th>
                                                                Date plainte
                                                            </th>
                                                            <th>Créée par</th>

                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {plaintes.map(
                                                            (plt, index) => (
                                                                <tr
                                                                    key={`${index}_${plt.id}`}
                                                                >
                                                                    <td className="title__report__col text-nowrap">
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
                                                                                            "plaintes.show",
                                                                                            plt.id
                                                                                        )}
                                                                                    >
                                                                                        {`${plt.plt_reference}`}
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


                                                                    <td
                                                                        className={
                                                                            "__red__flag c-fw-700"
                                                                        }
                                                                    >
                                                                        {plt.get_violences_relation?.map(
                                                                            (
                                                                                vio,
                                                                                index
                                                                            ) =>
                                                                                `${
                                                                                    vio.vio_nom
                                                                                }${
                                                                                    plt.get_violences_relation_count -
                                                                                        1 !==
                                                                                    index
                                                                                        ? ","
                                                                                        : ""
                                                                                } `
                                                                        )}
                                                                    </td>
                                                                    <td className="c-w-150px">
                                                                        <Link
                                                                            preserveScroll
                                                                            href={route(
                                                                                "dossiers.victimes.show",
                                                                                plt
                                                                                    .get_victime_relation
                                                                                    .id
                                                                            )}
                                                                            className="c-fw-700"
                                                                            style={{
                                                                                color: "var(--color-dark)",
                                                                            }}
                                                                        >
                                                                            {`${plt.get_victime_relation.vic_nom} ${plt.get_victime_relation.vic_prenom}`}
                                                                        </Link>
                                                                    </td>
                                                                    <td className="c-w-130px">
                                                                        {plt.get_plaignant_relation ? (
                                                                            <Link
                                                                                preserveScroll
                                                                                href={route(
                                                                                    "plaignants.show",
                                                                                    plt
                                                                                        .get_plaignant_relation
                                                                                        .id
                                                                                )}
                                                                                className="c-fw-700"
                                                                                style={{
                                                                                    color: "var(--color-dark)",
                                                                                }}
                                                                            >
                                                                                {`${plt.get_plaignant_relation.fm_nom} ${plt.get_plaignant_relation.fm_prenom}`}
                                                                            </Link>
                                                                        ) : (
                                                                            // <Link
                                                                            //     href={route(
                                                                            //         "victimes.show",
                                                                            //         plt
                                                                            //             .get_victime_relation
                                                                            //             .id
                                                                            //     )}
                                                                            //     className="c-fw-700"
                                                                            //     style={{
                                                                            //         color: "var(--color-dark)",
                                                                            //     }}
                                                                            // >
                                                                            //     {`${plt.get_victime_relation.vic_nom} ${plt.get_victime_relation.vic_prenom}`}
                                                                            // </Link>
                                                                            "--"
                                                                        )}
                                                                    </td>
                                                                    <td className="c-w-100px">
                                                                        {
                                                                            plt.inc_zone
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            plt.inc_datetime
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {plt.author_nbre ===
                                                                        "unknown" ? (
                                                                            <span className="cust-badge n-a">
                                                                                {
                                                                                    "Inconnu"
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    plt.get_auteurs_presumes_relation_count
                                                                                }
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    {/* <td>{""}</td> */}
                                                                    {/* <td>
                                                                        {`${plt.get_reference_victime_relation.r_designation}`}
                                                                    </td> */}
                                                                    <td>
                                                                        {
                                                                            // <span className="status inactive__value">
                                                                            //     En
                                                                            //     cours
                                                                            // </span>
                                                                            "--"
                                                                        }
                                                                    </td>
                                                                    <td className="">
                                                                        {/* {plt.created_at} */}
                                                                        {new Date(
                                                                            plt.plt_date_entretien
                                                                        ).toLocaleDateString(
                                                                            "fr",
                                                                            options
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {plt.get_user_relation
                                                                            ? `${plt.get_user_relation.user_nom} ${plt.get_user_relation.user_prenom}`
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
                                                                                disabled={
                                                                                    auth.permissions.includes(
                                                                                        "dossiers.proces-verbaux.create"
                                                                                    ) ||
                                                                                    auth.permissions.includes(
                                                                                        "dossiers.read"
                                                                                    ) ||
                                                                                    auth.permissions.includes(
                                                                                        "dossiers.update"
                                                                                    ) ||
                                                                                    auth.permissions.includes(
                                                                                        "dossiers.delete"
                                                                                    )
                                                                                        ? false
                                                                                        : true
                                                                                }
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
                                                                                {auth.permissions.includes(
                                                                                    "dossiers.proces-verbaux.create"
                                                                                ) && (
                                                                                    <>
                                                                                        <DropdownMenu.Item
                                                                                            className={`DropdownMenuItem`}
                                                                                            onClick={() =>
                                                                                                router.visit(
                                                                                                    route(
                                                                                                        "dossiers.proces-verbaux.dresser",
                                                                                                        plt.id
                                                                                                    ),
                                                                                                    {
                                                                                                        preserveScroll: true,
                                                                                                    }
                                                                                                )
                                                                                            }
                                                                                        >
                                                                                            <span className="icon-tag"></span>
                                                                                            Dresser
                                                                                            procès
                                                                                            verbal
                                                                                        </DropdownMenu.Item>
                                                                                        <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                                                                    </>
                                                                                )}

                                                                                {auth.permissions.includes(
                                                                                    "dossiers.read"
                                                                                ) && (
                                                                                    <DropdownMenu.Item
                                                                                        className={`DropdownMenuItem`}
                                                                                        onClick={() =>
                                                                                            router.visit(
                                                                                                route(
                                                                                                    "plaintes.show",
                                                                                                    plt.id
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
                                                                                )}
                                                                                {/* <DropdownMenu.Separator></DropdownMenu.Separator> */}

                                                                                {auth.permissions.includes(
                                                                                    "dossiers.update"
                                                                                ) && (
                                                                                    <DropdownMenu.Item
                                                                                        className={`DropdownMenuItem`}
                                                                                        onClick={() =>
                                                                                            router.visit(
                                                                                                route(
                                                                                                    "plaintes.edit",
                                                                                                    plt.id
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
                                                                                )}

                                                                                {auth.permissions.includes(
                                                                                    "dossiers.delete"
                                                                                ) && (
                                                                                    <DropdownMenu.Item
                                                                                        // disabled={
                                                                                        //     get_roles_relation[0]
                                                                                        //         .role_deletable ===
                                                                                        //     0
                                                                                        // }
                                                                                        className="DropdownMenuItem"
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            handleShowDeleteItemModal(
                                                                                                e,
                                                                                                plt.id,
                                                                                                `${plt.plt_reference}`
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <span className="icon-trash-2"></span>
                                                                                        Supprimer
                                                                                    </DropdownMenu.Item>
                                                                                )}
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

                            {plaintes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de dossiers créés.</h5>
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

PlaintesIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdPlaintesIndex}
        />
    </AppLayout>
);

export default PlaintesIndexPage;
