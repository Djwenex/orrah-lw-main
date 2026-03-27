import "../../../../../../css/admin/posts/tables.css";
import "../../../../../../css/admin/dropdown-menu/dropdown-menu.css";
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
    handleCloseSubMenu,
    scrollToTop,
} from "@/Helpers/Helpers";

// import { handleConfirmDeleteGroupe } from "@/Helpers/Settings/Comptes/Groupes/GroupHelpers";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import { useLaravelReactI18n } from "laravel-react-i18n";
import GroupeDeleteConfirmModal from "./Partials/GroupeDeleteConfirmModal";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import CustPagination from "@/Components/Pagination/CustPagination";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des taxes";
// const subTitle = "";
// const page = "groupes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdGroupesIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Trésorerie",
    },

    // The latest will be the title page text
];

const TaxesIndexPage = ({ auth }) => {
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    const taxes = usePage().props.taxes.data;
    const links = usePage().props.taxes.links;

    const [isOpen, setIsOpen] = useState(false);

    let [taxeIdToDelete, setTaxeIdToDelete] = useState("");
    let [taxeNameToDelete, setTaxeNameToDelete] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        console.log(route().current());
    }, []);

    const closeModal = () => {
        setIsOpen(false);
        // setCategoryIdToDelete("");
        // setCategoryNameToDelete("");
    };

    const handleShowDeleteTaxeModal = (e, taxeIdToDelete, taxeNameToDelete) => {
        e.preventDefault();
        setTaxeIdToDelete(taxeIdToDelete);
        setTaxeNameToDelete(taxeNameToDelete);
        setIsOpen(true);
    }

    const handleConfirmDeleteTaxe = (e, taxeId) => {
        e.preventDefault();
        router.delete(route('parametres.tresorerie.taxes.delete', taxeId), {
            preserveScroll: true,
            // onSuccess: () => {
            // }
        });
        setIsOpen(false);

    }

    const handleToggleTaxeStatus = (e, taxeId) => {
        e.preventDefault();
        router.visit(route("parametres.tresorerie.taxes.toggle-status", taxeId), {
            preserveScroll: true,
        });
        // setIsOpen(false);
    };

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t("Are you sure you want to delete the :taxeText% tax ?", {taxeText: taxeNameToDelete})}
                    // paragraph={""}
                    buttonText={t("Delete tax")}
                    itemIdToDelete={taxeIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteTaxe}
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
                                                type="text"
                                                placeholder="Rechercher taxe"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route(
                                            "parametres.tresorerie.taxes.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Ajouter une taxe
                                    </Link>
                                </div>
                            </div>

                            {taxes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Pourcentage</th>
                                                            <th className="text-align-left">
                                                                Statut
                                                            </th>
                                                            <th></th>
                                                            {/* <th></th> */}
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {taxes.map(
                                                            (
                                                                {
                                                                    id,
                                                                    pourcentage,
                                                                    statut,
                                                                    // get_accounts_relation_count,
                                                                },
                                                                index
                                                            ) => (
                                                                <tr
                                                                    key={`${id}_${index}`}
                                                                >
                                                                    <td>
                                                                        <h5>
                                                                            {
                                                                                pourcentage
                                                                            }
                                                                        </h5>
                                                                    </td>
                                                                    {/* <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                get_accounts_relation_count
                                                                            }
                                                                        </span>
                                                                    </td> */}
                                                                    <td className="text-align-left">
                                                                        {statut ? (
                                                                            <span className="status active__value">
                                                                                Active
                                                                            </span>
                                                                        ) : (
                                                                            <span className="status inactive__value">
                                                                                Inactive
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        <DropdownMenu.Root modal={false}>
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
                                                                                    className={`DropdownMenuItem`}
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "parametres.tresorerie.taxes.edit",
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

                                                                                {/* <DropdownMenu.Item className="DropdownMenuItem"
                                                                                    onClick={(e) => handleToggleTaxeStatus(e, id)}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Rendre active
                                                                                </DropdownMenu.Item> */}

                                                                                <DropdownMenu.Item className="DropdownMenuItem"
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowDeleteTaxeModal(
                                                                                            e,
                                                                                            id,
                                                                                            pourcentage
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

                            {taxes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de taxes ajoutées.</h5>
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

TaxesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesIndex}
        />
    </SiteLayout>
);

export default TaxesIndexPage;
