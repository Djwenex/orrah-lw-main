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
import { screenLoaderFadeOutAnimation, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Unités de mesure";
const subTitle = "";
const page = "mesures";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdMesuresIndex = [
    {
        text: "Réglages",
    },
    {
        text: "Catalogue",
    },
];

const UnitesMesureIndexPage = ({ auth }) => {
    const mesures = usePage().props.mesures.data;
    const links = usePage().props.mesures.links;
    // const {
    //     data, links
    //   } = devises;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
        // console.log(devises);
    }, []);

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header">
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
                                                placeholder="Rechercher une unité de mesure"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("parametres.catalogue.mesures.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter une unité de mesure
                                    </Link>
                                </div>
                            </div>

                            {mesures.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Nom</th>
                                                            <th>
                                                                Abbr&eacute;viation
                                                            </th>
                                                            {/* <th>
                                                                Entrep&ocirc;t
                                                            </th> */}
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {mesures.map(
                                                            (mesure, index) => (
                                                                <tr key={index}>
                                                                    <td>
                                                                        <h5>
                                                                            {
                                                                                mesure.mesure_nom
                                                                            }
                                                                        </h5>
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {
                                                                                mesure.mesure_short
                                                                            }
                                                                        </span>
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

                            {mesures.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0-forced">
                                        <h5>
                                            Pas encore d'unité de mesure ajoutée.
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

UnitesMesureIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdMesuresIndex} />
    </SiteLayout>
);

export default UnitesMesureIndexPage;
