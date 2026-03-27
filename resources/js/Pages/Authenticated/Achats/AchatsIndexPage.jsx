import "../../../../css/admin/posts/tables.css";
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
import AppLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Achats";
const subTitle = "";
const page = "achats";


// const breadcumdFournisseurs = [];

const AchatsIndexPage = ({ auth }) => {
    useEffect(() => {
        screenLoaderFadeOutAnimation();
    }, []);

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
                                                placeholder="Rechercher un achat"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("achats.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un achat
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
                                                    <th>Date</th>

                                                    <th>Code achat</th>
                                                    <th>Fournisseur</th>

                                                    <th>Produits</th>

                                                    <th>
                                                        Grand total (GDES)
                                                    </th>
                                                    <th>Statut</th>

                                                    <th>Versement</th>
                                                    <th>Due</th>
                                                    <th>Statut paiement</th>
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>3 Aout 2023</td>

                                                    <td>A-0091</td>
                                                    <td>Farmatrix S.A.</td>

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
                                                    <td className="product__cost">
                                                        <div className="cust-badge c-fw-700">
                                                            8040.00
                                                        </div>
                                                    </td>
                                                    <td>
                                                        <span className="status waiting__approval">
                                                            En attente
                                                        </span>
                                                    </td>
                                                    <td>0.00</td>
                                                    <td>8040.00</td>
                                                    <td>
                                                        <span className="status unpublished">
                                                            Non payé
                                                        </span>
                                                    </td>

                                                    {/* <td>Michael ...</td> */}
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

AchatsIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} />
    </AppLayout>
);

export default AchatsIndexPage;
