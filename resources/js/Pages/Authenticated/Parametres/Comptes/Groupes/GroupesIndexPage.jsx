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
    handleCloseSubMenu,
    scrollToTop,
} from "@/Helpers/Helpers";

// import { handleConfirmDeleteGroupe } from "@/Helpers/Settings/Comptes/Groupes/GroupHelpers";


import CustPagination from "@/Components/Pagination/CustPagination";
import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useLaravelReactI18n } from "laravel-react-i18n";
import GroupeDeleteConfirmModal from "./Partials/GroupeDeleteConfirmModal";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des groupes de compte";
const subTitle = "";
const page = "groupes";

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
        text: "Accounts",
    },

    // The latest will be the title page text
];

const GroupesIndexPage = ({ auth }) => {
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
    const groupes = usePage().props.groupes.data;
    const links = usePage().props.groupes.links;

    const [isOpen, setIsOpen] = useState(false);

    let [groupeIdToDelete, setGroupeIdToDelete] = useState("");
    let [groupeNameToDelete, setGroupeNameToDelete] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        // console.log(devises);
    }, []);



    const closeModal = () => {
        setIsOpen(false);
        // setCategoryIdToDelete("");
        // setCategoryNameToDelete("");
    };

    const handleShowDeleteGroupeModal = (e, groupeIdToDelete, groupeNameToDelete) => {
        e.preventDefault();
        setGroupeIdToDelete(groupeIdToDelete);
        setGroupeNameToDelete(groupeNameToDelete);
        setIsOpen(true);
    }

    const handleConfirmDeleteGroupe = (e, groupeId) => {
        e.preventDefault();
        router.delete(route('parametres.comptes.groupes.destroy', groupeId), {
            preserveScroll: true
        });

        setIsOpen(false);
    }

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <GroupeDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    groupeNameToDelete={groupeNameToDelete}
                    groupeIdToDelete={groupeIdToDelete}
                    onHandleConfirmDeleteGroupe={handleConfirmDeleteGroupe}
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
                                                placeholder="Rechercher un groupe"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route(
                                            "parametres.comptes.groupes.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Ajouter un groupe
                                    </Link>
                                </div>
                            </div>

                            {groupes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>
                                                                Nom de groupe
                                                            </th>
                                                            <th>Description</th>

                                                            <th>Comptes</th>
                                                            <th>Statut</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {groupes.map(
                                                            (
                                                                {
                                                                    id,
                                                                    groupe_nom,
                                                                    groupe_description,
                                                                    groupe_statut,
                                                                    get_accounts_relation_count,
                                                                },
                                                                index
                                                            ) => (
                                                                <tr
                                                                    key={`${id}_${index}`}
                                                                >
                                                                    <td>
                                                                        <h5>
                                                                            {
                                                                                groupe_nom
                                                                            }
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            groupe_description
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                get_accounts_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        {groupe_statut ? (
                                                                            <span className="status active__value">
                                                                                Actif
                                                                            </span>
                                                                        ) : (
                                                                            <span className="status inactive__value">
                                                                                Inactif
                                                                            </span>
                                                                        )}
                                                                    </td>

                                                                    <td className="">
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
                                                                                    className="DropdownMenuItem"
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "parametres.comptes.groupes.edit",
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

                                                                                {/* <DropdownMenu.Item className="DropdownMenuItem">
                                                                                    <span className="icon-tag"></span>
                                                                                    Rendre actif
                                                                                </DropdownMenu.Item> */}

                                                                                <DropdownMenu.Item className="DropdownMenuItem"
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowDeleteGroupeModal(
                                                                                            e,
                                                                                            id,
                                                                                            groupe_nom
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

                            {groupes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de groupe de compte
                                            ajouté.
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

GroupesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesIndex}
        />
    </SiteLayout>
);

export default GroupesIndexPage;
