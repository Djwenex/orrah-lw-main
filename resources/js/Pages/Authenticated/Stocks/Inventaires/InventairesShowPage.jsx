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
    {
        text: "Inventaires",
        link: "stocks.inventaires.index",
    },
];

const InventairesShowPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const inventaire = usePage().props.inventaire;
    // const links = usePage().props.inventaires.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        console.log(inventaire);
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

            {/* {isOpen && (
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
            )} */}

            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none mb-0">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>
                                {/* <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un inventaire"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div> */}
                                <h5
                                    style={{
                                        margin: "0",
                                        // fontWeight: "450",
                                        color: "var(--color-txt)",
                                    }}
                                >
                                    {/* {t("Preferences")} */}
                                    {`${inventaire.inv_titre} - ${
                                        inventaire.get_entrepots_relation
                                            .entrepot_designation
                                    } - ${new Date(
                                        inventaire.inv_date
                                    ).toLocaleDateString("fr", options)}`}
                                </h5>
                            </div>

                            <>
                                <div className="cust-card-body cust-shadow">
                                    <div className="col-lg-12 p-0-forced">
                                        <div className="table-responsive">
                                            <table className="table">
                                                <thead>
                                                    <tr>
                                                        <th>Ref</th>
                                                        <th>Designation</th>
                                                        <th>Stock calculé</th>
                                                        <th>Stock réel</th>
                                                        <th>Delta</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {inventaire.get_entrepots_relation.get_articles_relation
                                                        .filter(
                                                            (item) =>
                                                                item.item_stocked ===
                                                                1
                                                        )
                                                        .map(
                                                            (
                                                                // {
                                                                //     id,
                                                                //     inv_titre,
                                                                //     inv_date,
                                                                //     inv_notes,
                                                                //     get_entrepots_relation,
                                                                //     created_at,
                                                                //     updated_at,
                                                                // },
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
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                inv_notes
                                                                            }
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
                                {/* {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">

                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )} */}
                            </>

                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

InventairesShowPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdInventairesIndex}
        />
    </SiteLayout>
);

export default InventairesShowPage;
