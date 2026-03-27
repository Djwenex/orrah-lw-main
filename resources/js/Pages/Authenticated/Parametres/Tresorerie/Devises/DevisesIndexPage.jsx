import "../../../../../../css/admin/posts/tables.css";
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

const title = "Unités monétaires";
const subTitle = "";
const page = "parametres";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdDevisesIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Trésorerie",
    },
];

const DevisesIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const devises = usePage().props.devises.data;
    const links = usePage().props.devises.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // console.log(links);
        // console.log(devises);
    }, []);

    const closeModal = () => {
        setIsOpen(false);
    };

    const handleShowDeleteCurrencyModal = (
        e,
        itemIdToDelete,
        itemNameToDelete
    ) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteCurrency = (e, deviseId) => {
        e.preventDefault();
        router.delete(route("parametres.tresorerie.devises.delete", deviseId));

        setIsOpen(false);
    };

    const handleRemoveDevise = (e, deviseId) => {
        e.preventDefault();
        router.delete(route("parametres.tresorerie.devises.delete", deviseId));
    };

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":currencyText" currency ?',
                        { currencyText: itemNameToDelete }
                    )}
                    buttonText={t("Delete currency")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteCurrency}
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
                                                placeholder="Rechercher une unité monétaire"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    <Link
                                        href={route(
                                            "parametres.tresorerie.devises.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter une unité monétaire
                                    </Link>
                                </div>
                            </div>

                            {devises.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Désignation</th>
                                                            <th></th>

                                                            <th>
                                                                Code
                                                                (Abbr&eacute;viation)
                                                            </th>
                                                            <th>
                                                                Taux{" "}
                                                                {auth.currentCompanyCurrency.cur_abbreviation}
                                                                {/* {
                                                                    devises.filter(
                                                                        (
                                                                            devise
                                                                        ) =>
                                                                            devise
                                                                                .get_companies_relation[0]
                                                                                ?.pivot
                                                                                .company_currency_default ===
                                                                            1
                                                                    )[0]
                                                                        .cur_abbreviation
                                                                } */}
                                                            </th>
                                                            <th>Symbole</th>
                                                            <th>Position</th>
                                                            <th></th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {devises.map(
                                                            (
                                                                {
                                                                    id,
                                                                    cur_nom,
                                                                    cur_abbreviation,
                                                                    cur_symbole,
                                                                    get_companies_relation,
                                                                    statut,
                                                                },
                                                                index
                                                            ) => {
                                                                return (
                                                                    <tr
                                                                        key={`${id}_${index}`}
                                                                    >
                                                                        <td>
                                                                            <h5>
                                                                                {
                                                                                    cur_nom
                                                                                }
                                                                            </h5>
                                                                        </td>
                                                                        <td>
                                                                            {Boolean(
                                                                                get_companies_relation[0]
                                                                                    .pivot
                                                                                    .company_currency_default
                                                                            ) ? (
                                                                                <span className="cust-badge n-a">
                                                                                    Défaut
                                                                                </span>
                                                                            ) : ""}
                                                                        </td>
                                                                        <td>
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    cur_abbreviation
                                                                                }
                                                                            </span>
                                                                        </td>
                                                                        <td>
                                                                            <span className="cust-badge n-a">
                                                                                {`${
                                                                                    get_companies_relation[0]
                                                                                        .pivot
                                                                                        .taux
                                                                                        ? get_companies_relation[0]
                                                                                              .pivot
                                                                                              .taux +
                                                                                          " " +
                                                                                          auth.currentCompanyCurrency.cur_abbreviation
                                                                                        : "1.00"
                                                                                }
                                                                                `}
                                                                            </span>
                                                                        </td>
                                                                        <td>
                                                                            {get_companies_relation[0]
                                                                                ?.pivot
                                                                                .company_currency_default ===
                                                                            1
                                                                                ? cur_symbole
                                                                                : get_companies_relation[0]
                                                                                      .pivot
                                                                                      .symbole
                                                                                ? get_companies_relation[0]
                                                                                      .pivot
                                                                                      .symbole
                                                                                : ""}
                                                                        </td>
                                                                        <td>
                                                                            {
                                                                                <span className="cust-badge">
                                                                                    {showCurrencyPosition(
                                                                                        get_companies_relation[0]
                                                                                            ?.pivot
                                                                                            .position
                                                                                    )}
                                                                                </span>
                                                                            }
                                                                        </td>
                                                                        <td>
                                                                            {Boolean(
                                                                                get_companies_relation[0]
                                                                                    .pivot
                                                                                    .statut
                                                                            ) ? (
                                                                                <span className="status active__value">
                                                                                    Active
                                                                                </span>
                                                                            ) : (
                                                                                <span className="status inactive__value">
                                                                                    Inactive
                                                                                </span>
                                                                            )}
                                                                        </td>

                                                                        {/* <td>{get_companies_relation[0].pivot.company_currency_default}</td> */}
                                                                        <td className="">
                                                                            <DropdownMenu.Root
                                                                                modal={
                                                                                    false
                                                                                }
                                                                            >
                                                                                <DropdownMenu.Trigger
                                                                                    asChild
                                                                                    disabled={
                                                                                        get_companies_relation[0]
                                                                                            ?.pivot
                                                                                            .company_currency_default ===
                                                                                        1
                                                                                    }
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

                                                                                {/* <DropdownMenu.Portal> */}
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
                                                                                        disabled={
                                                                                            get_companies_relation[0]
                                                                                                ?.pivot
                                                                                                .company_currency_default ===
                                                                                            1
                                                                                        }
                                                                                        className={`DropdownMenuItem`}
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            get_companies_relation[0]
                                                                                                ?.pivot
                                                                                                .company_currency_default ===
                                                                                            1
                                                                                                ? [
                                                                                                      e.preventDefault(),
                                                                                                      alert(
                                                                                                          "Impossible de modifier la devise par defaut"
                                                                                                      ),
                                                                                                  ]
                                                                                                : router.visit(
                                                                                                      route(
                                                                                                          "parametres.tresorerie.devises.edit",
                                                                                                          id
                                                                                                      )
                                                                                                  )
                                                                                        }
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Modifier
                                                                                    </DropdownMenu.Item>

                                                                                    {/* <DropdownMenu.Item className="DropdownMenuItem"
                                                                                    onClick={(e) => handleToggleTaxeStatus(e, id)}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Rendre active
                                                                                </DropdownMenu.Item> */}

                                                                                    <DropdownMenu.Item
                                                                                        className="DropdownMenuItem"
                                                                                        disabled={
                                                                                            get_companies_relation[0]
                                                                                                ?.pivot
                                                                                                .company_currency_default ===
                                                                                            1
                                                                                        }
                                                                                        onClick={(
                                                                                            e
                                                                                        ) =>
                                                                                            get_companies_relation[0]
                                                                                                ?.pivot
                                                                                                .company_currency_default ===
                                                                                            1
                                                                                                ? [
                                                                                                      e.preventDefault(),
                                                                                                      alert(
                                                                                                          "Impossible de supprimer la devise par defaut"
                                                                                                      ),
                                                                                                  ]
                                                                                                : handleShowDeleteCurrencyModal(
                                                                                                      e,
                                                                                                      id,
                                                                                                      `${cur_nom} (${cur_abbreviation})`
                                                                                                  )
                                                                                        }
                                                                                    >
                                                                                        <span className="icon-tag"></span>
                                                                                        Supprimer
                                                                                    </DropdownMenu.Item>
                                                                                </DropdownMenu.Content>
                                                                                {/* </DropdownMenu.Portal> */}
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

                            {devises.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore d'unité monétaire
                                            ajoutée.
                                        </h5>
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

DevisesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdDevisesIndex}
        />
    </SiteLayout>
);

export default DevisesIndexPage;
