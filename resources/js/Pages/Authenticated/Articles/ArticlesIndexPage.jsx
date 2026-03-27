import "../../../../css/admin/posts/tables.css";
import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import parse from 'html-react-parser';
import { Head, Link, router, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleCloseSubMenu,
    capitalize,
    scrollToTop,
    showArticleStatus,
    showArticlePublished,
} from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";

import Button from "react-bootstrap/Button";
import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import CustPagination from "@/Components/Pagination/CustPagination";
import Container from "@/Components/Main/Container";
import DeleteConfirmDialog from "@/Components/Dialogs/DeleteConfirmDialog";
import ManageAccessDialog from "@/Components/Dialogs/ManageAccessDialog";


// import NoProductAlert from "./Partials/NoProductAlert";

const title = "Liste des articles";
const coversPath = "../../../public/storage/couvertures/";


// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdArticlesIndex = [
    // {
    //     text: "Rapports",
    //     link: "articles.index",
    // },
    // The latest will be the title page text
];

const RapportsIndexPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    // const { devises, flash } = usePage().props;
    // const {
    //     data, links
    //   } = devises;

    const articles = usePage().props.articles.data;
    const links = usePage().props.articles.links;

    const [isOpen, setIsOpen] = useState(false);
    const [accessIsOpen, setAccessIsOpen] = useState(false);

    let [itemIdToDelete, setItemIdToDelete] = useState("");
    let [itemNameToDelete, setItemNameToDelete] = useState("");

    let [roleId, setRoleId] = useState("");
    let [roleName, setRoleName] = useState("");

    useEffect(() => {
        screenLoaderFadeOutAnimation();
        handleCloseSubMenu();
        // console.log(devises);
        scrollToTop();
    }, []);

    const closeModal = () => {
        setIsOpen(false);
    };

    const handleShowDeleteItemModal = (e, itemIdToDelete, itemNameToDelete) => {
        e.preventDefault();
        setItemIdToDelete(itemIdToDelete);
        setItemNameToDelete(itemNameToDelete);
        setIsOpen(true);
    };

    const handleConfirmDeleteItem = (e, articleId) => {
        e.preventDefault();
        router.delete(route("admin.articles.destroy", articleId));

        setIsOpen(false);
    };

    // const options = {
    //     hour: "numeric",
    //     minute: "2-digit",
    //     weekday: "short",
    //     year: "numeric",
    //     month: "long",
    //     day: "numeric",
    // };

    const options = {
        // weekday: "short",
        year: "numeric",
        month: "long",
        day: "numeric",
        // time: "short",
    };


    let getImageUrl = (name, cover = false) => {
        // return new URL(`/resources/images/${name}`, import.meta.url).href
        if (cover) {
            return new URL("../../../../../storage/couvertures/" + name, import.meta.url).href
        }
        else {
            return new URL("../../../../../imgs/" + name, import.meta.url).href;
            // console.log(new URL("../../../../../public/imgs/" + name, import.meta.url).href);
        }
    }

    return (
        <>
            <Head title={title} />

            {isOpen && (
                <DeleteConfirmDialog
                    isOpen={isOpen}
                    onSetIsOpen={setIsOpen}
                    heading={t(
                        'Are you sure you want to delete the ":articleTitle" article ?',
                        { articleTitle: itemNameToDelete }
                    )}
                    buttonText={t("Delete article")}
                    itemIdToDelete={itemIdToDelete}
                    onHandleConfirmDelete={handleConfirmDeleteItem}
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

                                <div className="recherche__ctn">
                                    <form action="">
                                        <div className="form-group">
                                            <input
                                                disabled
                                                type="text"
                                                placeholder="Rechercher un article"
                                                className="input-brand-sm form-control br-xs"
                                            />
                                        </div>
                                    </form>
                                </div>
                                <div className="actions__btn__ctn ms-auto">
                                    {/* {auth.permissions.includes(
                                        "articles.create"
                                    ) && ( */}
                                    <Link
                                        preserveScroll
                                        href={route("admin.articles.create")}
                                        className="btn btn-brand-xs br-brand"
                                    >
                                        {/* <span className={"icon-avatar"}></span>{" "} */}
                                        Rédiger un article
                                    </Link>
                                    {/* )} */}
                                </div>
                            </div>

                            {/* {data.length && ( */}
                            {articles.length > 0 && (
                                <>
                                    <div className="cust-card-body cust-shadow">
                                        <div className="col-lg-12 p-0-forced">
                                            <table className="table table-responsive">
                                                <thead>
                                                    <tr>
                                                        <th>Titre</th>
                                                        <th>Extrait</th>
                                                        {/* <th>Slug</th> */}
                                                        <th>Rubriques</th>
                                                        <th>Publication</th>
                                                        <th>Statut</th>
                                                        <th>A la une</th>

                                                        <th
                                                            style={{
                                                                width: "150px",
                                                            }}
                                                        >
                                                            Auteurs
                                                        </th>
                                                        <th
                                                            style={{
                                                                width: "130px",
                                                            }}
                                                        >
                                                            Date
                                                        </th>

                                                        <th></th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {articles.map(
                                                        (
                                                            {
                                                                ID,
                                                                post_cover,
                                                                post_name,
                                                                post_title,
                                                                post_excerpt,
                                                                post_content,
                                                                post_date,
                                                                post_modified,
                                                                post_status,
                                                                post_published,
                                                                post_type,
                                                                post_laune,
                                                                get_categories_relation,
                                                                get_author_relation,
                                                            },
                                                            index
                                                        ) => (
                                                            <tr
                                                                key={`${ID}_${index}`}
                                                            >
                                                                <td className="title__report__col">
                                                                    <span
                                                                        href="#"
                                                                        className="name__ctn align-items-center"
                                                                    >
                                                                        <span className="img__ctn">
                                                                            {/* {post_cover} */}
                                                                            {/* <span className="icon-newspaper"></span> */}
                                                                            {/* <img src={`${coversPath}${post_cover}`}/> */}
                                                                            <img src={post_cover !== "no-cover.jpg" ? getImageUrl(post_cover, true) : getImageUrl(post_cover)}/>
                                                                        </span>
                                                                        <span className="text__ctn">
                                                                            <h5>
                                                                                <Link
                                                                                    preserveScroll
                                                                                    href={route(
                                                                                        "admin.articles.show",
                                                                                        ID
                                                                                    )}
                                                                                >
                                                                                    {`${post_title.substring(
                                                                                        0,
                                                                                        50
                                                                                    )}${"..."}`}
                                                                                </Link>
                                                                            </h5>
                                                                            {/* <span
                                                                                style={{
                                                                                    fontSize:
                                                                                        ".9em",
                                                                                }}
                                                                            >
                                                                                {
                                                                                    plg.fm_adresse
                                                                                }
                                                                            </span> */}
                                                                        </span>
                                                                    </span>
                                                                </td>
                                                                <td>{`${
                                                                    post_excerpt
                                                                        ? parse(
                                                                              post_excerpt
                                                                          ).substring(
                                                                              0,
                                                                              40
                                                                          ) +
                                                                          "..."
                                                                        : "--"
                                                                }`}</td>
                                                                {/* <td>
                                                                    <span
                                                                        style={{
                                                                            fontSize: ".9em",
                                                                            background: "var(--color-txt)",
                                                                            color: "var(--color-light-bg)"
                                                                        }}
                                                                    >
                                                                        {
                                                                            post_name
                                                                        }
                                                                    </span>
                                                                </td> */}
                                                                {/* <td>{parse(post_content)}</td> */}

                                                                {/* <td>
                                                                    <h5>
                                                                        <Link
                                                                            href={route(
                                                                                "articles.show",
                                                                                id
                                                                            )}
                                                                        >
                                                                            {
                                                                                rpt_titre
                                                                            }
                                                                        </Link>
                                                                    </h5>
                                                                </td> */}

                                                                <td
                                                                    className={
                                                                        "__normal__flag c-fw-700 c-w-100px"
                                                                    }
                                                                >
                                                                    {get_categories_relation?.map(
                                                                        (
                                                                            rub,
                                                                            index
                                                                        ) =>
                                                                            `${parse(
                                                                                rub.rub_libelle
                                                                            )}${
                                                                                get_categories_relation.length -
                                                                                    1 !==
                                                                                index
                                                                                    ? ","
                                                                                    : ""
                                                                            } `
                                                                    )}
                                                                    {get_categories_relation.length ===
                                                                        0 && (
                                                                        <span className="cust-badge n-a __flag__warning">
                                                                            Non
                                                                            classé
                                                                        </span>
                                                                    )}
                                                                </td>

                                                                <td>
                                                                    <span
                                                                        className={`cust-badge ${showArticlePublished(
                                                                            post_published
                                                                        )}`}
                                                                    >
                                                                        {capitalize(
                                                                            t(
                                                                                showArticlePublished(
                                                                                    post_published
                                                                                )
                                                                            )
                                                                        )}
                                                                    </span>
                                                                </td>
                                                                <td>
                                                                    <span
                                                                        className={`cust-badge ${showArticleStatus(
                                                                            post_status
                                                                        )}`}
                                                                    >
                                                                        {capitalize(
                                                                            t(
                                                                                showArticleStatus(
                                                                                    post_status
                                                                                )
                                                                            )
                                                                        )}
                                                                    </span>
                                                                </td>

                                                                <td>{post_laune ? (<span className="cust-badge">A la une</span>) : "--" }</td>

                                                                {/* <td>
                                                                    {get_author_relation
                                                                        ? `${get_author_relation.name}`
                                                                        : "--"}
                                                                </td> */}

                                                                <td>
                                                                    {get_author_relation
                                                                        ? `${get_author_relation.name}`
                                                                        : "--"}
                                                                </td>
                                                                <td>
                                                                    {new Date(
                                                                        post_date
                                                                    ).toLocaleTimeString(
                                                                        "fr",
                                                                        // "en-US",
                                                                        options
                                                                    )}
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
                                                                                <span
                                                                                    style={{
                                                                                        fontWeight:
                                                                                            "bold",
                                                                                    }}
                                                                                    className="icon-more-horizontal1"
                                                                                ></span>
                                                                            </button>
                                                                        </DropdownMenu.Trigger>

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
                                                                                // disabled={
                                                                                //     role_deletable ===
                                                                                //     0
                                                                                // }
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "admin.articles.show",
                                                                                            ID
                                                                                        ),
                                                                                        {
                                                                                            preserveScroll: true,
                                                                                        }
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-eye"></span>
                                                                                Consulter
                                                                            </DropdownMenu.Item>
                                                                            <DropdownMenu.Item
                                                                                // disabled={
                                                                                //     role_deletable ===
                                                                                //     0
                                                                                // }
                                                                                className={`DropdownMenuItem`}
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    router.visit(
                                                                                        route(
                                                                                            "admin.articles.edit",
                                                                                            ID
                                                                                        ),
                                                                                        {
                                                                                            preserveScroll: true,
                                                                                        }
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-edit-3"></span>
                                                                                Modifier
                                                                            </DropdownMenu.Item>

                                                                            <DropdownMenu.Item
                                                                                className="DropdownMenuItem"
                                                                                onClick={(
                                                                                    e
                                                                                ) =>
                                                                                    handleShowDeleteItemModal(
                                                                                        e,
                                                                                        ID,
                                                                                        `${post_title}`
                                                                                    )
                                                                                }
                                                                            >
                                                                                <span className="icon-trash-2"></span>
                                                                                Supprimer
                                                                            </DropdownMenu.Item>
                                                                            {/* <DropdownMenu.Separator className="DropdownMenuSeparator" /> */}
                                                                        </DropdownMenu.Content>
                                                                    </DropdownMenu.Root>
                                                                </td>
                                                            </tr>
                                                        )
                                                    )}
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

                            {articles.length === 0 && (
                                <div className="cust-card-body cust-m-h-200">
                                    <div className="col-lg-12 p-0">
                                        <h5>Pas encore d'articles rédigés.</h5>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </Container>
            </section>
        </>
    );
};

RapportsIndexPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdArticlesIndex}
        />
    </AppLayout>
);

export default RapportsIndexPage;
