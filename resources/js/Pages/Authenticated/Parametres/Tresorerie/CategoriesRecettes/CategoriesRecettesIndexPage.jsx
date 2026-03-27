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


import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import { useLaravelReactI18n } from "laravel-react-i18n";
import GroupeDeleteConfirmModal from "./Partials/GroupeDeleteConfirmModal";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des categories des recettes";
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
        text: "Trésorerie",
    },

    // The latest will be the title page text
];

const CategoriesRecettesIndexPage = ({ auth }) => {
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
    const categoriesRecettes = usePage().props.categoriesRecettes.data;
    const links = usePage().props.categoriesRecettes.links;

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
                                                placeholder="Rechercher catégorie des recettes"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route(
                                            "parametres.tresorerie.recettes.categories.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Ajouter une catégorie des recettes
                                    </Link>
                                </div>
                            </div>

                            {categoriesRecettes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>
                                                                Désignation
                                                            </th>
                                                            <th>Description</th>

                                                            {/* <th>Comptes</th> */}
                                                            <th>Statut</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {categoriesRecettes.map(
                                                            (
                                                                {
                                                                    id,
                                                                    cat_rec_designation,
                                                                    cat_rec_description,
                                                                    cat_rec_statut,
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
                                                                                cat_rec_designation
                                                                            }
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            cat_rec_description
                                                                        }
                                                                    </td>
                                                                    {/* <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                get_accounts_relation_count
                                                                            }
                                                                        </span>
                                                                    </td> */}
                                                                    <td>
                                                                        {cat_rec_statut ? (
                                                                            <span className="status active__value">
                                                                                Active
                                                                            </span>
                                                                        ) : (
                                                                            <span className="status inactive__value">
                                                                                Inactive
                                                                            </span>
                                                                        )}
                                                                    </td>

                                                                    <td className="">
                                                                        <Dropdown
                                                                            as={
                                                                                ButtonGroup
                                                                            }
                                                                            align={
                                                                                "end"
                                                                            }
                                                                            className="cust-dropdown"
                                                                            autoClose={
                                                                                true
                                                                            }
                                                                        >
                                                                            <Dropdown.Toggle
                                                                                id="dropdown-autoclose-true"
                                                                                className="cust-dropdown-toggle"
                                                                            >
                                                                                <span className="cust-icon-dot">
                                                                                    ...
                                                                                </span>
                                                                            </Dropdown.Toggle>
                                                                            <Dropdown.Menu className="super-colors cust-dropdown-menu">
                                                                                {/* <Link
                                                                                className="dropdown-item"
                                                                                // eventKey="1"
                                                                                href={route(
                                                                                    "parametres.comptes.groupes.show",
                                                                                    id
                                                                                )}
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Consulter
                                                                            </Link> */}
                                                                                <Link
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        'parametres.tresorerie.recettes.categories.edit',
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Modifier
                                                                                </Link>
                                                                                <Link
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowDeleteGroupeModal(
                                                                                            e,
                                                                                            id,
                                                                                            groupe_nom
                                                                                        )
                                                                                    }
                                                                                    className="dropdown-item"
                                                                                    as="button"
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Supprimer
                                                                                </Link>
                                                                            </Dropdown.Menu>
                                                                        </Dropdown>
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

                            {categoriesRecettes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de catégories des recettes ajoutées.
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

CategoriesRecettesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdGroupesIndex}
        />
    </SiteLayout>
);

export default CategoriesRecettesIndexPage;
