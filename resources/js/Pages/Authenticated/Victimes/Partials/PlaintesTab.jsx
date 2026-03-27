import { useEffect, useContext, useRef, useState } from "react";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import Select from "react-select";
// import * as Tabs from "@radix-ui/react-tabs";
import { useLaravelReactI18n } from "laravel-react-i18n";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import { SubMenuContext } from "@/Components/Main/Main";
import CustPagination from "@/Components/Pagination/CustPagination";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import { capitalize, showAuthorAge, showSexe } from "@/Helpers/Helpers";

const PlaintesTab = () => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    const auth = usePage().props.auth;

    // const openSubMenu = useContext(SubMenuContext);

    // const initialData = {
    //     pourcentage: "",
    //     statut: true,
    // };

    const inertiaPage = usePage();
    const page = usePage();
    // const victime = usePage().props.victime;

    // const [dat, setDat] = useState([]);

    // let plaintes = undefined;
    // let links = undefined;
    let plaintes = usePage().props.plaintes;
    // let links = usePage().props.plaintes;

    useEffect(() => {
        const timeoutID = setTimeout(() => {
            if (page.rememberedState) {
                router.reload({
                    only: ["plaintes"],
                    // headers: {
                    //     "x-inertia-partial-component": inertiaPage.component, // add this header
                    //     "x-BPM": "bpm-plaintes",
                    //     version: inertiaPage.version || "not-found",
                    //     component: inertiaPage.component,
                    // },
                });
                // plaintes = usePage().props.plaintes.data;
            }
        }, 0);

        return () => clearTimeout(timeoutID);

        // router.reload({
        //     only: ["plaintes"],
        //     headers: {
        //         "x-inertia-partial-component": inertiaPage.component, // add this header
        //         "x-BPM": "bpm-plaintes",
        //         version: inertiaPage.version || "not-found",
        //         component: inertiaPage.component,
        //     },
        // });

        // router.reload(route("victimes.show", victime.id), {
        //     only: ["plaintes"],
        // });
    }, []);

    // useEffect(() => {
    //     console.log(plaintes);
    // }, [plaintes]);

    // const plaintes = usePage().props.plaintes.data;
    // const links = usePage().props.plaintes.links;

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
            {/* <form onSubmit={(e) => console.log("Submitted: ", e)}> */}
            <div className="cust-card shadow-none">
                <div className="cust-card-header flex-column bg-white">
                    <h5
                        style={{
                            margin: "0",
                            // fontWeight: "450",
                            color: "var(--color-txt)",
                        }}
                    >
                        Dossiers
                    </h5>
                    {/* {plaintes} */}

                    {/* <hr /> */}
                </div>
                {plaintes && plaintes.data.length > 0 && (
                    <>
                        <div className="cust-card-body cust-shadow">
                            <div className="col-lg-12 p-0-forced">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Dossier no.</th>
                                            <th>Infractions</th>
                                            <th>Plaignant</th>
                                            <th>Zone incident</th>
                                            <th>Date incident</th>

                                            <th>Nbre d'auteurs présumés</th>
                                            <th>Statut</th>
                                            <th>Date dossier</th>
                                            <th></th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {plaintes.data.map((plt, index) => (
                                            <tr key={`${index}_${plt.id}`}>
                                                <td className="title__report__col text-nowrap">
                                                    <span
                                                        href="#"
                                                        className="name__ctn align-items-center"
                                                    >
                                                        <span className="img__ctn">
                                                            <span className="icon-newspaper"></span>
                                                        </span>
                                                        <span className="text__ctn">
                                                            <h5>
                                                                <Link
                                                                    preserveScroll
                                                                    href={route(
                                                                        "plaintes.show",
                                                                        plt.id
                                                                    )}
                                                                >
                                                                    {`${plt.plt_reference}`}
                                                                </Link>
                                                            </h5>
                                                        </span>
                                                    </span>
                                                </td>
                                                <td
                                                    className={
                                                        "__red__flag c-fw-700"
                                                    }
                                                >
                                                    {plt.get_violences_relation?.map(
                                                        (vio, index) =>
                                                            `${vio.vio_nom}${
                                                                plt.get_violences_relation_count -
                                                                    1 !==
                                                                index
                                                                    ? ","
                                                                    : ""
                                                            } `
                                                    )}
                                                </td>
                                                <td className="c-w-130px">
                                                    {plt.get_plaignant_relation ? (
                                                        <Link
                                                            preserveScroll
                                                            href={route(
                                                                "plaignants.show",
                                                                plt
                                                                    .get_plaignant_relation
                                                                    .id
                                                            )}
                                                            className="c-fw-700"
                                                            style={{
                                                                color: "var(--color-dark)",
                                                            }}
                                                        >
                                                            {`${plt.get_plaignant_relation.fm_nom} ${plt.get_plaignant_relation.fm_prenom}`}
                                                        </Link>
                                                    ) : (
                                                        "--"
                                                    )}
                                                </td>
                                                <td className="c-w-100px">
                                                    {plt.inc_zone}
                                                </td>
                                                <td>{plt.inc_datetime}</td>

                                                <td>
                                                    {plt.author_nbre ===
                                                    "unknown" ? (
                                                        <span className="cust-badge n-a">
                                                            {"Inconnu"}
                                                        </span>
                                                    ) : (
                                                        <span className="cust-badge">
                                                            {
                                                                plt.get_auteurs_presumes_relation_count
                                                            }
                                                        </span>
                                                    )}
                                                </td>
                                                <td>{"--"}</td>
                                                <td className="">
                                                    {new Date(
                                                        plt.plt_date_entretien
                                                    ).toLocaleDateString(
                                                        "fr",
                                                        options
                                                    )}
                                                </td>

                                                <td className="">
                                                    <DropdownMenu.Root
                                                        modal={false}
                                                    >
                                                        <DropdownMenu.Trigger
                                                            asChild
                                                            disabled={
                                                                auth.permissions.includes(
                                                                    "dossiers.proces-verbaux.create"
                                                                ) ||
                                                                auth.permissions.includes(
                                                                    "dossiers.read"
                                                                ) ||
                                                                auth.permissions.includes(
                                                                    "dossiers.update"
                                                                ) ||
                                                                auth.permissions.includes(
                                                                    "dossiers.delete"
                                                                )
                                                                    ? false
                                                                    : true
                                                            }
                                                        >
                                                            <button
                                                                className="IconButton"
                                                                aria-label="Options pour les officiers"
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
                                                            {auth.permissions.includes(
                                                                "dossiers.proces-verbaux.create"
                                                            ) && (
                                                                <>
                                                                    <DropdownMenu.Item
                                                                        className={`DropdownMenuItem`}
                                                                        onClick={() =>
                                                                            router.visit(
                                                                                route(
                                                                                    "dossiers.proces-verbaux.dresser",
                                                                                    plt.id
                                                                                ),
                                                                                {
                                                                                    preserveScroll: true,
                                                                                }
                                                                            )
                                                                        }
                                                                    >
                                                                        <span className="icon-tag"></span>
                                                                        Dresser
                                                                        procès
                                                                        verbal
                                                                    </DropdownMenu.Item>
                                                                    <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                                                </>
                                                            )}

                                                            {auth.permissions.includes(
                                                                "dossiers.read"
                                                            ) && (
                                                                <DropdownMenu.Item
                                                                    className={`DropdownMenuItem`}
                                                                    onClick={() =>
                                                                        router.visit(
                                                                            route(
                                                                                "plaintes.show",
                                                                                plt.id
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
                                                            )}
                                                            {/* <DropdownMenu.Separator></DropdownMenu.Separator> */}

                                                            {auth.permissions.includes(
                                                                "dossiers.update"
                                                            ) && (
                                                                <DropdownMenu.Item
                                                                    className={`DropdownMenuItem`}
                                                                    onClick={() =>
                                                                        router.visit(
                                                                            route(
                                                                                "plaintes.edit",
                                                                                plt.id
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
                                                            )}

                                                            {auth.permissions.includes(
                                                                "dossiers.delete"
                                                            ) && (
                                                                <DropdownMenu.Item
                                                                    // disabled={
                                                                    //     get_roles_relation[0]
                                                                    //         .role_deletable ===
                                                                    //     0
                                                                    // }
                                                                    className="DropdownMenuItem"
                                                                    onClick={(
                                                                        e
                                                                    ) =>
                                                                        handleShowDeleteItemModal(
                                                                            e,
                                                                            plt.id,
                                                                            `${plt.plt_reference}`
                                                                        )
                                                                    }
                                                                >
                                                                    <span className="icon-tag"></span>
                                                                    Supprimer
                                                                </DropdownMenu.Item>
                                                            )}
                                                        </DropdownMenu.Content>
                                                    </DropdownMenu.Root>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {plaintes.links.length > 3 && (
                            <div className="cust-card-footer mt-15px no-bg p-0-forced">
                                <div className="col-lg-12 p-0-forced d-flex justify-content-start">
                                    <CustPagination
                                        links={plaintes.links}
                                        preservingState={true}
                                    />
                                </div>
                            </div>
                        )}
                    </>
                )}

                {plaintes !== undefined && plaintes.data.length === 0 && (
                    <div className="cust-card-body cust-m-h-200">
                        <div className="col-lg-12 p-0-forced">
                            <h5>Pas de dossiers liés à la victime.</h5>
                        </div>
                    </div>
                )}

                {plaintes === undefined && (
                    <div className="cust-card-body">
                        <div className="col-lg-12 p-0-forced">
                            <h5>Chargement des dossiers...</h5>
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

export default PlaintesTab;
