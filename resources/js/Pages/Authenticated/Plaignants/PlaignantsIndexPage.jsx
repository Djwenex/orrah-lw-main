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
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    handleCloseSubMenu,
    renderAccountType,
    capitalize,
    scrollToTop,
    showSexe,
} from "@/Helpers/Helpers";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import CompteDeleteConfirmModal from "./Partials/CompteDeleteConfirmModal";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import { useLaravelReactI18n } from "laravel-react-i18n";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Plaignants";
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
        text: "Dossiers",
    },
];

const PlaignantsIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    const plaignants = usePage().props.plaignants.data;
    const links = usePage().props.plaignants.links;

    let [compteIdToDelete, setCompteIdToDelete] = useState("");
    let [compteNameToDelete, setCompteNameToDelete] = useState("");

    const [isOpen, setIsOpen] = useState(false);
    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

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
        router.delete(route("plaignants.destroy", compteId));
    };

    const handleShowDeleteCompteModal = (e, compteName, compteId) => {
        e.preventDefault();
        setCompteIdToDelete(compteId);
        setCompteNameToDelete(compteName);
        setIsOpen(true);
    };

    const handleConfirmDeleteCompte = (e, compteId) => {
        e.preventDefault();
        router.delete(route("plaignants.destroy", compteId), {
            preserveScroll: true,
        });
        setIsOpen(false);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteVictime = (e, compteId) => {
        e.preventDefault();
        router.delete(route("plaignants.destroy", compteId), {
            preserveScroll: true,
        });
        setIsOpen(false);
    };

    return (
        <>
            <Head title={`${usePage().props.title}`} />
            {/* {isOpen && (
                <CompteDeleteConfirmModal
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    compteNameToDelete={compteNameToDelete}
                    compteIdToDelete={compteIdToDelete}
                    onHandleConfirmDeleteCompte={handleConfirmDeleteCompte}
                    onCloseModal={closeModal}
                />
            )} */}

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the complainer :complainerName ?",
                        { complainerName: itemNameToDelete }
                    )}
                    // paragraph={""}
                    buttonText={t("Delete complainer")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteVictime}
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

                                {/* <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                placeholder="Rechercher un plaignant"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div> */}
                                <div className="actions__btn__ctn ms-auto">
                                    <Link
                                        disabled
                                        preserveScroll
                                        href={route("plaignants.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        Ajouter un plaignant
                                    </Link>
                                </div>
                            </div>
                            {plaignants.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            {/* table */}
                                            {/* <div className="table"></div> */}
                                            <div className="table-responsive">
                                                <table className="table">
                                                    <thead>
                                                        <tr>
                                                            <th className="nom__col">
                                                                Nom
                                                            </th>
                                                            {/* <th>Type</th> */}
                                                            <th>Référence</th>
                                                            <th>Genre</th>
                                                            {/* <th>Groupe</th> */}
                                                            {/* <th>Profession</th> */}
                                                            {/* <th>Age</th> */}
                                                            <th>Portable</th>
                                                            <th>Email</th>
                                                            {/* <th>Adresse</th> */}
                                                            {/* <th>Ajout</th> */}
                                                            <th>Victimes</th>
                                                            <th>Plaintes</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {plaignants.map(
                                                            (plg, index) => (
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
                                                                                            "plaignants.show",
                                                                                            plg.id
                                                                                        )}
                                                                                    >
                                                                                        {plg.fm_nom +
                                                                                            " " +
                                                                                            plg.fm_prenom}{" "}
                                                                                    </Link>
                                                                                    {/* {Boolean(
                                                                                        plg.compte_professionnel
                                                                                    ) && (
                                                                                        <span
                                                                                            className="cust-badge"
                                                                                        >
                                                                                            Entreprise
                                                                                        </span>
                                                                                    )} */}
                                                                                    {/* <span className="cust-badge n-a cust-fw-bold">
                                                                                        {{ client: "CL", fournisseur: "FO", prospect: "PR", divers: "DI"}[plg.compte_type]}
                                                                                        -000{index + 1}
                                                                                    </span> */}
                                                                                </h5>
                                                                                <span
                                                                                    style={{
                                                                                        fontSize:
                                                                                            ".9em",
                                                                                    }}
                                                                                >
                                                                                    {
                                                                                        plg.fm_adresse
                                                                                    }
                                                                                </span>
                                                                            </span>
                                                                        </span>
                                                                    </td>

                                                                    <td>
                                                                        {/* <span className="cust-badge n-a cust-fw-bold">
                                                                                        {{ client: "CL", fournisseur: "FO", prospect: "PR", divers: "DI"}[plg.compte_type]}
                                                                                        -000{index + 1}
                                                                                    </span> */}
                                                                        {
                                                                            plg.fm_plg_reference
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {capitalize(
                                                                                showSexe(
                                                                                    plg.fm_genre
                                                                                )
                                                                            )}
                                                                        </span>
                                                                    </td>

                                                                    {/* <td>
                                                                        {plg.get_group_relation ? (
                                                                            <span className="cust-badge">
                                                                                {
                                                                                    plg
                                                                                        .get_group_relation
                                                                                        .groupe_nom
                                                                                }
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td> */}

                                                                    <td>
                                                                        {plg.fm_portable
                                                                            ? plg.fm_portable
                                                                            : ""}
                                                                    </td>
                                                                    <td>
                                                                        {plg.fm_mail
                                                                            ? plg.fm_mail
                                                                            : ""}
                                                                    </td>
                                                                    {/* <td
                                                                        style={{
                                                                            width: "200px",
                                                                            paddingRight:
                                                                                "40px !important",
                                                                        }}
                                                                    >
                                                                        {
                                                                            plg.fm_adresse
                                                                        }
                                                                    </td> */}
                                                                    {/* <td>31 Juil 2023</td> */}
                                                                    <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                plg.get_victimes_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>

                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {
                                                                                plg.get_plaintes_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>

                                                                    <td className="">
                                                                        <DropdownMenu.Root
                                                                            modal={
                                                                                false
                                                                            }
                                                                        >
                                                                            <DropdownMenu.Trigger
                                                                                asChild
                                                                            >
                                                                                <button
                                                                                    className="IconButton"
                                                                                    aria-label="Customise options"
                                                                                >
                                                                                    <span style={{ fontWeight: "bold" }} className="icon-more-horizontal1"></span>
                                                                                </button>
                                                                            </DropdownMenu.Trigger>

                                                                            {/* <DropdownMenu.Portal> */}
                                                                            <DropdownMenu.Content
                                                                                className="DropdownMenuContent"
                                                                                sideOffset={
                                                                                    5
                                                                                }
                                                                                align={
                                                                                    "end"
                                                                                }
                                                                                aria-modal={
                                                                                    false
                                                                                }
                                                                            >
                                                                                <DropdownMenu.Item
                                                                                    className={`DropdownMenuItem`}
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "plaignants.show",
                                                                                                plg.id
                                                                                            ),
                                                                                            {
                                                                                                preserveScroll: true,
                                                                                            }
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Consulter
                                                                                </DropdownMenu.Item>
                                                                                <DropdownMenu.Item
                                                                                    className={`DropdownMenuItem`}
                                                                                    onClick={() =>
                                                                                        router.visit(
                                                                                            route(
                                                                                                "plaignants.edit",
                                                                                                plg.id
                                                                                            ),
                                                                                            {
                                                                                                preserveScroll: true,
                                                                                            }
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Modifier
                                                                                </DropdownMenu.Item>

                                                                                {/* <DropdownMenu.Item className="DropdownMenuItem"
                                                                                    onClick={(e) => handleToggleTaxeStatus(e, id)}
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Rendre active
                                                                                </DropdownMenu.Item> */}

                                                                                <DropdownMenu.Item
                                                                                    className="DropdownMenuItem"
                                                                                    onClick={(
                                                                                        e
                                                                                    ) =>
                                                                                        handleShowDeleteItemModal(
                                                                                            e,
                                                                                            plg.id,
                                                                                            `${plg.fm_nom} ${plg.fm_prenom}`,
                                                                                            plg.id
                                                                                        )
                                                                                    }
                                                                                >
                                                                                    <span className="icon-tag"></span>
                                                                                    Supprimer
                                                                                </DropdownMenu.Item>
                                                                            </DropdownMenu.Content>
                                                                            {/* </DropdownMenu.Portal> */}
                                                                        </DropdownMenu.Root>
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

                            {plaignants.length === 0 && (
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

PlaignantsIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdClients} />
    </SiteLayout>
);

export default PlaignantsIndexPage;
