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
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, handleCloseSubMenu } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Clients";
const subTitle = "";
const page = "clients";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdClients = [
    {
        text: "GRC",
        // link: "clients.index",
    },

    // {
    //     "text" : "Ajouter client",
    //     "link" : "clients.create"
    // }
];

const ClientsIndexPage = ({ auth }) => {
    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
    }, []);



    return (
        <>
            <Head title={title} />
            <section className="">
                <div className="container-fluid">
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card">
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
                                                placeholder="Rechercher un client"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("grc.clients.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un client
                                    </Link>
                                </div>
                            </div>
                            <div className="cust-card-body">
                                <div className="col-lg-12 p-0-forced">
                                    {/* table */}
                                    {/* <div className="table"></div> */}
                                    <div className="table-responsive">
                                        <table className="table">
                                            <thead>
                                                <tr>
                                                    <th>
                                                        Nom et pr&eacute;nom
                                                    </th>
                                                    <th>Sexe</th>
                                                    <th>Gr. sanguin</th>
                                                    <th>Profession</th>
                                                    <th>Age</th>
                                                    <th>Tel</th>
                                                    <th>Email</th>
                                                    <th>Adresse</th>
                                                    {/* <th>Ajout</th> */}
                                                    <th></th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr>
                                                    <td>
                                                        <span
                                                            href="#"
                                                            className="name__ctn align-items-center"
                                                        >
                                                            <span className="img__ctn">
                                                                <span className="icon-avatar"></span>
                                                            </span>
                                                            <span className="text__ctn">
                                                                <h5>
                                                                    JHON Doe
                                                                </h5>
                                                            </span>
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="cust-badge">
                                                            Masculin
                                                        </span>
                                                    </td>
                                                    <td>
                                                        <span className="cust-badge">
                                                            AB+
                                                        </span>
                                                    </td>
                                                    <td>Policier</td>
                                                    <td>29 ans</td>
                                                    <td>+509 38 31 5395</td>
                                                    <td>
                                                        pmmarcarthur@gmail.com
                                                    </td>
                                                    <td
                                                        style={{
                                                            width: "200px",
                                                            paddingRight: "40px !important"
                                                        }}
                                                    >
                                                        11, rue Marien, Delmas
                                                        31, Port-au-Prince HAITI
                                                    </td>
                                                    {/* <td>31 Juil 2023</td> */}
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
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="cust-card-footer"></div> */}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

ClientsIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdClients} />
    </SiteLayout>
);

export default ClientsIndexPage;
