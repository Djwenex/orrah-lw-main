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

const breadcrumdRapportsShow = [
    {
        text: "Rapports",
        link: "rapports.index",
    },
    // The latest will be the title page text
];

const RapportsShowPage = ({ auth, rapport, infractions }) => {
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

    // const rapports = usePage().props.rapports.data;
    // const links = usePage().props.rapports.links;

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

    const handleConfirmDeleteItem = (e, rapportId) => {
        e.preventDefault();
        router.delete(route("rapports.destroy", rapportId));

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
                            <div className="cust-card-body cust-shadow">
                                <div className="col-lg-12 p-0-forced">
                                    <table className="table table-responsive">
                                        <thead>
                                            <tr>
                                                <th>Infractions</th>
                                                {/* <th>Officiers</th> */}
                                                {/* <th>Statut</th> */}
                                                {/* <th>Date ajout</th> */}
                                                <th>Quantité</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {infractions.map(
                                                (
                                                    {
                                                        vio_nom,
                                                        get_plaintes_relation_count,
                                                    },
                                                    index
                                                ) => (
                                                    <tr
                                                        key={`${"vio"}_${index}`}
                                                    >
                                                        <td>
                                                            <h5
                                                                style={{
                                                                    opacity:
                                                                        get_plaintes_relation_count ===
                                                                        0
                                                                            ? ".5"
                                                                            : "1",
                                                                }}
                                                            >
                                                                {vio_nom}
                                                            </h5>
                                                        </td>
                                                        <td>
                                                            <span
                                                                className={`cust-badge ${
                                                                    get_plaintes_relation_count ===
                                                                    0
                                                                        ? "n-a"
                                                                        : ""
                                                                }`}
                                                            >
                                                                {
                                                                    get_plaintes_relation_count
                                                                }
                                                            </span>
                                                        </td>
                                                    </tr>
                                                )
                                            )}
                                            <tr>
                                                <td>
                                                    <h4
                                                        style={{
                                                            fontSize: "1.1em",
                                                            fontWeight:
                                                                "bold !important",
                                                        }}
                                                    >
                                                        {"Total de cas"}
                                                    </h4>
                                                </td>
                                                <td>
                                                    <span className="cust-badge c-fw-700">
                                                        {/* {"10"} */}
                                                        {infractions.reduce(
                                                            (acc, curr) => {
                                                                return (
                                                                    acc +
                                                                    curr.get_plaintes_relation_count
                                                                );
                                                            },
                                                            0
                                                        )}
                                                    </span>
                                                </td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            {/* {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )} */}

                            {/* {rapports.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de rapports créés.</h5>
                                    </div>
                                </div>
                            )} */}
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

RapportsShowPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdRapportsShow}
        />
    </AppLayout>
);

export default RapportsShowPage;
