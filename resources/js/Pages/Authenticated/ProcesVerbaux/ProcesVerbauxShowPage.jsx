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

const title = "Procès verbal ";

const breadcrumdPVShow = [
    {
        text: "Dossiers",
        link: "plaintes.index",
    },
    {
        text: "Procès verbaux",
        link: "dossiers.proces-verbaux.index",
    },
];

const ProcesVerbauxShowPage = ({ auth }) => {
    const { t } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;
    // const MembresTab = lazy(() => import("./Partials/MembresTab"));
    // const PlaintesTab = lazy(() => import("./Partials/PlaintesTab"));

    const proces = usePage().props.proces;
    // const links = usePage().props.auteursPresumes.links;

    // const membres = usePage().props.membres.data;
    // const membresLinks = usePage().props.membres.links;

    // const plaintes = usePage().props.plaintes.data;
    // const plaintesLinks = usePage().props.plaintes.links;

    const [tab, setTab] = useState("");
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
            <Head title={`${title} no.: ${proces.pv_reference}`} />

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
                            <div className="cust-card-body cust-shadow d-flex flex-column proces__v">
                                <div className="col-md-12 p-0">
                                    <div className="form-row d-flex">
                                        {/* Left side block */}
                                        {/* <a
                                            href={route(
                                                "dossiers.proces-verbaux.generate",
                                                [
                                                    proces.get_dossier_relation
                                                        .id,
                                                    proces.id,
                                                ]
                                            )}
                                            target="_blank"
                                        >Generate</a> */}
                                        <div
                                            className={`col-md-9 col-sm-9 p-0 me-10px`}
                                        >
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0 !important",
                                                    marginBottom:
                                                        "25px !important",
                                                }}
                                            >
                                                {`Procès verbal no. ${proces.pv_reference}`}{" "}
                                            </h5>

                                            <p className="mb-10px">
                                                L'an deux mille vingt-et-cinq.
                                            </p>
                                            {/* <br /> */}
                                            <p>
                                                Le{" "}
                                                <strong>
                                                    <u>25/10/10</u>
                                                </strong>
                                                ,
                                            </p>
                                            <p>
                                                A{" "}
                                                <strong>
                                                    <u>
                                                        Clercine 8,
                                                        Port-au-Prince, HAITI
                                                    </u>
                                                </strong>
                                                .
                                            </p>
                                            <br />
                                            <p>
                                                Nous,{" "}
                                                <strong>
                                                    <u>
                                                        {`${proces.opj_nom} ${proces.opj_prenom}`}
                                                    </u>
                                                </strong>
                                                ,
                                            </p>
                                            {/* <p>Nous, </p> */}
                                            <p>
                                                Officier de Police Judiciaire,
                                                en fonction a la Brigade de
                                                Protection des Mineurs de la
                                                Direction Centrale de la Police
                                                Judiciaire, de matricule:{" "}
                                                <strong>
                                                    <u>134-456-322-6</u>
                                                </strong>
                                                , et de CIN:{" "}
                                                <strong>
                                                    <u>134-456-322-6</u>
                                                </strong>
                                                .
                                            </p>
                                            <p>
                                                Assisté de:{" "}
                                                <strong>
                                                    <u>{`${proces.ass_nom}`}</u>
                                                </strong>{" "}
                                                de matricule:{" "}
                                                <strong>
                                                    <u>{`${proces.ass_nif}`}</u>
                                                </strong>{" "}
                                                et de CIN:{" "}
                                                <strong>
                                                    <u>{`${proces.ass_cin}`}</u>
                                                </strong>
                                                .
                                            </p>


                                            <p style={{ marginBottom: "0 !important" }}>Vu la constitution Haitienne de 1987 <strong><u>{ proces.pv_vu_const }</u></strong>. </p>

                            <p style={{margin: "0 !important"}}>Vu les articles 8 et 9 du Code d'Instruction Criminelle <strong><u>{ proces.pv_vu_art_8_9 }</u></strong>. </p>

                            <p style={{margin: "0 !important"}}>Vu la Convention relative aux droits de l'enfant signée, et
                                ratifiée par
                                Haiti <strong><u>{ proces.pv_vu_conv }</u></strong>.</p>

                            <p style={{margin: "0 !important"}}>Vu les articles 30 et 31 de la loi portant Création,
                                Organisation et Fonctionnement de la
                                                Police Nationale d'Haiti.</p>
                                            <br />

                            <p>Étant <strong><u>{ proces.pv_etant }</u></strong></p>
                            <p>Agissant : <strong><u>{ proces.pv_agissant }</u></strong></p>
                            <p>Procédons à l'audition de : <strong><u>{ proces.pv_audition_de }</u></strong></p>

                            <p>Qui nous déclare en : <strong><u>{ proces.pv_declare_en }</u></strong></p>
                            <br />
                            <p style={{ marginBottom: "0 !important" }}>Nom: <strong><u>{ proces.c_nom
                                        }</u></strong></p>
                            <p style={{ margin: "0 !important" }}>Prénom: <strong><u>{ proces.c_prenom }</u></strong></p>
                            <p style={{ margin: "0 !important" }}>Sexe: <strong><u>{t(proces.c_sexe)}</u></strong></p>
                            <p style={{ margin: "0 !important" }}>Lieu et date de naissance: <strong><u>{
                                        proces.c_lieu_naiss }, {new Date(
                                            proces.c_date_naiss
                                        ).toLocaleDateString(
                                            "fr",
                                            options
                                        )}</u></strong></p>
                            {/* <p style={{margin: "0 !important"}}>Nationalité: <strong><u>{t(proces.get_nationalite_relation?.nationalite)}</u></strong></p> */}

                            <p style={{margin: "0 !important"}}>Etat matrimonial: <strong><u>{
                                        t(proces.c_matrimonial) }</u></strong></p>
                            <p style={{margin: "0 !important"}}>NIF ou CIN: <strong><u>{ capitalize(t(proces.c_nif ?
                                        proces.c_nif : proces.c_cin)) }</u></strong></p>
                            <p style={{margin: "0 !important"}}>Adresse: <strong><u>{ capitalize(t(proces.c_adresse))
                                        }</u></strong></p>
                            <p style={{margin: "0 !important"}}>Tél: <strong><u>{ capitalize(t(proces.c_tel))
                                        }</u></strong></p>
                            <p style={{margin: "0 !important"}}>Profession: <strong><u>{ capitalize(t(proces.c_profession))
                                        }</u></strong></p>
                                        <br />
                            <p style={{ height: "100px" }}>Sur les faits: <strong><u>{
                                        capitalize(t(proces.pv_faits))
                                        }</u></strong></p>
                                        </div>

                                        {/* Right side block */}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="row cust-m-height ctn-br-rad body-before d-flex">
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
                    </div> */}
                </Container>
            </section>
        </>
    );
};

ProcesVerbauxShowPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} breadcrumbLinks={breadcrumdPVShow} />
    </AppLayout>
);

export default ProcesVerbauxShowPage;
