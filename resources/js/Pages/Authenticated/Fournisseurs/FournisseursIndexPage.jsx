import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import SiteLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { screenLoaderFadeOutAnimation } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Fournisseurs";
const subTitle = "";
const page = "fournisseurs";


// const breadcumdFournisseurs = [];

const breadcumdFournisseurs = [
    {
        text: "GRC",
        // link: "clients.index",
    },

    // {
    //     "text" : "Ajouter client",
    //     "link" : "clients.create"
    // }
];

const FournisseursIndexPage = ({ auth }) => {
    // const { flash } = usePage().props;
    const fournisseurs = usePage().props.fournisseurs.data;
    const links = usePage().props.fournisseurs.links;
    // const links = fournisseurs.links;


    // const { delete: destroy, processing, reset } = useForm();
    // const [ID, setID] = useState('');

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        // console.log(fournisseurs.data);
    }, []);

    const handleDeleteFournisseur = (e, fournisseurId) => {
        e.preventDefault();
        router.delete(route('grc.fournisseurs.destroy', fournisseurId));
    }

    return (
        <>
            <Head title={title} />
            <section className="">
                <div className="container-fluid">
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
                                                placeholder="Rechercher un fournisseur"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        href={route("grc.fournisseurs.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un fournisseur
                                    </Link>
                                </div>
                            </div>
                            {fournisseurs.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            {/* table */}
                                            {/* <div className="table"></div> */}
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th>Nom</th>
                                                            <th>T&eacute;l</th>
                                                            <th>Mail</th>
                                                            <th>Site web</th>
                                                            {/* <th>Profession</th> */}
                                                            {/* <th>Age</th> */}
                                                            {/* <th>Email</th> */}
                                                            <th>Adresse</th>
                                                            <th>
                                                                Personne contact
                                                            </th>
                                                            <th>
                                                                T&eacute;l pers.
                                                            </th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {fournisseurs.map(
                                                            (
                                                                {
                                                                    id,
                                                                    fournisseur_nom,
                                                                    fournisseur_tel,
                                                                    fournisseur_mail,
                                                                    fournisseur_siteweb,
                                                                    fournisseur_adresse,
                                                                    fournisseur_contact_nom,
                                                                    fournisseur_contact_tel,
                                                                },
                                                                index
                                                            ) => (
                                                                <tr key={index}>
                                                                    <td className="col__name">
                                                                        <span
                                                                            href="#"
                                                                            className="name__ctn align-items-center"
                                                                        >
                                                                            <span className="img__ctn">
                                                                                <span className="icon-avatar"></span>
                                                                            </span>
                                                                            <span className="text__ctn">
                                                                                <h5>
                                                                                    <Link href={route('grc.fournisseurs.show', id)}>
                                                                                    {
                                                                                        fournisseur_nom
                                                                                    }
                                                                                    </Link>
                                                                                </h5>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            fournisseur_tel
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {
                                                                            fournisseur_mail
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        {fournisseur_siteweb ? (
                                                                            fournisseur_siteweb
                                                                        ) : (
                                                                            <span className="badge">
                                                                                N/A
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td
                                                                        style={{
                                                                            width: "200px",
                                                                            paddingRight:
                                                                                "40px !important",
                                                                        }}
                                                                    >
                                                                        {fournisseur_adresse ? (
                                                                            fournisseur_adresse
                                                                        ) : (
                                                                            <span className="badge">
                                                                                N/A
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {fournisseur_contact_nom ? (
                                                                            fournisseur_contact_nom
                                                                        ) : (
                                                                            <span className="badge">
                                                                                N/A
                                                                            </span>
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {fournisseur_contact_tel ? (
                                                                            fournisseur_contact_tel
                                                                        ) : (
                                                                            <span className="badge">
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
                                                                            autoClose={true}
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
                                                                                    // eventKey="1"
                                                                                    href={route(
                                                                                        "grc.fournisseurs.show",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </Link>
                                                                                <Link
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "grc.fournisseurs.edit",
                                                                                        id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Modifier
                                                                                </Link>
                                                                                <Link
                                                                                    onClick={(e) => handleDeleteFournisseur(e, id)}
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
                                                {/* {links.length > 3 && links.map(({url, label, active}, index) => {
                                            return <Link disabled={active} key={index} href={url}>{label}</Link>
                                        })} */}
                                                <CustPagination links={links} />
                                            </div>
                                        </div>
                                    )}
                                </>
                            )}

                            {fournisseurs.length === 0 && (
                                <div className="cust-card-body cust-shadow cust-m-h-200">
                                    <div className="col-lg-12 p-0-forced">
                                        <h5>
                                            Pas encore de fournisseurs ajoutés.
                                        </h5>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
};

FournisseursIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcumdFournisseurs} />
    </SiteLayout>
);

export default FournisseursIndexPage;
