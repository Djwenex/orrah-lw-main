import "../../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, usePage, router } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation, handleGoBack, handleCloseSubMenu, renderAccountType, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Contacts";
const subTitle = "";
const page = "contacts";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdContacts = [
    {
        text: "GRC",
    },
    {
        text: "Accounts",
        link: "grc.comptes.index",
    },

    // {
    //     "text" : "Ajouter client",
    //     "link" : "clients.create"
    // }
];

const ContactsIndexPage = ({ auth }) => {
    const contacts = usePage().props.contacts.data;
    const links = usePage().props.contacts.links;

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
    }, []);

    const handleDeleteContact = (e, contactId) => {
        e.preventDefault();
        router.delete(route('grc.comptes.contacts.destroy', contactId));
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
                                                placeholder="Rechercher un contact"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("grc.comptes.contacts.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Ajouter un contact
                                    </Link>
                                </div>
                            </div>
                            {contacts.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            {/* table */}
                                            {/* <div className="table"></div> */}
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Civilité</th>
                                                            <th>Nom</th>
                                                            <th>Pr&eacute;nom</th>
                                                            <th>Fonction</th>
                                                            <th>Email</th>
                                                            <th>Mobile</th>
                                                            <th>Fixe</th>
                                                            <th>Compte</th>

                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {contacts.map(
                                                            (
                                                                {
                                                                    id,
                                                                    contact_civilite,
                                                                    contact_nom,
                                                                    contact_prenom,
                                                                    contact_fonction,
                                                                    contact_mail,
                                                                    contact_mobile,
                                                                    contact_fixe,
                                                                    get_account_relation,
                                                                },
                                                                index
                                                            ) => (
                                                                <tr key={index}>
                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {{ m: "M.", mme: "Mme", }[contact_civilite]}
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        <h5>{contact_nom.toUpperCase()}</h5>
                                                                    </td>
                                                                    <td>
                                                                        <h5>{contact_prenom}</h5>
                                                                    </td>

                                                                    <td>
                                                                        {contact_fonction !==
                                                                        null
                                                                            ? contact_fonction
                                                                            : "--"}
                                                                    </td>
                                                                    <td>
                                                                        {contact_mail}
                                                                    </td>
                                                                    <td>
                                                                        {contact_mobile}
                                                                    </td>

                                                                    <td>
                                                                        {contact_fixe}
                                                                    </td>

                                                                    <td>
                                                                        {get_account_relation && (
                                                                            <Link
                                                                                href={route(
                                                                                    "grc.comptes.show",
                                                                                    get_account_relation.id
                                                                                )}
                                                                                preserveScroll
                                                                            >
                                                                                <span
                                                                                    className={
                                                                                        "cust-badge " +
                                                                                        renderAccountType(
                                                                                            get_account_relation.compte_type
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    {get_account_relation.compte_professionnel
                                                                                        ? get_account_relation.compte_nom
                                                                                        : get_account_relation.compte_nom +
                                                                                        " " +
                                                                                        get_account_relation.compte_prenom}
                                                                                </span>
                                                                            </Link>
                                                                        )}

                                                                        {!get_account_relation && (
                                                                            <span
                                                                                className={
                                                                                    "cust-badge n-a"
                                                                                }
                                                                            >
                                                                                N/A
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
                                                                                <Link
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "grc.comptes.contacts.show",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </Link>
                                                                                <Link
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "grc.comptes.contacts.edit",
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
                                                                                        handleDeleteContact(
                                                                                            e,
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

                            {contacts.length === 0 && (
                                <div className="cust-card-body cust-shadow cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore de contact ajouté.</h5>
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

ContactsIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdContacts} />
    </SiteLayout>
);

export default ContactsIndexPage;
