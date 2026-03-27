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

const title = "Liste des rubriques";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdRubriquesIndex = [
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

    const rubriques = usePage().props.rubriques.data;
    const links = usePage().props.rubriques.links;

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

    const handleConfirmDeleteItem = (e, rubriqueId) => {
        e.preventDefault();
        router.delete(route("admin.rubriques.destroy", rubriqueId), {
            preserveScroll: true
        });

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
                        'Are you sure you want to delete the ":rubTitle" rubrique ?',
                        { rubTitle: itemNameToDelete }
                    )}
                    buttonText={t("Delete rubrique")}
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
                                                placeholder="Rechercher une rubrique"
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
                                        preserveScroll
                                        href={route("admin.rubriques.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter rubrique
                                    </Link>
                                    {/* )} */}
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {rubriques.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Désignation</th>
                                                        <th>Slug</th>
                                                        <th>Rubr. parente</th>
                                                        <th>Qté arts.</th>
                                                        <th>Indexée</th>
                                                        <th>Position</th>
                                                        <th>Statut</th>
                                                        {/* <th
                                                            style={{
                                                                width: "130px",
                                                            }}
                                                        >
                                                            Date
                                                        </th> */}
                                                        {/* <th
                                                            style={{
                                                                width: "150px",
                                                            }}
                                                        >
                                                            Créé par
                                                        </th> */}

                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {rubriques.map(
                                                        (
                                                            {
                                                                ID,
                                                                rub_libelle,
                                                                rub_slug,
                                                                rub_description,
                                                                rub_status,
                                                                rub_rank,
                                                                rub_home_index,
                                                                rub_in_top_menu,
                                                                rub_top_menu_rank,
                                                                created_at,
                                                                updated_at,
                                                                rub_parent_id,
                                                                get_rub_parent_relation,
                                                                get_rub_articles_relation_count,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${ID}_${index}`}
                                                            >
                                                                <td className="title__col">
                                                                    <h5>
                                                                        {
                                                                            rub_libelle
                                                                        }
                                                                    </h5>
                                                                </td>
                                                                <td>
                                                                    <span className="cust-badge">
                                                                        {
                                                                            rub_slug
                                                                        }
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {!rub_parent_id ||
                                                                    rub_parent_id ===
                                                                        0 ? (
                                                                        "--"
                                                                    ) : (
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                get_rub_parent_relation?.rub_libelle
                                                                            }
                                                                        </span>
                                                                    )}
                                                                </td>
                                                                <td>
                                                                    <span className="cust-badge">
                                                                        {
                                                                            get_rub_articles_relation_count
                                                                        }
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
                                                                {/* <td>
                                                                    {new Date(
                                                                        created_at
                                                                    ).toLocaleTimeString(
                                                                        "fr",
                                                                        options
                                                                    )}
                                                                </td> */}

                                                                <td>
                                                                    {Boolean(rub_home_index) ? (
                                                                        <span className="cust-badge active__value">
                                                                            Indexée
                                                                        </span>
                                                                    ) : (
                                                                        "--"
                                                                    )}
                                                                </td>

                                                                <td>
                                                                    {rub_rank
                                                                        ? rub_rank
                                                                        : "--"}
                                                                </td>
                                                                <td>
                                                                    {Boolean(
                                                                        rub_status
                                                                    ) ? (
                                                                        <span className="status active__value">
                                                                            {/* <span className="icon-avatar"></span>{" "} */}
                                                                            Active
                                                                        </span>
                                                                    ) : (
                                                                        <span className="status inactive__value">
                                                                            Inactive
                                                                        </span>
                                                                    )}
                                                                </td>

                                                                {/* <td>
                                                                    {get_user_relation
                                                                        ? `${get_user_relation.user_nom} ${get_user_relation.user_prenom}`
                                                                        : "--"}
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
                                                                                <span
                                                                                    style={{
                                                                                        fontWeight:
                                                                                            "bold",
                                                                                    }}
                                                                                    className="icon-more-horizontal1"
                                                                                ></span>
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
                                                                                            "admin.rubriques.edit",
                                                                                            ID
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
                                                                                        ID,
                                                                                        `${rub_libelle}`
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

                            {rubriques.length === 0 && (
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
            breadcrumbLinks={breadcrumdRubriquesIndex}
        />
    </AppLayout>
);

export default RapportsIndexPage;
