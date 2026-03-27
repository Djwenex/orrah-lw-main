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

const title = "Dossier no.: ";

const breadcrumdPlaintesShow = [
    // The latest will be the title page text
    {
        text: "Dossiers",
        link: "plaintes.index",
    },
];

const PlaintesShowPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;
    const AuteursTab = lazy(() => import("./Partials/AuteursTab"));
    const ProcesTab = lazy(() => import("./Partials/ProcesTab"));

    const plainte = usePage().props.plainte;
    // const links = usePage().props.auteursPresumes.links;

    const [tab, setTab] = useState("auteurs");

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
    }, []);

    const options = {
        // timeStyle: "medium",
        hour: "numeric",
        minute: "2-digit",
        weekday: "short",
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
            <Head title={`${title} ${plainte.plt_reference}`} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        "Are you sure you want to delete the plaint :plaintRef ?",
                        {
                            plaintRef: itemNameToDelete,
                        }
                    )}
                    buttonText={t("Delete plaint")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
                    onCloseModal={closeModal}
                />
            )}

            <section className="__show main__info">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <div className="cust-card shadow-none">
                            <div className="cust-card-body cust-shadow d-flex flex-column">
                                {/* <div className="ctn__test d-flex"> */}
                                <div className="col-md-12 p-0">
                                    <div className="form-row d-flex __row d-flex c-w-100">
                                        <div
                                            className={`col-md-6 col-sm-6 d-flex p-0 me-10px`}
                                        >
                                            <div
                                                className={`col-md-6 col-sm-6 p-0 me-10px`}
                                            >
                                                <h6 className="title__row">
                                                    Dossier no.
                                                </h6>
                                            </div>
                                            <div
                                                className={`col-md-6 col-sm-6 p-0`}
                                            >
                                                <span className="cust-badge c-fw-700">
                                                    {plainte.plt_reference}
                                                </span>
                                            </div>
                                        </div>
                                        <div
                                            className={`col-md-6 col-sm-6 d-flex p-0 justify-content-end`}
                                        >
                                            {/* <h6 className="title__row">
                                                Référence
                                            </h6> */}
                                            <small
                                                style={{ marginBottom: "0" }}
                                            >
                                                <strong>
                                                    Date d'entretien:{" "}
                                                </strong>{" "}
                                                {new Date(
                                                    plainte.plt_date_entretien
                                                ).toLocaleDateString(
                                                    "fr",
                                                    optionsEnregistrement
                                                )}
                                            </small>
                                            {/* <div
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
                                                    {plainte.plt_reference}
                                                </span>
                                            </div> */}
                                        </div>
                                    </div>
                                    <hr />

                                    <div className="form-row d-flex">
                                        <div
                                            className={`col-md-6 col-sm-6 p-0 me-10px`}
                                        >
                                            {/* <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop:
                                                        "10px !important",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Info plaignant{" "}
                                            </h5> */}
                                            {/* <hr /> */}
                                            {plainte.get_plaignant_relation && (
                                                <div
                                                    className="form-row d-flex c-w-100 __row"
                                                    style={
                                                        {
                                                            // marginTop: "10px !important",
                                                        }
                                                    }
                                                >
                                                    <div
                                                        className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                    >
                                                        <h6
                                                            className="title__row"
                                                            style={{
                                                                color: "var(--color-txt)",
                                                            }}
                                                        >
                                                            Plaignant
                                                        </h6>
                                                    </div>
                                                    <div
                                                        className={`col-md-6 col-sm-6 p-0 `}
                                                    >
                                                        <h6 className="sub__title__row">
                                                            <Link
                                                                preserveScroll
                                                                href={route(
                                                                    "plaignants.show",
                                                                    plainte
                                                                        .get_victime_relation
                                                                        .id
                                                                )}
                                                            >{`[${
                                                                plainte
                                                                    .get_plaignant_relation
                                                                    .fm_plg_reference
                                                            }] ${plainte.get_plaignant_relation.fm_nom.toUpperCase()} ${
                                                                plainte
                                                                    .get_plaignant_relation
                                                                    .fm_prenom
                                                            }`}</Link>
                                                        </h6>
                                                        <p className="p__row">
                                                            {
                                                                plainte
                                                                    .get_plaignant_relation
                                                                    .fm_adresse
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            )}

                                            <div
                                                className="form-row d-flex c-w-100 __row"
                                                style={
                                                    {
                                                        // marginTop: "10px !important",
                                                    }
                                                }
                                            >
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6
                                                        className="title__row"
                                                        style={{
                                                            color: "var(--color-txt)",
                                                        }}
                                                    >
                                                        Victime
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <h6 className="sub__title__row">
                                                        <Link
                                                            preserveScroll
                                                            href={route(
                                                                "dossiers.victimes.show",
                                                                plainte
                                                                    .get_victime_relation
                                                                    .id
                                                            )}
                                                        >
                                                            {`[${
                                                                plainte
                                                                    .get_victime_relation
                                                                    .vic_reference
                                                            }] ${plainte.get_victime_relation.vic_nom.toUpperCase()} ${
                                                                plainte
                                                                    .get_victime_relation
                                                                    .vic_prenom
                                                            }`}
                                                        </Link>
                                                        {!plainte.get_plaignant_relation && (
                                                            <span className="cust-badge">
                                                                Plaignant
                                                            </span>
                                                        )}
                                                    </h6>

                                                    <p className="p__row">{`${capitalize(
                                                        t(
                                                            plainte
                                                                .get_victime_relation
                                                                .get_nationalite_relation
                                                                .nationalite
                                                        )
                                                    )}, 16 ans`}</p>
                                                    <br />
                                                    <p className="p__row">
                                                        {`${
                                                            plainte
                                                                .get_victime_relation
                                                                .vic_adresse
                                                        }, ${
                                                            plainte
                                                                .get_victime_relation
                                                                .vic_code_postal !==
                                                            null
                                                                ? plainte
                                                                      .get_victime_relation
                                                                      .vic_code_postal
                                                                : ""
                                                        }`}
                                                    </p>
                                                    <p className="p__row">
                                                        {`${
                                                            plainte
                                                                .get_victime_relation
                                                                .vic_ville !==
                                                            null
                                                                ? plainte
                                                                      .get_victime_relation
                                                                      .vic_ville
                                                                : ""
                                                        }, ${
                                                            plainte
                                                                .get_victime_relation
                                                                .get_pays_adresse_relation
                                                                .name
                                                        } (${
                                                            plainte
                                                                .get_victime_relation
                                                                .get_pays_adresse_relation
                                                                .code
                                                        })`}
                                                    </p>
                                                </div>
                                            </div>
                                            <div
                                                className="form-row d-flex c-w-100 __row"
                                                style={
                                                    {
                                                        // marginTop: "10px !important",
                                                    }
                                                }
                                            >
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6
                                                        className="title__row"
                                                        style={{
                                                            color: "var(--color-txt)",
                                                        }}
                                                    >
                                                        Point d'évaluation
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <h6
                                                        className="title__row"
                                                        style={{
                                                            marginBottom:
                                                                "10px",
                                                        }}
                                                    >
                                                        {`Etats émotionnels de la victime en début de l'entretien`}
                                                    </h6>

                                                    <p className="p__row">
                                                        {plainte.get_etats_emotionnel_relation
                                                            ?.filter(
                                                                (ee) =>
                                                                    ee.pivot
                                                                        .quand ===
                                                                    "start"
                                                            )
                                                            .map(
                                                                (ee, index) =>
                                                                    `${
                                                                        ee.ee_designation
                                                                    }${
                                                                        plainte.get_etats_emotionnel_relation?.filter(
                                                                            (
                                                                                ee
                                                                            ) =>
                                                                                ee
                                                                                    .pivot
                                                                                    .quand ===
                                                                                "start"
                                                                        ).length -
                                                                            1 !==
                                                                            index
                                                                            ? ","
                                                                            : "."
                                                                    } `
                                                            )}
                                                    </p>
                                                    <br />
                                                    <h6
                                                        className="title__row"
                                                        style={{
                                                            marginBottom:
                                                                "10px",
                                                        }}
                                                    >
                                                        {`Etats émotionnels de la victime à la fin de l'entretien`}
                                                    </h6>
                                                    <p className="p__row">
                                                        {plainte.get_etats_emotionnel_relation
                                                            ?.filter(
                                                                (ee) =>
                                                                    ee.pivot
                                                                        .quand ===
                                                                    "end"
                                                            )
                                                            .map(
                                                                (ee, index) =>
                                                                    `${
                                                                        ee.ee_designation
                                                                    }${
                                                                        plainte.get_etats_emotionnel_relation?.filter(
                                                                            (
                                                                                ee
                                                                            ) =>
                                                                                ee
                                                                                    .pivot
                                                                                    .quand ===
                                                                                "end"
                                                                        ).length -
                                                                            1 !==
                                                                            index
                                                                            ? ","
                                                                            : "."
                                                                    } `
                                                            )}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                        <div
                                            className={`col-md-6 col-sm-6 p-0`}
                                        >
                                            {/* <hr /> */}
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Détail sur l'incident{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <div
                                                className="form-row d-flex c-w-100 __row"
                                                style={
                                                    {
                                                        // marginTop: "10px !important",
                                                    }
                                                }
                                            >
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px`}
                                                >
                                                    <h6 className="title__row">
                                                        Zone de l'incident
                                                    </h6>
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    <p className="p__row">
                                                        {plainte.inc_zone}
                                                    </p>
                                                </div>
                                            </div>
                                            <div className="form-row d-flex c-w-100 __row">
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
                                                        {/* {plainte.inc_datetime} */}
                                                        {/* {new Date(
                                                            plainte.inc_datetime
                                                        ).toLocaleDateString(
                                                            "fr",
                                                            options
                                                        )} */}
                                                        {new Date(
                                                            plainte.inc_datetime
                                                        ).toLocaleTimeString(
                                                            "fr",
                                                            // "en-US",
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
                                                    {/* <p>Delmas 31</p> */}
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    {/* <h5>Lieu</h5> */}
                                                    {/* {plainte.plt_prec_vic_vbg} */}
                                                    <p className="p__row">
                                                        {`${capitalize(
                                                            t(
                                                                plainte.inc_ailleurs
                                                            )
                                                        )}${
                                                            plainte.inc_ailleurs ===
                                                            "yes"
                                                                ? `! ${plainte.inc_ailleurs_ou}`
                                                                : ""
                                                        }`}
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
                                                    {/* <p>Delmas 31</p> */}
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 `}
                                                >
                                                    {/* <h5>Lieu</h5> */}
                                                    <p className="p__row">
                                                        {`${capitalize(
                                                            t(
                                                                plainte.plt_prec_vic_vbg
                                                            )
                                                        )}${
                                                            plainte.plt_prec_vic_vbg ===
                                                            "yes"
                                                                ? `! ${plainte.plt_vic_vbg_type}`
                                                                : ""
                                                        }`}
                                                    </p>
                                                </div>
                                            </div>

                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        Types de violences
                                                    </h6>
                                                    {/* <p>Delmas 31</p> */}
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    <ul className="violences__ctn d-flex flex-column p-0 m-0">
                                                        {plainte
                                                            .get_violences_relation
                                                            .length > 0 &&
                                                            plainte.get_violences_relation.map(
                                                                (
                                                                    vio,
                                                                    index
                                                                ) => (
                                                                    <li
                                                                        key={
                                                                            index
                                                                        }
                                                                        className="list__item"
                                                                    >
                                                                        {
                                                                            vio.vio_nom
                                                                        }
                                                                    </li>
                                                                )
                                                            )}
                                                    </ul>
                                                </div>
                                            </div>

                                            {/* <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop:
                                                        "10px !important",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                Informations sur les auteurs presumes{" "}
                                            </h5> */}
                                            <div className="form-row d-flex c-w-100 __row">
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0 me-10px `}
                                                >
                                                    <h6 className="title__row">
                                                        Nombre d'auteurs
                                                        présumés
                                                    </h6>
                                                    {/* <p>Delmas 31</p> */}
                                                </div>
                                                <div
                                                    className={`col-md-6 col-sm-6 p-0`}
                                                >
                                                    {plainte.author_nbre ===
                                                    "unknown" ? (
                                                        <span className="cust-badge n-a">
                                                            {"Inconnu"}
                                                        </span>
                                                    ) : (
                                                        <span className="cust-badge">
                                                            {
                                                                plainte.get_auteurs_presumes_relation_count
                                                            }
                                                        </span>
                                                    )}
                                                </div>
                                            </div>

                                            {/* <hr /> */}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row cust-m-height ctn-br-rad body-before d-flex">
                        <Tabs.Root
                            className="cust-card shadow-none mb-0 c-w-100"
                            // defaultValue={showProfileTab(route().current())}
                            defaultValue={tab}
                            // value={showProfileTab(route().current())}
                            value={tab}
                            orientation="horizontal"
                        >
                            <div className="cust-card-header p-0-forced bg-none">
                                <Tabs.List aria-label="More details">
                                    <Tabs.Trigger
                                        value="auteurs"
                                        // onClick={() =>
                                        //     router.visit(route("auteurs.index"))
                                        // }
                                        onClick={() => setTab("auteurs")}
                                    >
                                        {`${t("Auteurs presumes")} (${
                                            plainte.get_auteurs_presumes_relation_count
                                        })`}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        disabled={true}
                                        value="documents"
                                        // onClick={() =>
                                        //     router.visit(route("auteurs.index"))
                                        // }
                                        onClick={() => setTab("documents")}
                                    >
                                        {`${t("Documents")} (${
                                            0
                                            // plainte.get_auteurs_presumes_relation_count
                                        })`}
                                    </Tabs.Trigger>
                                    <Tabs.Trigger
                                        // disabled={true}
                                        value="proces"
                                        // onClick={() =>
                                        //     router.visit(route("auteurs.index"))
                                        // }
                                        onClick={() => setTab("proces")}
                                    >
                                        {`${t("Procès verbaux")} (${
                                            // 0
                                            plainte.get_proces_verbaux_relation_count
                                        })`}
                                    </Tabs.Trigger>
                                </Tabs.List>
                            </div>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="auteurs"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <AuteursTab />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="proces"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProcesTab />
                                </Suspense>
                            </Tabs.Content>

                            {/* <Tabs.Content
                                className="cust-card shadow-none"
                                value="avatar"
                            >
                                New test
                            </Tabs.Content> */}
                        </Tabs.Root>
                    </div>
                </Container>
            </section>
        </>
    );
};

PlaintesShowPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdPlaintesShow}
        />
    </AppLayout>
);

export default PlaintesShowPage;
