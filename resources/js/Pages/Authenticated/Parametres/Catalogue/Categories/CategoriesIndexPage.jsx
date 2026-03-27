import "../../../../../../css/admin/posts/tables.css";
import "../../../../../../css/admin/modal/modal.css";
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
import { screenLoaderFadeOutAnimation, handleCloseSubMenu, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";

// import * as RadioGroup from '@radix-ui/react-radio-group';

import CustPagination from "@/Components/Pagination/CustPagination";
import CategoryDeleteConfirmModal from "./Partials/CategoryDeleteConfirmModal";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des catégories d'article";
const subTitle = "";
const page = "categories";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdCatIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },

    // The latest will be the title page text
];

const CategoriesIndexPage = ({ auth }) => {
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const categories = usePage().props.categories.data;
    const links = usePage().props.categories.links;

    const [isOpen, setIsOpen] = useState(false);

    let [categoryIdToDelete, setCategoryIdToDelete] = useState("");
    let [categoryNameToDelete, setCategoryNameToDelete] = useState("");

    const closeModal = () => {
        setIsOpen(false);
        setCategoryIdToDelete("");
        setCategoryNameToDelete("");
    };


    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        // console.log(categories, links);
    }, []);

    // useEffect(() => {
    //     console.log(isOpen);
    // }, [isOpen]);



    const handleDeleteCategorie = (e, categorieId) => {
        e.preventDefault();
        router.delete(route('parametres.catalogue.categories.destroy', categorieId), {
            preserveScroll: true
        });
    }

    const handleShowDeleteCategorieModal = (e, categoryName, categorieId) => {
        e.preventDefault();
        setCategoryIdToDelete(categorieId);
        setCategoryNameToDelete(categoryName);
        setIsOpen(true);
        // router.delete(route('produits.categories.destroy', categorieId));
    }


    const handleConfirmDeleteCategorie = (e, categorieId) => {
        e.preventDefault();
        router.delete(route('parametres.catalogue.categories.destroy', categorieId), {
            preserveScroll: true
        });
        setIsOpen(false);
    }

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <CategoryDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    categoryNameToDelete={categoryNameToDelete}
                    categoryIdToDelete={categoryIdToDelete}
                    onHandleConfirmDeleteCategorie={
                        handleConfirmDeleteCategorie
                    }
                    onCloseModal={closeModal}
                />
            )}
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                {/* <div className="col-lg-12">
                                    <h4>Informations de compte</h4>
                                    <p style={{ marginBottom: "0" }}>
                                        Mettre &agrave; jour vos informations de
                                        profil et votre adresse mail
                                    </p>
                                </div> */}
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher une catégorie de produit"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route(
                                            "parametres.catalogue.categories.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter une catégorie
                                    </Link>
                                </div>
                            </div>

                            {categories.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Nom</th>
                                                            <th>Description</th>
                                                            <th>
                                                                Cat&eacute;gorie
                                                                parente
                                                            </th>
                                                            <th>Statut</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {categories.map(
                                                            (
                                                                {
                                                                    id,
                                                                    cat_libelle,
                                                                    cat_description,
                                                                    cat_statut,
                                                                    get_relation_parent_cat,
                                                                },
                                                                // c,
                                                                index
                                                            ) => (
                                                                <tr key={index}>
                                                                    <td>
                                                                        <h5>
                                                                            <Link
                                                                                href={route(
                                                                                    "parametres.catalogue.categories.show",
                                                                                    id
                                                                                )}
                                                                            >
                                                                                {
                                                                                    cat_libelle
                                                                                }
                                                                            </Link>
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            cat_description
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {get_relation_parent_cat ? (
                                                                            <span className="cust-badge c-fw-700">
                                                                                {
                                                                                    get_relation_parent_cat.cat_libelle
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {cat_statut ===
                                                                        1 ? (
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
                                                                                        "parametres.catalogue.categories.show",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </Link> */}
                                                                                <Link
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "parametres.catalogue.categories.edit",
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
                                                                                        // setIsOpen(
                                                                                        //     true
                                                                                        // );
                                                                                        // e.preventDefault();
                                                                                        handleShowDeleteCategorieModal(
                                                                                            e,
                                                                                            cat_libelle,
                                                                                            id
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

                            {categories.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de categorie de produit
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

CategoriesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdCatIndex} />
    </SiteLayout>
);

export default CategoriesIndexPage;
