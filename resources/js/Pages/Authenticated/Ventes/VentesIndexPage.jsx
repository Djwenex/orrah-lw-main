import "../../../../css/admin/posts/tables.css";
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
import { Head, Link } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";
// import {FadeOutAnimation} from "../Utils";
// import NoProductAlert from "./Partials/NoProductAlert";

import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import Container from "@/Components/Main/Container";

const title = "Ventes";
const subTitle = "";
const page = "ventes";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const VentesIndexPage = ({ auth }) => {
    useEffect(() => {
        screenLoaderFadeOutAnimation();
    }, []);

    return (
        <>
            <Head title={title} />

            <section className="main__info">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-header">
                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher une vente"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("ventes.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter une vente
                                    </Link>
                                </div>
                            </div>
                            <div className="cust-card-body cust-shadow">
                                <div className="col-lg-12 p-0-forced">
                                    {/* table */}
                                    {/* <div className="table"></div> */}
                                    <div className="table-responsive">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>Code vente</th>
                                                    <th>Date</th>
                                                    <th>Client</th>
                                                    <th>Produits</th>
                                                    {/* <th>Brand</th> */}

                                                    {/* <th>Code</th> */}
                                                    {/* <th>U/M</th> */}
                                                    {/* <th>Categorie</th> */}
                                                    {/* <th>Type</th> */}
                                                    {/* <th className="text-align-right">
                                                        Prix a. (GDES)
                                                    </th> */}
                                                    <th className="">
                                                        Montant t. (GDES)
                                                    </th>
                                                    <th>Statut</th>
                                                    {/* <th>Paiement</th> */}
                                                    {/* <th>Email</th> */}
                                                    {/* <th>Adresse</th> */}
                                                    {/* <th>Alerte stock</th> */}
                                                    <th>Par</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>1234567890</td>
                                                    <td>3 Aout 2023</td>
                                                    <td>Jhon Doe</td>
                                                    <td className="" style={{ padding: "10px 10px 20px 0 !important" }}>
                                                        <table className="inner__table">
                                                            <thead>
                                                                <tr>
                                                                <th></th>
                                                                <th className="text-align-right pe-10px">Prix</th>
                                                                <th className="text-align-right pe-10px">Qt&eacute;</th>
                                                                <th className="text-align-right">Sous-total</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                <tr>
                                                                    <td className="c-fw-700">
                                                                        <span
                                                                            href="#"
                                                                            className="name__ctn align-items-center"
                                                                        >
                                                                            <span className="text__ctn">
                                                                                <h5>
                                                                                C&eacute;r&eacute;ales au lait 210 g{" "}

                                                                                </h5>
                                                                                <span className="cust-badge cust-badge-sm">Nutrigu</span>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            320.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            2
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right">
                                                                        {/* <div className="cust-badge"> */}
                                                                            640.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="c-fw-700">
                                                                        <span
                                                                            href="#"
                                                                            className="name__ctn align-items-center"
                                                                        >
                                                                            <span className="text__ctn">
                                                                                <h5>
                                                                                C&eacute;r&eacute;ales au lait 280 g{" "}

                                                                                </h5>
                                                                                <span className="cust-badge cust-badge-sm">Nutrigu</span>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            400.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            1
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right">
                                                                        {/* <div className="cust-badge"> */}
                                                                            400.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                </tr>
                                                                <tr>
                                                                    <td className="c-fw-700">
                                                                        <span className="text__ctn">
                                                                            <h5>
                                                                                Alacta Plus 1500 g{" "}
                                                                            </h5>
                                                                            <span className="cust-badge cust-badge-sm">Mead Johnson Nutrition</span>
                                                                        </span>
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            7000.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right pe-10px">
                                                                        {/* <div className="cust-badge"> */}
                                                                            1
                                                                        {/* </div> */}
                                                                    </td>
                                                                    <td className="text-align-right">
                                                                        {/* <div className="cust-badge"> */}
                                                                            7000.00
                                                                        {/* </div> */}
                                                                    </td>
                                                                </tr>
                                                            </tbody>
                                                        </table>
                                                        {/* <ul>
                                                            <li>Alacta Plus 1500 g
                                                                <div className="sum__prod__ctn">
                                                                    <div className="cust-badge">* 1</div>
                                                                    {" "}={" "}
                                                                    <div className="cust-badge">7000</div>
                                                                </div>
                                                            </li>
                                                            <li>Nutrigu 80 g
                                                                <div className="sum__prod__ctn">
                                                                    <div className="cust-badge">* 1</div>
                                                                    {" "}={" "}
                                                                    <div className="cust-badge">320</div>
                                                                </div>
                                                            </li>
                                                        </ul> */}
                                                    </td>
                                                    {/* <td>
                                                        <span className="cust-badge">
                                                            Mead Johnson
                                                            Nutrition
                                                        </span>
                                                    </td> */}
                                                    {/* <td>1234567890</td> */}
                                                    {/* <td>
                                                        <span className="cust-badge">
                                                            1500 g
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="cust-badge">
                                                            Comprime
                                                        </span>
                                                    </td> */}
                                                    {/* <td>
                                                        <span className="cust-badge">
                                                            Painkiller
                                                        </span>
                                                    </td> */}

                                                    {/* <td className="product__cost text-align-right">
                                                        6500
                                                    </td> */}
                                                    <td className="product__cost">
                                                        <div className="cust-badge c-fw-700">
                                                            8040.00
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className="status active__value">
                                                            Compl&egrave;te
                                                        </span>
                                                    </td>
                                                    {/* <td>
                                                        <span className="status active__value">
                                                            Pay&eacute;e
                                                        </span>
                                                    </td> */}
                                                    <td>Michael ...</td>
                                                    <td className="">
                                                        <Dropdown
                                                            as={ButtonGroup}
                                                            align={"end"}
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
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    Consulter
                                                                </Link>
                                                                <Dropdown.Item eventKey="2">
                                                                    <span className="icon-tag"></span>
                                                                    Modif rapide
                                                                </Dropdown.Item>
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
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

VentesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} />
    </SiteLayout>
);

export default VentesIndexPage;
