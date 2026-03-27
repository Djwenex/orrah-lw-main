import "../../../../../css/admin/posts/tables.css";
import Layout from "@/Layouts/Layout";
import AuthenticatedLayoutUpd from "@/Layouts/AuthenticatedLayoutUpd";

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
import { screenLoaderFadeOutAnimation, handleCloseSubMenu, scrollToTop, showWidthMode } from "@/Helpers/Helpers";
// import {FadeOutAnimation} from "../Utils";
// import NoProductAlert from "./Partials/NoProductAlert";

import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";

import { useLaravelReactI18n } from "laravel-react-i18n";
import ArticleDeleteConfirmModal from "./Partials/ArticleDeleteConfirmModal";
import Container from "@/Components/Main/Container";

const title = "Articles";
const subTitle = "";
const page = "articles";

const NoProductAlert = lazy(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(import("./Partials/NoProductAlert"));
        }, 500);
    });
});

const breadcrumdProduits = [
    {
        text: "Catalogue",
    },
];

const ArticlesIndexPage = ({ auth, modeLargeur = "" }) => {
    // const [produits, setProduits] = useState([]);
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const articles = usePage().props.articles.data;
    const links = usePage().props.articles.links;

    const [isOpen, setIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");
    let [itemTypeToDelete, setItemTypeToDelete] = useState("");

    const closeModal = () => {
        setIsOpen(false);
        setItemIdToDelete("");
        setItemNameToDelete("");
    };

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();

        // console.log(articles);
        scrollToTop();
    }, []);

    const handleDeleteArticle = (e, articleId) => {
        e.preventDefault();
        router.delete(route('catalogue.articles.destroy', articleId));
    }

    const handleShowDeleteArticleModal = (e, itemId, itemName, itemType) => {
        e.preventDefault();
        setItemIdToDelete(itemId);
        setItemNameToDelete(itemName);
        setItemTypeToDelete(itemType);
        setIsOpen(true);
    }

    const handleConfirmDeleteArticle = (e, articleId) => {
        e.preventDefault();
        router.delete(route('catalogue.articles.destroy', articleId), {
            preserveScroll: true
        });
        setIsOpen(false);
    }

    return (
        <>
            <Head title={title} />
            {isOpen && (
                <ArticleDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    itemNameToDelete={itemNameToDelete}
                    itemIdToDelete={itemIdToDelete}
                    itemType={itemTypeToDelete}
                    onHandleConfirmDeleteItem={handleConfirmDeleteArticle}
                    onCloseModal={closeModal}
                />
            )}

            <section className="main__info">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>
                                <div className="recherche__ctn">
                                    {/* {modeLargeur} */}

                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un article"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route(
                                            "catalogue.articles.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un article
                                    </Link>
                                </div>
                            </div>
                            {articles.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            {/* table */}
                                            {/* <div className="table"></div> */}
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Désignation</th>
                                                            <th>Type</th>
                                                            <th>Référence</th>
                                                            <th>Brand</th>
                                                            <th>SKU</th>
                                                            <th>U/M</th>
                                                            <th>Categorie</th>
                                                            {/* <th>Type</th> */}
                                                            <th className="text-align-right">
                                                                Prix a. (
                                                                {
                                                                    auth
                                                                        .defaultCompanyCurrency
                                                                        .cur_abbreviation
                                                                }
                                                                )
                                                            </th>
                                                            <th className="text-align-right">
                                                                Prix v. (
                                                                {
                                                                    auth
                                                                        .defaultCompanyCurrency
                                                                        .cur_abbreviation
                                                                }
                                                                )
                                                            </th>
                                                            {/* <th>Statut</th> */}
                                                            {/* <th>Email</th> */}
                                                            {/* <th>Adresse</th> */}
                                                            <th>Qté</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {articles.map(
                                                            (item, index) => (
                                                                <tr
                                                                    key={`${item.id}_${index}`}
                                                                >
                                                                    <td className="name__pic__col">
                                                                        <span
                                                                            href="#"
                                                                            className="name__ctn align-items-center"
                                                                        >
                                                                            <span className="img__ctn">
                                                                                {/* <span className="icon-avatar"></span> */}
                                                                            </span>
                                                                            <span className="text__ctn">
                                                                                <h5>
                                                                                    <Link
                                                                                        preserveScroll
                                                                                        href={route(
                                                                                            "catalogue.articles.show",
                                                                                            item.id
                                                                                        )}
                                                                                    >
                                                                                        {
                                                                                            item.item_designation
                                                                                        }{" "}
                                                                                        {/* {item.get_mesure_relation && (
                                                                                        <span
                                                                                            className="badge"
                                                                                            style={{
                                                                                                marginLeft:
                                                                                                    "7px",
                                                                                            }}
                                                                                        >
                                                                                            {
                                                                                                item.item_mesure
                                                                                            }{" "}
                                                                                            {
                                                                                                item
                                                                                                    .get_mesure_relation
                                                                                                    .mesure_short
                                                                                            }
                                                                                        </span>
                                                                                    )} */}
                                                                                    </Link>
                                                                                </h5>
                                                                            </span>
                                                                        </span>
                                                                    </td>

                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {item.item_type ===
                                                                            "produit"
                                                                                ? t(
                                                                                      "Product"
                                                                                  )
                                                                                : t(
                                                                                      "Service"
                                                                                  )}
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        {item.item_code ==
                                                                        undefined ? (
                                                                            <span className="cust-badge n-a">
                                                                                N/A
                                                                            </span>
                                                                        ) : (
                                                                            item.item_code
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {item.get_brand_relation ? (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    item
                                                                                        .get_brand_relation
                                                                                        .brand_nom
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>

                                                                    <td>
                                                                        {item.item_sku ==
                                                                        undefined ? (
                                                                            <span className="cust-badge n-a">
                                                                                N/A
                                                                            </span>
                                                                        ) : (
                                                                            item.item_sku
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {item.get_mesure_relation ? (
                                                                            <span className="cust-badge">
                                                                                {`${parseFloat(
                                                                                    item.item_mesure
                                                                                )} ${
                                                                                    item
                                                                                        .get_mesure_relation
                                                                                        .mesure_short
                                                                                }`}
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>
                                                                    <td
                                                                        className={`col__categories ${
                                                                            item
                                                                                .get_categories_relation
                                                                                .length >
                                                                                2 &&
                                                                            " d-flex flex-wrap"
                                                                        }`}
                                                                    >
                                                                        {item
                                                                            .get_categories_relation
                                                                            .length >
                                                                        0
                                                                            ? item.get_categories_relation.map(
                                                                                  (
                                                                                      cat
                                                                                  ) => (
                                                                                      <span
                                                                                          key={`${cat.id}`}
                                                                                          className="cust-badge"
                                                                                      >
                                                                                          {
                                                                                              cat.cat_libelle
                                                                                          }
                                                                                      </span>
                                                                                  )
                                                                              )
                                                                            : "--"}
                                                                    </td>
                                                                    {/* <td>
                                                                        {item.get_type_relation ? (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    item
                                                                                        .get_type_relation
                                                                                        .type_nom
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            <span className="cust-badge n-a">
                                                                                N/A
                                                                            </span>
                                                                        )}
                                                                    </td> */}

                                                                    <td className="product__cost text-align-right">
                                                                        {
                                                                            item.item_prix_achat
                                                                        }
                                                                    </td>
                                                                    <td className="product__cost text-align-right">
                                                                        {
                                                                            item.item_prix_vente
                                                                        }
                                                                    </td>

                                                                    <td>
                                                                        {item.item_type ===
                                                                        "service" ? (
                                                                            "--"
                                                                        ) : item.item_stocked ? (
                                                                            <span className="cust-badge">
                                                                                {item
                                                                                    .get_stocks_relation
                                                                                    .stock_qte
                                                                                    ? item
                                                                                          .get_stocks_relation
                                                                                          .stock_qte
                                                                                    : "0"}
                                                                            </span>
                                                                        ) : (
                                                                            "--"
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
                                                                        >
                                                                            <Dropdown.Toggle
                                                                                id="dropdown-custom-1"
                                                                                className="cust-dropdown-toggle"
                                                                            >
                                                                                <span className="cust-icon-dot">
                                                                                    ...
                                                                                </span>
                                                                                {/* <span className="icon-plus"></span> */}
                                                                            </Dropdown.Toggle>
                                                                            <Dropdown.Menu className="super-colors cust-dropdown-menu">
                                                                                <Link
                                                                                    preserveScroll
                                                                                    className="dropdown-item"
                                                                                    // eventKey="1"
                                                                                    href={route(
                                                                                        "catalogue.articles.show",
                                                                                        item.id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </Link>
                                                                                <Link
                                                                                    preserveScroll
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "catalogue.articles.edit",
                                                                                        item.id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Modifier
                                                                                </Link>
                                                                                <Link
                                                                                    preserveScroll
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowDeleteArticleModal(
                                                                                            e,
                                                                                            item.id,
                                                                                            item.item_designation,
                                                                                            item.item_type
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

                            {articles.length === 0 && (
                                <div className="cust-card-body cust-shadow cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'articles ajoutés.</h5>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

ArticlesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdProduits} />
    </SiteLayout>
);

export default ArticlesIndexPage;
