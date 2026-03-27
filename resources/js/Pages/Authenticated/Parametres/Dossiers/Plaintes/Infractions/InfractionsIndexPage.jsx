import "../../../../../../../css/admin/posts/tables.css";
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

import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des infractions";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdInfractionsIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Dossiers",
    },
    {
        text: "Plaintes",
    },
    // The latest will be the title page text
];

const InfractionsIndexPage = ({ auth }) => {
    const {
        t
    } = useLaravelReactI18n();

    const infractions = usePage().props.infractions.data;
    const links = usePage().props.infractions.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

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
        router.delete(route("parametres.dossiers.plaintes.infractions.destroy", rapportId));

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
        month: "short",
        day: "numeric",
        time: "none",
    };

    return (
        <>
            <Head title={title} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":infractionName" infraction ?',
                        { infractionName: itemNameToDelete }
                    )}
                    buttonText={t("Delete infraction")}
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
                                                placeholder="Rechercher une infraction"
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
                                        href={route(
                                            "parametres.dossiers.plaintes.infractions.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        <span className={"icon-plus1 me-5px-forced"}></span>{" "}
                                        Ajouter infraction
                                    </Link>
                                    {/* )} */}
                                </div>
                            </div>

                            {infractions.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Désignation</th>
                                                        {/* <th>Officiers</th> */}
                                                        <th>Type</th>

                                                        <th
                                                            style={{
                                                                width: "150px",
                                                            }}
                                                        >
                                                            Cas enregistrés
                                                        </th>
                                                        <th>Statut</th>

                                                        {/* <th
                                                            style={{
                                                                width: "130px",
                                                            }}
                                                        >
                                                            Date
                                                        </th> */}

                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {infractions.map(
                                                        (
                                                            {
                                                                id,
                                                                vio_nom,
                                                                created_at,
                                                                vio_statut,
                                                                get_categorie_relation,
                                                                get_plaintes_relation_count,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${id}_${index}`}
                                                            >
                                                                <td>
                                                                    <h5>
                                                                        {/* <Link
                                                                            href={route(
                                                                                "parametres.dossiers.plaintes.infractions.show",
                                                                                id
                                                                            )}
                                                                        > */}
                                                                        {
                                                                            vio_nom
                                                                        }
                                                                        {/* </Link> */}
                                                                    </h5>
                                                                </td>
                                                                <td>
                                                                        {get_categorie_relation ? (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    get_categorie_relation
                                                                                        .cat_nom
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>
                                                                <td>
                                                                    <span className={`${"cust-badge"} ${get_plaintes_relation_count === 0 ? "n-a" : ""}`}>
                                                                        {
                                                                            get_plaintes_relation_count
                                                                        }
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {vio_statut ? (
                                                                        <span className="status active__value">
                                                                            Actif
                                                                        </span>
                                                                    ) : (
                                                                        <span className="status inactive__value">
                                                                            Inactif
                                                                        </span>
                                                                    )}
                                                                </td>
                                                                {/* <td>
                                                                    {new Date(
                                                                        created_at
                                                                    ).toLocaleTimeString(
                                                                        "fr",
                                                                        options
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
                                                                                            "parametres.dossiers.plaintes.infractions.edit",
                                                                                            id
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

                                                                            <DropdownMenu.Item
                                                                                className="DropdownMenuItem"
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    handleShowDeleteItemModal(
                                                                                        e,
                                                                                        id,
                                                                                        `${vio_nom}`
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-trash-2"></span>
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

                            {infractions.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'infractions ajoutées.</h5>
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

InfractionsIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInfractionsIndex}
        />
    </AppLayout>
);

export default InfractionsIndexPage;
