import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import { SubMenuContext } from "@/Components/Main/Main";
import CustPagination from "@/Components/Pagination/CustPagination";
import { capitalize, showAuthorAge, showSexe } from "@/Helpers/Helpers";

const ProcesTab = () => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const openSubMenu = useContext(SubMenuContext);

    // const auteurs = auteursPresumes.data;
    // const links = auteursPresumes.links;
    const plainte = usePage().props.plainte;
    const proces = usePage().props.proces.data;
    const links = usePage().props.proces.links;

    // const { data, setData, post, processing, hasErrors, errors, isDirty } = useForm(initialData);

    const options = {
        // weekday: "short",
        year: "numeric",
        month: "numeric",
        day: "numeric",
        // time: "short",
    };

    return (
        <>
            {/* <form onSubmit={(e) => console.log("Submitted: ", e)}> */}
            <div className="cust-card shadow-none">
                <div className="cust-card-header d-flex flex-row bg-white">
                    <h5
                        style={{
                            margin: "0",
                            // fontWeight: "450",
                            color: "var(--color-txt)",
                        }}
                        className="me-auto"
                    >
                        Procès verbaux
                    </h5>
                    <div className="actions__btn__ctn d-flex ms-auto">
                        {proces.length > 0 && (
                            <Link
                                className="options__btn"
                                preserveScroll
                                href={route(
                                    "dossiers.proces-verbaux.dresser",
                                    plainte.id
                                )}
                            >
                                Dresser nouveau procès-verbal
                            </Link>
                        )}
                    </div>

                    {/* <hr /> */}
                </div>
                {proces.length > 0 && (
                    <>
                        <div className="cust-card-body cust-shadow">
                            <div className="col-lg-12 p-0-forced">
                                <table className="table table-responsive">
                                    <thead>
                                        <tr>
                                            <th>No. PV</th>
                                            <th>Date</th>
                                            {/* <th>Age</th> */}
                                            {/* <th>Adresse</th> */}
                                            {/* <th>Profession</th> */}
                                            {/* <th>Liens avec la victime</th> */}
                                            {/* <th>Date ajout</th> */}
                                            {/* <th></th> */}
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {proces.map((proces, index) => (
                                            <tr key={`${proces.id}`}>
                                                <td>
                                                    <h5>
                                                        <Link
                                                            preserveScroll
                                                            className="c-fw-700"
                                                            href={route(
                                                                "dossiers.proces-verbaux.show",
                                                                [
                                                                    proces
                                                                        .get_dossier_relation
                                                                        .id,
                                                                    proces.id,
                                                                ]
                                                            )}
                                                        >
                                                            {
                                                                proces.pv_reference
                                                            }
                                                        </Link>
                                                    </h5>
                                                </td>

                                                <td className="ms-auto">
                                                    {new Date(
                                                        proces.created_at
                                                    ).toLocaleDateString(
                                                        "fr",
                                                        options
                                                    )}
                                                </td>
                                                {/* <td>
                                                    <a
                                                        href={route(
                                                            "dossiers.proces-verbaux.imprimer",
                                                            [
                                                                proces
                                                                    .get_dossier_relation
                                                                    .id,
                                                                proces.id,
                                                                "download",
                                                            ]
                                                        )}
                                                    >
                                                        Telecharger
                                                    </a>
                                                </td> */}

                                                <td
                                                    // style={{ display: "none" }}
                                                    className=""
                                                >
                                                    <DropdownMenu.Root
                                                        modal={false}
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

                                                        <DropdownMenu.Content
                                                            className="DropdownMenuContent"
                                                            sideOffset={5}
                                                            align={"end"}
                                                            aria-modal={false}
                                                        >
                                                            {/* <DropdownMenu.Item
                                                                as="a"
                                                                className={`DropdownMenuItem`}
                                                                onClick={() =>
                                                                    router.visit(
                                                                        route(
                                                                            "dossiers.proces-verbaux.imprimer",
                                                                            [
                                                                                proces
                                                                                    .get_dossier_relation
                                                                                    .id,
                                                                                proces.id,
                                                                            ]
                                                                        ),
                                                                        {
                                                                            preserveScroll: true,
                                                                        }
                                                                    )
                                                                }
                                                            >
                                                                <span className="icon-tag"></span>
                                                                Imprimer PDF
                                                            </DropdownMenu.Item> */}
                                                            <DropdownMenu.Item
                                                            // className={`DropdownMenuItem`}
                                                            >
                                                                {/* <span className="icon-tag"></span> */}
                                                                {/* Imprimer */}
                                                                {/* <a href={"#"}>
                                                                    Imprimer
                                                                </a> */}
                                                                <a
                                                                    className={`DropdownMenuItem`}
                                                                    href={route(
                                                                        "dossiers.proces-verbaux.imprimer",
                                                                        [
                                                                            proces
                                                                                .get_dossier_relation
                                                                                .id,
                                                                            proces.id,
                                                                            "print"
                                                                        ]
                                                                    )}
                                                                    target="_blank"
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    Imprimer
                                                                </a>
                                                            </DropdownMenu.Item>
                                                            <DropdownMenu.Item
                                                            // className={`DropdownMenuItem`}
                                                            >
                                                                {/* <span className="icon-tag"></span> */}
                                                                {/* Imprimer */}
                                                                {/* <a href={"#"}>
                                                                    Imprimer
                                                                </a> */}
                                                                <a
                                                                    className={`DropdownMenuItem`}
                                                                    href={route(
                                                                        "dossiers.proces-verbaux.imprimer",
                                                                        [
                                                                            proces
                                                                                .get_dossier_relation
                                                                                .id,
                                                                            proces.id,
                                                                            "download",
                                                                        ]
                                                                    )}
                                                                    // target="_blank"
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    {t("Download")}
                                                                </a>
                                                            </DropdownMenu.Item>
                                                            <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                                            <DropdownMenu.Item
                                                                className={`DropdownMenuItem`}
                                                                onClick={() =>
                                                                    router.visit(
                                                                        route(
                                                                            "dossiers.proces-verbaux.show",
                                                                            [
                                                                                proces
                                                                                    .get_dossier_relation
                                                                                    .id,
                                                                                proces.id,
                                                                            ]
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
                                                                            "dossiers.proces-verbaux.destroy",
                                                                            [
                                                                                proces
                                                                                    .get_dossier_relation
                                                                                    .id,
                                                                                proces.id,
                                                                            ]
                                                                        ),
                                                                        {
                                                                            preserveScroll: true,
                                                                        }
                                                                    )
                                                                }
                                                            >
                                                                <span className="icon-tag"></span>
                                                                Supprimer
                                                            </DropdownMenu.Item>
                                                        </DropdownMenu.Content>
                                                    </DropdownMenu.Root>
                                                </td>
                                            </tr>
                                        ))}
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

                {proces.length === 0 && (
                    <div className="cust-card-body cust-m-h-200">
                        <div className="col-lg-12 p-0-forced">
                            <h5>
                                Pas d'procès verbaux dressés pour cette plainte.
                            </h5>

                            <Link
                                className="btn btn-brand-xs br-brand"
                                preserveScroll
                                href={route(
                                    "dossiers.proces-verbaux.dresser",
                                    plainte.id
                                )}
                            >
                                {/* <span className="icon-tag"></span> */}
                                Dresser procès-verbal
                            </Link>
                        </div>
                    </div>
                )}
                {/* <div className="cust-card-footer inner">
                        <span className="rounded__design__left"></span>
                        <span className="rounded__design__right"></span>
                        <div className="col-lg-12 p-0-forced">
                            <button
                                className="btn btn-brand-xs btn-br-xs"
                                type="submit"
                            >
                                {"Enregistrer"}
                            </button>
                        </div>
                    </div> */}
            </div>
            {/* </form> */}
        </>
    );
};

export default ProcesTab;
