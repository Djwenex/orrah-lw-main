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
import { screenLoaderFadeOutAnimation, handleCloseSubMenu } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des types de produit";
const subTitle = "";
const page = "types";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdTypesIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },
    // {
    //     "text" : "Catégories",
    //     "link" : "produits.categories.index"
    // },

    // The latest will be the title page text
];

const TypesIndexPage = ({ auth }) => {
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const typesTest = usePage().props.typesTest;
    const types = usePage().props.types.data;
    const links = usePage().props.types.links;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        console.log("From TypesTest: ", typesTest);
    }, []);


    const handleDeleteType = (e, TypeId) => {
        e.preventDefault();
        router.delete(route('parametres.catalogue.types.destroy', TypeId));
    }


    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header">
                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un type de produit"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("parametres.catalogue.types.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un type
                                    </Link>
                                </div>
                            </div>

                            {types.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Nom</th>
                                                        <th>Description</th>
                                                        <th>Statut</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {types.map(
                                                        (type, index) => (
                                                            <tr key={index}>
                                                                <td>
                                                                    <h5>
                                                                        {
                                                                            type.type_nom
                                                                        }
                                                                    </h5>
                                                                </td>
                                                                <td>
                                                                    {
                                                                        type.type_description
                                                                    }
                                                                </td>
                                                                <td>
                                                                    {Boolean(
                                                                        type.type_statut
                                                                    ) ? (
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
                                                                                className="dropdown-item"
                                                                                // eventKey="1"
                                                                                href={route(
                                                                                    "parametres.catalogue.types.show",
                                                                                    type.id
                                                                                )}
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Consulter
                                                                            </Link>
                                                                            <Link
                                                                                className="dropdown-item"
                                                                                href={route(
                                                                                    "parametres.catalogue.types.edit",
                                                                                    type.id
                                                                                )}
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Modifier
                                                                            </Link>
                                                                            <Link
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    handleDeleteType(
                                                                                        e,
                                                                                        type.id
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

                            {types.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de type de produit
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

TypesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdTypesIndex} />
    </SiteLayout>
);

export default TypesIndexPage;
