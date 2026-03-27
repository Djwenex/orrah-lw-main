import "../../../../css/admin/posts/tables.css";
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
import { screenLoaderFadeOutAnimation, handleGoBack, handleCloseSubMenu, renderAccountType, capitalize, scrollToTop } from "@/Helpers/Helpers";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import CompteDeleteConfirmModal from "./Partials/CompteDeleteConfirmModal";
import Container from "@/Components/Main/Container";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Comptes";
const subTitle = "";
const page = "comptes";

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

const ComptesIndexPage = ({ auth, modeLargeur }) => {
    const comptes = usePage().props.comptes.data;
    const links = usePage().props.comptes.links;

    const [isOpen, setIsOpen] = useState(false);

    let [compteIdToDelete, setCompteIdToDelete] = useState("");
    let [compteNameToDelete, setCompteNameToDelete] = useState("");
    const closeModal = () => {
        setIsOpen(false);
        setCompteIdToDelete("");
        setCompteNameToDelete("");
    };



    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        scrollToTop();
    }, []);

    const handleDeleteCompte = (e, compteId) => {
        e.preventDefault();
        router.delete(route('grc.comptes.destroy', compteId));
    }

    const handleShowDeleteCompteModal = (e, compteName, compteId) => {
        e.preventDefault();
        setCompteIdToDelete(compteId);
        setCompteNameToDelete(compteName);
        setIsOpen(true);
    }

    const handleConfirmDeleteCompte = (e, compteId) => {
        e.preventDefault();
        router.delete(route('grc.comptes.destroy', compteId), {
            preserveScroll: true
        });
        setIsOpen(false);
    }

    return (
        <>
            <Head title={`${title} - ${auth.currentCompany.comp_nom}`} />
            {isOpen && (
                <CompteDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    compteNameToDelete={compteNameToDelete}
                    compteIdToDelete={compteIdToDelete}
                    onHandleConfirmDeleteCompte={
                        handleConfirmDeleteCompte
                    }
                    onCloseModal={closeModal}
                />
            )}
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
                                                placeholder="Rechercher un compte"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn">
                                    <Link
                                        preserveScroll
                                        href={route("grc.comptes.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Ajouter un compte
                                    </Link>
                                </div>
                            </div>
                            {comptes.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            {/* table */}
                                            {/* <div className="table"></div> */}
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th className="nom__col">Nom</th>
                                                            <th></th>
                                                            <th>Type</th>
                                                            <th>Référence</th>
                                                            <th>Groupe</th>
                                                            {/* <th>Profession</th> */}
                                                            {/* <th>Age</th> */}
                                                            <th>Portable</th>
                                                            <th>Email</th>
                                                            <th>Adresse</th>
                                                            {/* <th>Ajout</th> */}
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {comptes.map(
                                                            (c, index) => (
                                                                <tr key={index}>
                                                                    <td className="nom__col">
                                                                        <span
                                                                            href="#"
                                                                            className="name__ctn align-items-center"
                                                                        >
                                                                            <span className="img__ctn">
                                                                                <span className="icon-avatar"></span>
                                                                            </span>
                                                                            <span className="text__ctn">
                                                                                <h5>
                                                                                    <Link
                                                                                        preserveScroll
                                                                                        href={route(
                                                                                            "grc.comptes.show",
                                                                                            c.id
                                                                                        )}
                                                                                    >
                                                                                        {c.compte_professionnel
                                                                                            ? c.compte_nom
                                                                                            : c.compte_nom +
                                                                                              " " +
                                                                                              c.compte_prenom}{" "}
                                                                                    </Link>
                                                                                    {/* {Boolean(
                                                                                        c.compte_professionnel
                                                                                    ) && (
                                                                                        <span
                                                                                            className="cust-badge"
                                                                                        >
                                                                                            Entreprise
                                                                                        </span>
                                                                                    )} */}
                                                                                    {/* <span className="cust-badge n-a cust-fw-bold">
                                                                                        {{ client: "CL", fournisseur: "FO", prospect: "PR", divers: "DI"}[c.compte_type]}
                                                                                        -000{index + 1}
                                                                                    </span> */}
                                                                                </h5>
                                                                            </span>
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        {Boolean(
                                                                            c.compte_professionnel
                                                                        ) && (
                                                                            <span className="cust-badge">
                                                                                Entreprise
                                                                            </span>
                                                                        )}
                                                                        {!Boolean(
                                                                            c.compte_professionnel
                                                                        ) &&
                                                                            "--"}
                                                                    </td>

                                                                    <td>
                                                                        <span
                                                                            className={
                                                                                "cust-badge " +
                                                                                renderAccountType(
                                                                                    c.compte_type
                                                                                )
                                                                            }
                                                                        >
                                                                            {capitalize(
                                                                                c.compte_type
                                                                            )}
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                    {/* <span className="cust-badge n-a cust-fw-bold">
                                                                                        {{ client: "CL", fournisseur: "FO", prospect: "PR", divers: "DI"}[c.compte_type]}
                                                                                        -000{index + 1}
                                                                                    </span> */}
                                                                        {c.compte_reference}
                                                                    </td>

                                                                    <td>
                                                                        {c.get_group_relation ? (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    c
                                                                                        .get_group_relation
                                                                                        .groupe_nom
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>

                                                                    <td>
                                                                        {c.compte_portable
                                                                            ? c.compte_portable
                                                                            : "--"}
                                                                    </td>
                                                                    <td>
                                                                        {c.compte_mail
                                                                            ? c.compte_mail
                                                                            : "--"}
                                                                    </td>
                                                                    <td
                                                                        style={{
                                                                            width: "200px",
                                                                            paddingRight:
                                                                                "40px !important",
                                                                        }}
                                                                    >
                                                                        {
                                                                            c.compte_facturation_adresse
                                                                        }
                                                                    </td>
                                                                    {/* <td>31 Juil 2023</td> */}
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
                                                                                preserveScroll
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "grc.comptes.show",
                                                                                        c.id
                                                                                    )}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </Link>
                                                                                <Link
                                                                                preserveScroll
                                                                                    className="dropdown-item"
                                                                                    href={route(
                                                                                        "grc.comptes.edit",
                                                                                        c.id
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
                                                                                    handleShowDeleteCompteModal(
                                                                                            e,
                                                                                            c.compte_professionnel ? c.compte_nom : `${c.compte_nom} ${c.compte_prenom}`,
                                                                                            c.id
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

                            {comptes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0-forced">
                                        <h5>Pas encore de compte ajouté.</h5>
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

ComptesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdClients} />
    </SiteLayout>
);

export default ComptesIndexPage;
