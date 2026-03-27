import "../../../../css/admin/posts/tables.css";
import "../../../../css/admin/tabs/tabs.css";
import "../../../../css/admin/tabs/cust-tabs.css";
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
import AppLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
    scrollToTop,
    capitalize,
    showSexe,
    showVictimeTab,
    showScolarisation,
} from "@/Helpers/Helpers";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";

import { useLaravelReactI18n } from "laravel-react-i18n";
import Container from "@/Components/Main/Container";
import * as Tabs from "@radix-ui/react-tabs";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
// import AuteursTab from "./Partials/AuteursTab";

// import NoProductAlert from "./Partials/NoProductAlert";

// const subTitle = "";
// const page = "utilisateurs";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const title = "Victime ";

const breadcrumdVictimesShow = [
    // The latest will be the title page text
    {
        text: "Dossiers",
    },
    {
        text: "Victimes",
        link: "dossiers.victimes.index",
    },
];

const VictimesShowPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;
    const MembresTab = lazy(() => import("./Partials/MembresTab"));
    const PlaintesTab = lazy(() => import("./Partials/PlaintesTab"));

    const victime = usePage().props.victime;
    // const links = usePage().props.auteursPresumes.links;

    // const membres = usePage().props.membres.data;
    // const membresLinks = usePage().props.membres.links;

    // const plaintes = usePage().props.plaintes.data;
    // const plaintesLinks = usePage().props.plaintes.links;

    const [tab, setTab] = useState("plaintes");
    // const [tab, setTab] = useState(showVictimeTab(route().current()));

    const [isOpen, setIsOpen] = useState(false);
    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    const closeModal = () => {
        setIsOpen(false);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteItem = (e, itemId) => {
        e.preventDefault();
        router.delete(route("plaintes.destroy", itemId));

        setIsOpen(false);
    };

    const handleShowManagePermissionsModal = (e, roleId, roleName) => {
        e.preventDefault();
        setRoleId(roleId);
        setRoleName(roleName);
        setIsOpen(true);
    };

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        // console.log(devises);
        scrollToTop();
        // setTab("plaintes");
    }, []);

    // useEffect(() => {
    //     setTab(showVictimeTab(route().current()));
    // }, [showVictimeTab(route().current())]);

    const options = {
        // timeStyle: "medium",
        // hour: "numeric",
        // minute: "2-digit",
        // weekday: "short",
        year: "numeric",
        month: "long",
        day: "numeric",
    };

    const optionsEnregistrement = {
        // timeStyle: "medium",
        hour: "numeric",
        minute: "2-digit",
        // weekday: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
    };

    return (
        <>
            <Head
                title={`${title} [${
                    victime.vic_reference
                }] ${victime.vic_nom.toUpperCase()} ${victime.vic_prenom}`}
            />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the case :plaintRef ?",
                        {
                            plaintRef: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete case")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
                    onCloseModal={closeModal}
                />
            )}

            <section className="__show main__info">
                <Container>
                    <div className="row ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-body cust-shadow d-flex flex-column">
                                <div className="col-md-12 p-0">
                                    {/* <div className="form-row d-flex __row d-flex c-w-100">
                                        <div
                                            className={`col-md-6 col-sm-6 d-flex p-0 me-10px`}
                                        >
                                            <div
                                                className={`col-md-6 col-sm-6 p-0 me-10px`}
                                            >
                                                <h6 className="title__row">
                                                    Référence
                                                </h6>
                                            </div>
                                            <div
                                                className={`col-md-6 col-sm-6 p-0 `}
                                            >
                                                <span className="cust-badge">
                                                    {victime.plt_reference}
                                                </span>
                                            </div>
                                        </div>
                                        <div
                                            className={`col-md-6 col-sm-6 d-flex p-0 justify-content-end`}
                                        >
                                            <small
                                                style={{ marginBottom: "0" }}
                                            >
                                                <strong>
                                                    Date d'entretien:{" "}
                                                </strong>{" "}
                                                {new Date(
                                                    victime.created_at
                                                ).toLocaleDateString(
                                                    "fr",
                                                    optionsEnregistrement
                                                )}
                                            </small>
                                        </div>
                                    </div> */}
                                    {/* <hr /> */}

                                    <div className="form-row d-flex">
                                        {/* Left side block */}
                                        <div
                                            className={`col-md-6 col-sm-6 p-0 me-10px`}
                                        >
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0 !important",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Informations{" "}
                                            </h5>
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6
                                                        className="title__row"
                                                        // style={{
                                                        //     color: "var(--color-txt)",
                                                        // }}
                                                    >
                                                        Nom
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <h6
                                                        style={{
                                                            marginBottom: "0",
                                                        }}
                                                        className="sub__title__row"
                                                    >
                                                        {`${victime.vic_nom.toUpperCase()}`}
                                                    </h6>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Prénom
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <h6
                                                        style={{
                                                            marginBottom: "0",
                                                        }}
                                                        className="sub__title__row"
                                                    >
                                                        {`${victime.vic_prenom}`}
                                                    </h6>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Référence
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <span className="cust-badge">
                                                        {victime.vic_reference}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Sexe
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <p className="p__row">
                                                        {/* <span className="cust-badge n-a"> */}
                                                        {showSexe(
                                                            victime.vic_genre
                                                        )}
                                                        {/* </span> */}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Nationalité
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <p className="p__row">{`${capitalize(
                                                        t(
                                                            victime
                                                                .get_nationalite_relation
                                                                .nationalite
                                                        )
                                                    )}`}</p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Date de naissance
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <p className="p__row">
                                                        {new Date(
                                                            victime.vic_date_naiss
                                                        ).toLocaleDateString(
                                                            "fr",
                                                            options
                                                        )}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Lieu de naissance
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <p className="p__row">
                                                        {`${victime.vic_ln_ville}, ${victime.get_nationalite_relation.name} (${victime.get_nationalite_relation.code})`}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        {`Adresse actuelle${
                                                            Boolean(
                                                                victime.vic_adresse_actuelle_ancienne_same
                                                            ) && "/ancienne"
                                                        }`}
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <p className="p__row">
                                                        {`${
                                                            victime.vic_adresse
                                                        }, ${
                                                            victime.vic_code_postal !==
                                                            null
                                                                ? victime.vic_code_postal
                                                                : ""
                                                        }`}
                                                    </p>
                                                    <p className="p__row">
                                                        {`${
                                                            victime.vic_ville !==
                                                            null
                                                                ? victime.vic_ville
                                                                : ""
                                                        }, ${
                                                            victime
                                                                .get_pays_adresse_relation
                                                                .name
                                                        } (${
                                                            victime
                                                                .get_pays_adresse_relation
                                                                .code
                                                        })`}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Right side block */}
                                        <div
                                            className={`col-md-6 col-sm-6 p-0`}
                                        >
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "10px",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Situation scolaire{" "}
                                            </h5>
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Niveau d'études
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        {capitalize(
                                                            t(
                                                                showScolarisation(
                                                                    victime.vic_niv_etude
                                                                )
                                                            )
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                            {victime.vic_niv_etude !==
                                                "non-scolarise" && (
                                                <div className="form-row d-flex c-w-100 __row">
                                                    <div
                                                        className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                    >
                                                        <h6 className="title__row">
                                                            Nom d'établissement
                                                        </h6>
                                                    </div>
                                                    <div
                                                        className={`col-md-6 col-sm-6 p-0 `}
                                                    >
                                                        <h6 className="sub__title__row">
                                                            {
                                                                victime.vic_etablissement_sco
                                                            }
                                                        </h6>
                                                        <p className="p__row">
                                                            {
                                                                victime.vic_etablissement_adresse
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "10px",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Situation sociale{" "}
                                            </h5>
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Type de famille
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        {capitalize(
                                                            victime.vic_famille
                                                        )}
                                                    </p>
                                                </div>
                                            </div>
                                            {/* <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Date et heure de
                                                        l'incident
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        {new Date(
                                                            victime.inc_datetime
                                                        ).toLocaleTimeString(
                                                            "fr",
                                                            options
                                                        )}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        La victime a-t-elle
                                                        déclaré cet incident
                                                        ailleurs?
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        Non
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        La victime a-t-elle
                                                        précédemment été victime
                                                        d'autres incidents de
                                                        VBG?
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        Non
                                                    </p>
                                                </div>
                                            </div>

                                             */}
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        Membres de famille
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <span className="cust-badge">
                                                        {
                                                            victime.get_membres_relation_count
                                                        }
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        Vulnérabilités
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    {victime.get_vulnerabilites_relation_count !==
                                                    0 ? (
                                                        <ul className="violences__ctn d-flex flex-column p-0 m-0">
                                                            {victime
                                                                .get_vulnerabilites_relation
                                                                .length > 0 &&
                                                                victime.get_vulnerabilites_relation.map(
                                                                    (
                                                                        vul,
                                                                        index
                                                                    ) => (
                                                                        <li
                                                                            key={
                                                                                index
                                                                            }
                                                                            className="list__item"
                                                                        >
                                                                            {
                                                                                vul.vulnerabilite
                                                                            }
                                                                        </li>
                                                                    )
                                                                )}
                                                        </ul>
                                                    ) : (
                                                        <span className="cust-badge n-a">
                                                            {"Aucune"}
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row cust-m-height ctn-br-rad body-before d-flex">
                        <Tabs.Root
                            className="cust-card shadow-none mb-0 c-w-100"
                            // defaultValue={showVictimeTab(
                            //     route("victimes.show.plaintes", victime.id)
                            // )}
                            defaultValue={tab}
                            // value={showVictimeTab(route().current())}
                            value={tab}
                            orientation="horizontal"
                        >
                            <div className="cust-card-header p-0-forced bg-none">
                                <Tabs.List aria-label="More details">
                                    <Tabs.Trigger
                                        // disabled={
                                        //     showVictimeTab(
                                        //         route().current()
                                        //     ) === "plaintes"
                                        // }
                                        disabled={tab === "plaintes"}
                                        value="plaintes"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route(
                                        //             "victimes.show.plaintes",
                                        //             victime.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //             preserveState: true,
                                        //         }
                                        //     )
                                        // }
                                        // preserveScroll
                                        onClick={(e) => setTab("plaintes")}
                                    >
                                        {`${t("Cases")} (${
                                            victime.get_plaintes_relation_count
                                        })`}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        // disabled={
                                        //     showVictimeTab(
                                        //         route().current()
                                        //     ) === "famille"
                                        // }
                                        disabled={tab === "famille"}
                                        value="famille"
                                        // preserveScroll
                                        // onClick={(e) =>
                                        //     router.visit(
                                        //         route(
                                        //             "victimes.show.membres",
                                        //             victime.id
                                        //         ),
                                        //         {
                                        //             preserveScroll: true,
                                        //             preserveState: true,
                                        //         }
                                        //     )
                                        // }
                                        onClick={(e) => setTab("famille")}
                                    >
                                        {`${t("Membres de famille")} (${
                                            victime.get_membres_relation_count
                                        })`}
                                    </Tabs.Trigger>
                                </Tabs.List>
                            </div>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="famille"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <MembresTab />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="plaintes"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <PlaintesTab />
                                </Suspense>
                            </Tabs.Content>
                        </Tabs.Root>
                    </div>
                </Container>
            </section>
        </>
    );
};

VictimesShowPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdVictimesShow}
        />
    </AppLayout>
);

export default VictimesShowPage;
