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
    showScolarisation,
} from "@/Helpers/Helpers";

import { useLaravelReactI18n } from "laravel-react-i18n";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import CompteDeleteConfirmModal from "./Partials/CompteDeleteConfirmModal";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";

// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Victimes";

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
        // "link" : "clients.create"
    },
];

const VictimesIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const victimes = usePage().props.victimes.data;
    const links = usePage().props.victimes.links;

    const [isOpen, setIsOpen] = useState(false);
    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    // let [compteIdToDelete, setCompteIdToDelete] = useState("");
    // let [compteNameToDelete, setCompteNameToDelete] = useState("");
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
        router.delete(route("dossiers.victimes.destroy", compteId));
    };

    const handleShowDeleteCompteModal = (e, compteName, compteId) => {
        e.preventDefault();
        setCompteIdToDelete(compteId);
        setCompteNameToDelete(compteName);
        setIsOpen(true);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteVictime = (e, compteId) => {
        e.preventDefault();
        router.delete(route("dossiers.victimes.destroy", compteId), {
            preserveScroll: true,
        });
        setIsOpen(false);
    };

    const optionsDateNaiss = {
        year: "numeric",
        month: "short",
        day: "numeric",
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
                    onHandleConfirmDeleteVictime={handleConfirmDeleteVictime}
                    onCloseModal={closeModal}
                />
            )} */}

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the victime :victimeName ?",
                        { victimeName: itemNameToDelete }
                    )}
                    // paragraph={""}
                    buttonText={t("Delete victime")}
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

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                disabled
                                                type="text"
                                                placeholder="Rechercher une victime (mineur)"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    {auth.permissions.includes(
                                        "victimes.create"
                                    ) && (
                                        <Link
                                            preserveScroll
                                            href={route(
                                                "dossiers.victimes.create"
                                            )}
                                            className="btn btn-brand-xs br-brand"
                                        >
                                            <span className={"icon-plus1 me-5px-forced c-fw-700"}></span>{" "}
                                            Ajouter victime
                                        </Link>
                                    )}
                                </div>
                            </div>
                            {victimes.length > 0 && (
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
                                                            <th style={{ width: "130px" }}>Référence</th>
                                                            <th>Sexe</th>
                                                            <th>Nationalité</th>
                                                            <th>
                                                                Date naissance
                                                            </th>
                                                            {/* <th>Profession</th> */}
                                                            {/* <th>Age</th> */}
                                                            <th>
                                                                Niv. scolaire
                                                            </th>
                                                            {/* <th>Email</th> */}
                                                            {/* <th>Adresse</th> */}
                                                            <th>
                                                                Vulnérabilités
                                                            </th>
                                                            <th>Dossiers</th>
                                                            <th>Membres</th>
                                                            <th>Resp</th>
                                                            <th></th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {victimes.map(
                                                            (vic, index) => (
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
                                                                                            "dossiers.victimes.show",
                                                                                            vic.id
                                                                                        )}
                                                                                    >
                                                                                        {vic.vic_nom +
                                                                                            " " +
                                                                                            vic.vic_prenom}{" "}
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
                                                                                        vic.vic_adresse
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
                                                                            vic.vic_reference
                                                                        }
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {capitalize(
                                                                                vic.vic_genre
                                                                            )}
                                                                        </span>
                                                                    </td>

                                                                    <td>
                                                                        {vic.get_nationalite_relation ? (
                                                                            <span className="cust-badge">
                                                                                {capitalize(
                                                                                    t(
                                                                                        vic
                                                                                            .get_nationalite_relation
                                                                                            .nationalite
                                                                                    )
                                                                                )}
                                                                            </span>
                                                                        ) : (
                                                                            "--"
                                                                        )}
                                                                    </td>

                                                                    <td>
                                                                        {new Date(
                                                                            vic.vic_date_naiss
                                                                        ).toLocaleDateString(
                                                                            "fr",
                                                                            optionsDateNaiss
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        {capitalize(
                                                                            t(
                                                                                showScolarisation(
                                                                                    vic.vic_niv_etude
                                                                                )
                                                                            )
                                                                        )}
                                                                    </td>
                                                                    {/* <td>
                                                                        {vic.vic_mail
                                                                            ? vic.vic_mail
                                                                            : "--"}
                                                                    </td> */}
                                                                    {/* <td
                                                                        style={{
                                                                            width: "200px",
                                                                            paddingRight:
                                                                                "40px !important",
                                                                        }}
                                                                    >
                                                                        {
                                                                            vic.vic_adresse
                                                                        }
                                                                    </td> */}
                                                                    <td>
                                                                        {/* Handicap
                                                                        mental,
                                                                        Handicap
                                                                        physique */}
                                                                        {vic.get_vulnerabilites_relation?.map(
                                                                            (
                                                                                vul,
                                                                                index
                                                                            ) =>
                                                                                `${
                                                                                    vul.vulnerabilite
                                                                                }${
                                                                                    vic.get_vulnerabilites_relation_count -
                                                                                        1 !==
                                                                                    index
                                                                                        ? ","
                                                                                        : ""
                                                                                } `
                                                                        )}
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge">
                                                                            {
                                                                                vic.get_plaintes_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                vic.get_membres_relation_count
                                                                            }
                                                                        </span>
                                                                    </td>
                                                                    <td>
                                                                        <span className="cust-badge n-a">
                                                                            {
                                                                                vic.get_responsables_relation_count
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
                                                                                                "dossiers.victimes.show",
                                                                                                vic.id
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
                                                                                                "dossiers.victimes.edit",
                                                                                                vic.id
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
                                                                                            vic.id,
                                                                                            `${vic.vic_nom} ${vic.vic_prenom}`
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

                            {victimes.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0-forced">
                                        <h5>
                                            Pas encore de victimes ajoutées.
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

VictimesIndexPage.layout = (page) => (
    <SiteLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdClients} />
    </SiteLayout>
);

export default VictimesIndexPage;
