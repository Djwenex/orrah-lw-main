import "../../../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleCloseSubMenu, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des marques de produit";
const subTitle = "";
const page = "brand";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdBrandsIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    }

    // The latest will be the title page text

];

const BrandsIndexPage = ({ auth }) => {
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const brands = usePage().props.brands.data;
    const links = usePage().props.brands.links;
    const current_page = usePage().props.brands.current_page;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
        // console.log(brands);

        // window.scrollTo({
        //     top: 0,
        //     left: 0,
        //     behavior: "smooth"
        // });
        // window.scrollTo(0, 0);
    }, []);

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: "smooth"
        });
        console.log(current_page);
    }, [current_page]);

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header p-sticky for-p-sticky-head">
                                <span className="rounded__design__left_head"></span>
                                <span className="rounded__design__right_head"></span>
                                {/* <div className="col-lg-12">
                                    <h4>Informations de compte</h4>
                                    <p style={{ marginBottom: "0" }}>
                                        Mettre &agrave; jour vos informations de
                                        profil et votre adresse mail
                                    </p>
                                </div> */}

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher une marque de produit"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route("parametres.catalogue.brands.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter une marque
                                    </Link>
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {brands.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Nom</th>
                                                        <th>Description</th>
                                                        {/* <th>Entrep&ocirc;t</th> */}
                                                        <th>Statut</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {brands.map(
                                                        (brand, index) => (
                                                            <tr key={index}>
                                                                <td>
                                                                    <span
                                                                        href="#"
                                                                        className="name__ctn align-items-center"
                                                                    >
                                                                        <span className="img__ctn">
                                                                            {/* <span className="icon-avatar"></span> */}
                                                                        </span>
                                                                        <span className="text__ctn">
                                                                            <h5>
                                                                                {
                                                                                    brand.brand_nom
                                                                                }
                                                                            </h5>
                                                                        </span>
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    {
                                                                        brand.brand_description
                                                                    }
                                                                </td>
                                                                <td>
                                                                    {brand.brand_statut ===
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
                                                                                eventKey="1"
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Consulter
                                                                            </Link>
                                                                            <Dropdown.Item eventKey="2">
                                                                                <span className="icon-tag"></span>
                                                                                Modifier
                                                                            </Dropdown.Item>
                                                                            <Dropdown.Item
                                                                                eventKey="3"
                                                                                active
                                                                            >
                                                                                <span className="icon-tag"></span>
                                                                                Supprimer
                                                                            </Dropdown.Item>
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
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}
                            {/* )} */}

                            {brands.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>
                                            Pas encore de marque de produit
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

BrandsIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdBrandsIndex} />
    </SiteLayout>
);

export default BrandsIndexPage;
