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
import AppLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleCloseSubMenu, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import Container from "@/Components/Main/Container";
import CustPagination from "@/Components/Pagination/CustPagination";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des entrepots";
const subTitle = "";
const page = "entrepots";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdEntrepotsIndex = [
    {
        text: "Réglages",
        // "link" : "produits.index"
    },
    {
        text: "Stock",
        // "link" : "produits.index"
    },

    // The latest will be the title page text
];

const EntrepotsIndexPage = ({ auth }) => {
    const entrepots = usePage().props.entrepots.data;
    const links = usePage().props.entrepots.links;


    let [isOpen, setIsOpen] = useState(false);

    let [entrepotIdToDelete, setEntrepotIdToDelete] = useState("");
    let [entrepotNameToDelete, setEntrepotNameToDelete] = useState("");
    // const {
    //     data, links
    //   } = devises;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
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
                                                placeholder="Rechercher un utilisateur"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route(
                                            "parametres.stock.entrepots.create"
                                        )}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un entrepot
                                    </Link>
                                </div>
                            </div>

                            {entrepots.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Désignation</th>
                                                        <th>Description</th>

                                                        <th></th>
                                                        <th>Statut</th>
                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {entrepots.map(
                                                        (
                                                            {
                                                                id,
                                                                entrepot_designation,
                                                                entrepot_description,
                                                                entrepot_statut,
                                                                // get_accounts_relation_count,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`entrepot_${id}_${index}`}
                                                            >
                                                                <td>
                                                                    <h5>
                                                                        <Link>
                                                                            {
                                                                                entrepot_designation
                                                                            }
                                                                        </Link>
                                                                    </h5>
                                                                </td>

                                                                <td>
                                                                    {
                                                                        entrepot_description
                                                                    }
                                                                </td>
                                                                <td>
                                                                    {/* <span className="cust-badge n-a">
                                                                        {
                                                                            get_accounts_relation_count
                                                                        }
                                                                    </span> */}
                                                                    {index === 0 && <span   className="cust-badge n-a">Principal</span>}
                                                                </td>
                                                                <td>
                                                                    {entrepot_statut ? (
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
                                                                                    "parametres.comptes.groupes.edit",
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

                                    {links.length > 3 && (
                                        <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                            <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {entrepots.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'entrepot ajouté.</h5>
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

EntrepotsIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdEntrepotsIndex} />
    </AppLayout>
);

export default EntrepotsIndexPage;
