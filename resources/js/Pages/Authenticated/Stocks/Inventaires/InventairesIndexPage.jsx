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
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    capitalize,
    screenLoaderFadeOutAnimation,
    showCurrencyPosition,
} from "@/Helpers/Helpers";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";
import { useLaravelReactI18n } from "laravel-react-i18n";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
// import CustomPagination from "@/Components/Pagination/CustomPagination";
// import Pagination from "@/Components/Pagination/Pagination";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Inventaires";
const subTitle = "";
// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdInventairesIndex = [
    {
        text: "Stocks",
    },
];

const InventairesIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const inventaires = usePage().props.inventaires.data;
    const links = usePage().props.inventaires.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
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

    const handleConfirmDeleteItem = (e, inventoryId) => {
        e.preventDefault();
        router.delete(route("stocks.inventaires.delete", inventoryId));

        setIsOpen(false);
    };

    const options = {
        weekday: "long",
        year: "numeric",
        month: "short",
        day: "numeric",
    };

    // options.timeZone = auth.user.get_preferences_relation.get_timezone_relation.name;
    // options.timeZoneName = "short";

    return (
        <>
            <Head title={`${title} - ${auth.currentCompany.comp_nom}`} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":inventoryText" inventory ?',
                        { inventoryText: itemNameToDelete }
                    )}
                    buttonText={t("Delete inventory")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
                    onCloseModal={closeModal}
                />
            )}

            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none mb-0">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>
                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un inventaire"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    <Link
                                        href={route(
                                            "stocks.inventaires.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Créer un inventaire
                                    </Link>
                                </div>
                            </div>

                            {inventaires.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Titre</th>
                                                            <th>Entrepots</th>

                                                            <th>Date</th>
                                                            <th>Notes</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {inventaires.map(
                                                            (
                                                                {
                                                                    id,
                                                                    inv_titre,
                                                                    inv_date,
                                                                    inv_notes,
                                                                    get_entrepots_relation,
                                                                    created_at,
                                                                    updated_at,
                                                                },
                                                                index
                                                            ) => {
                                                                return (
                                                                    <tr
                                                                        key={`${id}_${index}`}
                                                                    >
                                                                        <td>
                                                                            <h5>
                                                                                <Link
                                                                                    href={route(
                                                                                        "stocks.inventaires.show",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    {
                                                                                        inv_titre
                                                                                    }
                                                                                </Link>
                                                                            </h5>
                                                                        </td>
                                                                        <td>
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    get_entrepots_relation?.entrepot_designation
                                                                                }
                                                                            </span>
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                // capitalize(
                                                                                new Date(
                                                                                    inv_date
                                                                                ).toLocaleDateString(
                                                                                    "fr",
                                                                                    options
                                                                                )
                                                                                // )
                                                                                // new Date(inv_date).toUTCString()

                                                                                // new Intl.DateTimeFormat('en-GB', {
                                                                                //     dateStyle: 'full',
                                                                                //     timeStyle: 'long',
                                                                                //     timeZone: auth.user.get_preferences_relation.get_timezone_relation.name,
                                                                                //   }).format(new Date(inv_date).toDateString())
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                inv_notes
                                                                            }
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
                                                                                        <span className="cust-icon-dot">
                                                                                            ...
                                                                                        </span>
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
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            router.visit(
                                                                                                route(
                                                                                                    "stocks.inventaires.show",
                                                                                                    id
                                                                                                )
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Consulter
                                                                                    </DropdownMenu.Item>
                                                                                    <DropdownMenu.Item
                                                                                        // disabled={
                                                                                        //     get_companies_relation[0]
                                                                                        //         ?.pivot
                                                                                        //         .company_currency_default ===
                                                                                        //     1
                                                                                        // }
                                                                                        className={`DropdownMenuItem`}
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            router.visit(
                                                                                                route(
                                                                                                    "stocks.inventaires.edit",
                                                                                                    id
                                                                                                )
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Modifier
                                                                                    </DropdownMenu.Item>

                                                                                    <DropdownMenu.Item
                                                                                        className="DropdownMenuItem"
                                                                                        // disabled={
                                                                                        //     get_companies_relation[0]
                                                                                        //         ?.pivot
                                                                                        //         .company_currency_default ===
                                                                                        //     1
                                                                                        // }
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            handleShowDeleteItemModal(
                                                                                                e,
                                                                                                id,
                                                                                                `${inv_titre}`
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
                                                                );
                                                            }
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>
                                        </div>
                                    </div>
                                    {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                {/* {links.length > 3 && links.map(({url, label, active}, index) => {
                                                return <Link disabled={active} key={index} href={url}>{label}</Link>
                                            })} */}
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {inventaires.length === 0 && (
                                <div className="cust-card-body cust-shadow cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'inventaires créés.</h5>
                                    </div>
                                </div>
                            )}

                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

InventairesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInventairesIndex}
        />
    </SiteLayout>
);

export default InventairesIndexPage;
