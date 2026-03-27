import "../../../css/admin/header/navigation.css";

import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import React, { Suspense, lazy, useEffect, useTransition } from "react";
import { Link, usePage } from "@inertiajs/react";
import MenuItem from "../Menu/MenuItem";
// import SubMenuContainer from "../Menu/SubMenuContainer";
// import SubMenuItemContainer from "../Menu/SubMenuItemContainer";
import SubMenuLink from "../Menu/SubMenuLink";
import Navigation from "./Navigation";
import { useLaravelReactI18n } from "laravel-react-i18n";

// import UserMenu from "../UserMenu/UserMenu";

const SubMenuContainer = lazy(() => {
    return new Promise((resolve) => {
        // setTimeout(() => {
        resolve(import("../Menu/SubMenuContainer"));
        // }, 5000);
    });
});

const SubMenuItemContainer = lazy(() => {
    return new Promise((resolve) => {
        // setTimeout(() => {
        resolve(import("../Menu/SubMenuItemContainer"));
        // }, 5000);
    });
});

const SidebarLeft = ({
    page,
    onShowSubMenu,
    onHideSubMenu,
    onHideSubMenuOnSubMenuLinkClick,
    openSubMenu = false,
    onSetOpenSubMenu,
    onOpenUserMenu,
    fixedNavigation,
    reversedNavigationTheme,
    ...props
}) => {
    const { auth } = usePage().props;
    const [, startTransition] = useTransition(false);
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const body = document.getElementsByTagName("body")[0];
    const menuItems = document.querySelectorAll(".navigation > li");

    useEffect(() => {
        // menuItems.forEach((menuItem) => {
        //     !menuItem.classList.contains("open") &&
        //         body.classList.remove("__navigation__active");
        // });

        // console.log(currentLocale());
        // console.log(getLocales());
        // console.log(isLocale());
        // console.log(menuItems);
        // console.log(useLaravelReactI18n);
        // setLocale("fr");
        !fixedNavigation &&
            localStorage.getItem("navigation__activated") &&
            handleInitSubMenu();
        // console.log(Boolean(localStorage.getItem("navigation__activated")));

        // handleInitSubMenu();
    }, []);

    const handleInitSubMenu = () => {
        // e.preventDefault();
        // if (localStorage.getItem("navigation__activated")) {
        // menuItems.forEach((menuItem, index) => {
        //     if(index === localStorage.getItem("navigation__position")) {
        //         menuItem.classList.add("open");
        //     } else {
        //         menuItem.classList.add("open");
        //     }
        //     console.log(menuItem)

        // });

        Array.prototype.forEach.call(
            document.querySelectorAll(".navigation > li"),
            function (menuItem) {
                // console.log(
                //     "Data attribute",
                //     menuItem.getAttribute("data-position")
                // );
                // menuItem.getAttribute("data-position") == localStorage.getItem("navigation__position") && menuItem.classList.add("open");
                menuItem.getAttribute("data-position") ==
                    localStorage.getItem("navigation__position") &&
                    menuItem.classList.add("open");
            }
        );

        // To add condition here to check data-position is found menu user tree, to avoid error in initializing menu by showing sub menu.
        body.classList.add("__navigation__active", "__sub__navigation__active");

        startTransition(() => {
            onSetOpenSubMenu(true);
        });
        // }
    };

    // useEffect(() => {
    //     console.log(reversedNavigationTheme);
    // }, [reversedNavigationTheme]);

    // useEffect(() => {
    //     reversedNavigationTheme &&
    //         localStorage.setItem("reversed__navigation__theme", true);

    //     reversedNavigationTheme
    //         ? sideNavigation.classList.add("__reversed__theme")
    //         : sideNavigation.classList.remove("__reversed__theme");
    //     console.log(sideNavigation);
    // }, [reversedNavigationTheme]);

    return (
        <nav
            {...props}
            className={
                reversedNavigationTheme
                    ? "side__navigation __reversed__theme"
                    : "side__navigation"
            }
            id="side__navigation"
        >
            {/* <a className="close__sidebar" href="#">
                x
            </a> */}
            {/* <Link
                className="sub__menu__close__btn"
                as="button"
                onClick={onHideSubMenu}
            >
                <span className="icon-newspaper"></span>
            </Link> */}

            <Navigation>
                {/* Liens Tableau de bord */}
                <MenuItem
                    active={route().current("admin.dashboard") ? true : false}
                    icon={"home"}
                    label={t("Dashboard")}
                    link={"admin.dashboard"}
                    data-position={0}
                />
                {/* <MenuItem
                    active={route().current("statistique") ? true : false}
                    icon={"stats"}
                    label={t("Stats")}
                    link={"statistique"}
                    data-position={1}
                /> */}

                {/* Liens Comptes */}

                {/* Liens Catalogue */}
                {/* <MenuItem
                    active={
                        route().current("plaintes.*") ||
                        route().current("dossiers.*") ||
                        route().current("plaignants.*")
                            ? true
                            : false
                    }
                    icon={"folder"}
                    label={"Dossiers"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={2}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        {openSubMenu && (
                            <>
                                <Suspense fallback={"Chargement"}>
                                    {(auth.permissions.includes(
                                        "dossiers.create"
                                    ) ||
                                        auth.permissions.includes(
                                            "dossiers.index"
                                        )) && (
                                        <SubMenuItemContainer
                                            heading={"Plaintes"}
                                            isActiveMenu={route().current(
                                                "plaintes.*"
                                            )}
                                        >
                                            {auth.permissions.includes(
                                                "dossiers.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Liste des plaintes"}
                                                    link={"plaintes.index"}
                                                />
                                            )}
                                            {auth.permissions.includes(
                                                "dossiers.create"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Ajouter une plainte"}
                                                    link={"plaintes.create"}
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}
                                    {(auth.permissions.includes(
                                        "dossiers.proces-verbaux.index"
                                    ) ||
                                        auth.permissions.includes(
                                            "dossiers.proces-verbaux.create"
                                        )) && (
                                        <SubMenuItemContainer
                                            heading={"Procès-verbaux"}
                                            isActiveMenu={route().current(
                                                "dossiers.proces-verbaux.*"
                                            )}
                                        >
                                            {auth.permissions.includes(
                                                "dossiers.proces-verbaux.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    link={
                                                        "dossiers.proces-verbaux.index"
                                                    }
                                                    text={
                                                        "Liste des procès-verbaux"
                                                    }
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}

                                    {(auth.permissions.includes(
                                        "victimes.create"
                                    ) ||
                                        auth.permissions.includes(
                                            "victimes.index"
                                        )) && (
                                        <SubMenuItemContainer
                                            heading="Victimes"
                                            isActiveMenu={route().current(
                                                "dossiers.victimes.*"
                                            )}
                                        >
                                            {auth.permissions.includes(
                                                "victimes.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Liste des victimes"}
                                                    link={
                                                        "dossiers.victimes.index"
                                                    }
                                                />
                                            )}

                                            {auth.permissions.includes(
                                                "victimes.create"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Ajouter une victime"}
                                                    link={
                                                        "dossiers.victimes.create"
                                                    }
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}

                                    <SubMenuItemContainer
                                        heading={"Plaignants"}
                                        isActiveMenu={route().current(
                                            "plaignants.*"
                                        )}
                                    >
                                        {auth.permissions.includes(
                                            "plaignants.index"
                                        ) && (
                                            <SubMenuLink
                                                fixedNavigation={
                                                    fixedNavigation
                                                }
                                                onHideSubMenuOnSubMenuLinkClick={
                                                    onHideSubMenuOnSubMenuLinkClick
                                                }
                                                text={"Liste des plaignants"}
                                                link={"plaignants.index"}
                                            />
                                        )}
                                    </SubMenuItemContainer>
                                </Suspense>
                            </>
                        )}
                    </SubMenuContainer>
                </MenuItem> */}

                {/* Liens Rubriques */}
                <MenuItem
                    active={route().current("admin.rubriques.*") ? true : false}
                    label={"Rubriques"}
                    icon={"newspaper"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={1}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        <SubMenuItemContainer
                            heading={"Rubriques"}
                            isActiveMenu={route().current("admin.rubriques.*")}
                        >
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Liste des rubriques"}
                                link={"admin.rubriques.index"}
                            />
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Ajouter une rubrique"}
                                link={"admin.rubriques.create"}
                            />
                        </SubMenuItemContainer>

                    </SubMenuContainer>
                </MenuItem>


                {/* Liens AArticles */}
                <MenuItem
                    active={route().current("admin.articles.*") ? true : false}
                    label={"Articles"}
                    icon={"newspaper"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={2}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        <SubMenuItemContainer
                            heading={"Articles"}
                            isActiveMenu={route().current("admin.articles.*")}
                        >
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Liste des articles"}
                                link={"admin.articles.index"}
                            />
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Rédiger un article"}
                                link={"admin.articles.create"}
                            />
                        </SubMenuItemContainer>

                    </SubMenuContainer>
                </MenuItem>

                {/* Liens Tags */}
                <MenuItem
                    active={route().current("admin.tags.*") ? true : false}
                    label={"Tags"}
                    icon={"tag1"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={3}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        <SubMenuItemContainer
                            heading={"Tags"}
                            // isActiveMenu={route().current("admin.articles.*")}
                        >
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Liste des tags"}
                                // link={"admin.articles.index"}
                            />
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Ajouter un tag"}
                                // link={"admin.articles.create"}
                            />
                        </SubMenuItemContainer>

                    </SubMenuContainer>
                </MenuItem>

                {/* Liens Commentaires */}
                <MenuItem
                    active={route().current("admin.commentaires.*") ? true : false}
                    label={"Comments"}
                    icon={"newspaper"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={4}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        <SubMenuItemContainer
                            heading={"Commentaires"}
                            // isActiveMenu={route().current("admin.articles.*")}
                        >
                            <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Liste des commentaires"}
                                // link={"admin.articles.index"}
                            />
                            {/* <SubMenuLink
                                fixedNavigation={fixedNavigation}
                                onHideSubMenuOnSubMenuLinkClick={
                                    onHideSubMenuOnSubMenuLinkClick
                                }
                                text={"Rédiger un article"}
                            /> */}
                        </SubMenuItemContainer>

                    </SubMenuContainer>
                </MenuItem>

                {/* Liens Collabo */}
                {/* {(auth.permissions.includes("collaborateurs.index") ||
                    auth.permissions.includes("collaborateurs.create") ||
                    auth.permissions.includes("collaborateurs.roles.index") ||
                    auth.permissions.includes("collaborateurs.roles.create") ||
                    auth.permissions.includes(
                        "collaborateurs.historiques.index"
                    )) && (
                    <MenuItem
                        active={
                            route().current("collaborateurs.*") ? true : false
                        }
                        label={"Officiers"}
                        icon={"users"}
                        onSubMenuShow={onShowSubMenu}
                        data-position={4}
                        className={"collabo"}
                    >
                        <SubMenuContainer
                            onHideSubMenu={onHideSubMenu}
                            fixedNavigation={fixedNavigation}
                            openSubMenu={openSubMenu}
                        >
                            {openSubMenu && (
                                <Suspense fallback={"Chargement"}>
                                    {(auth.permissions.includes(
                                        "collaborateurs.index"
                                    ) ||
                                        auth.permissions.includes(
                                            "collaborateurs.create"
                                        )) && (
                                        <SubMenuItemContainer
                                            heading={"Officiers"}
                                            isActiveMenu={route().current(
                                                "collaborateurs.*"
                                            )}
                                        >
                                            {auth.permissions.includes(
                                                "collaborateurs.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Liste des officiers"}
                                                    link={
                                                        "collaborateurs.index"
                                                    }
                                                />
                                            )}

                                            {auth.permissions.includes(
                                                "collaborateurs.create"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Ajouter un officier"}
                                                    link={
                                                        "collaborateurs.create"
                                                    }
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}

                                    {(auth.permissions.includes(
                                        "collaborateurs.roles.index"
                                    ) ||
                                        auth.permissions.includes(
                                            "collaborateurs.roles.create"
                                        )) && (
                                        <SubMenuItemContainer
                                            heading={"Controle d'accès"}
                                            isActiveMenu={route().current(
                                                "collaborateurs.roles.*"
                                            )}
                                        >
                                            {auth.permissions.includes(
                                                "collaborateurs.roles.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Liste des roles"}
                                                    link={
                                                        "collaborateurs.roles.index"
                                                    }
                                                />
                                            )}

                                            {auth.permissions.includes(
                                                "collaborateurs.roles.create"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={"Ajouter un role"}
                                                    link={
                                                        "collaborateurs.roles.create"
                                                    }
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}

                                    {auth.permissions.includes(
                                        "collaborateurs.historiques.index"
                                    ) && (
                                        <SubMenuItemContainer
                                            heading={"Historique"}
                                        >
                                            {auth.permissions.includes(
                                                "collaborateurs.historiques.index"
                                            ) && (
                                                <SubMenuLink
                                                    fixedNavigation={
                                                        fixedNavigation
                                                    }
                                                    onHideSubMenuOnSubMenuLinkClick={
                                                        onHideSubMenuOnSubMenuLinkClick
                                                    }
                                                    text={
                                                        "Historique des collaborateurs"
                                                    }
                                                />
                                            )}
                                        </SubMenuItemContainer>
                                    )}
                                </Suspense>
                            )}
                        </SubMenuContainer>
                    </MenuItem>
                )} */}

                {/* Liens Parametres */}
                {/* <MenuItem
                    active={route().current("parametres.*") ? true : false}
                    label={"Réglages"}
                    icon={"setting"}
                    onSubMenuShow={onShowSubMenu}
                    data-position={5}
                >
                    <SubMenuContainer
                        onHideSubMenu={onHideSubMenu}
                        fixedNavigation={fixedNavigation}
                        openSubMenu={openSubMenu}
                    >
                        {auth.permissions.includes(
                            "parametres.entreprise.update"
                        ) && (
                            <SubMenuItemContainer
                                heading={"Institution"}
                                isActiveMenu={route().current(
                                    "parametres.entreprise"
                                )}
                            >
                                {auth.permissions.includes(
                                    "parametres.entreprise.update"
                                ) && (
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Préférences"}
                                        link={"parametres.entreprise"}
                                    />
                                )}
                            </SubMenuItemContainer>
                        )}

                        <SubMenuItemContainer
                            heading={"Dossiers"}
                            isActiveMenu={route().current(
                                "parametres.dossiers.*"
                            )}
                        >
                            <SubMenuItemContainer
                                heading={"Plaintes"}
                                isActiveMenu={route().current(
                                    "parametres.dossiers.plaintes.*"
                                )}
                            >
                                <SubMenuLink
                                    fixedNavigation={fixedNavigation}
                                    onHideSubMenuOnSubMenuLinkClick={
                                        onHideSubMenuOnSubMenuLinkClick
                                    }
                                    text={"Numérotation des plaintes"}
                                    link={
                                        "parametres.dossiers.plaintes.numerotation.index"
                                    }
                                />
                                <SubMenuItemContainer
                                    heading={"Infractions"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.plaintes.infractions.*"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des infractions"}
                                        link={"parametres.dossiers.plaintes.infractions.index"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter une infraction"}
                                        link={"parametres.dossiers.plaintes.infractions.create"}
                                    />
                                    <SubMenuItemContainer
                                        heading={"Types d'infraction"}
                                        isActiveMenu={route().current(
                                            "parametres.dossiers.plaintes.infractions.types.*"
                                        )}
                                    >
                                        <SubMenuLink
                                            fixedNavigation={fixedNavigation}
                                            onHideSubMenuOnSubMenuLinkClick={
                                                onHideSubMenuOnSubMenuLinkClick
                                            }
                                            text={"Liste des types d'infraction"}
                                            link={
                                                "parametres.dossiers.plaintes.infractions.types.index"
                                            }
                                        />
                                        <SubMenuLink
                                            fixedNavigation={fixedNavigation}
                                            onHideSubMenuOnSubMenuLinkClick={
                                                onHideSubMenuOnSubMenuLinkClick
                                            }
                                            text={"Ajouter un type d'infraction"}
                                            link={
                                                "parametres.dossiers.plaintes.infractions.types.create"
                                            }
                                        />
                                    </SubMenuItemContainer>
                                </SubMenuItemContainer>

                                <SubMenuItemContainer
                                    heading={"Liens entre auteurs et victimes"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.plaintes.liens.*"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des liens"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter un lien"}
                                    />
                                </SubMenuItemContainer>

                                <SubMenuItemContainer
                                    heading={"Référencements"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.plaintes.referencements.*"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des référencements"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter un référencement"}
                                    />
                                </SubMenuItemContainer>

                                <SubMenuItemContainer
                                    heading={"Etats émotionnels"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.plaintes.etats.*"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des états émotionnels"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter un état émotionnel"}
                                    />
                                </SubMenuItemContainer>
                                <SubMenuItemContainer
                                    heading={"Professions"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.plaintes.professions.*"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des professions"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter une profession"}
                                    />
                                </SubMenuItemContainer>
                            </SubMenuItemContainer>

                            <SubMenuItemContainer
                                heading={"Proces-verbaux"}
                                isActiveMenu={route().current(
                                    "parametres.dossiers.proces-verbaux.*"
                                )}
                            >
                                <SubMenuLink
                                    fixedNavigation={fixedNavigation}
                                    onHideSubMenuOnSubMenuLinkClick={
                                        onHideSubMenuOnSubMenuLinkClick
                                    }
                                    text={"Numérotation des procès-verbaux"}
                                    link={
                                        "parametres.dossiers.proces-verbaux.numerotation.index"
                                    }
                                />
                            </SubMenuItemContainer>

                            <SubMenuItemContainer
                                heading={"Victimes"}
                                isActiveMenu={route().current(
                                    "parametres.dossiers.victimes"
                                )}
                            >
                                <SubMenuLink
                                    fixedNavigation={fixedNavigation}
                                    onHideSubMenuOnSubMenuLinkClick={
                                        onHideSubMenuOnSubMenuLinkClick
                                    }
                                    text={"Numérotation des victimes"}
                                    link={
                                        "parametres.dossiers.victimes.numerotation.index"
                                    }
                                />

                                <SubMenuItemContainer
                                    heading={"Liens"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.victimes.liens"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des liens"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter un lien"}
                                    />
                                </SubMenuItemContainer>
                                <SubMenuItemContainer
                                    heading={"Vulnérabilités"}
                                    isActiveMenu={route().current(
                                        "parametres.dossiers.victimes.vulnerabilites"
                                    )}
                                >
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Liste des vulnérabilités"}
                                    />
                                    <SubMenuLink
                                        fixedNavigation={fixedNavigation}
                                        onHideSubMenuOnSubMenuLinkClick={
                                            onHideSubMenuOnSubMenuLinkClick
                                        }
                                        text={"Ajouter une vulnérabilité"}
                                    />
                                </SubMenuItemContainer>
                            </SubMenuItemContainer>

                            <SubMenuItemContainer
                                heading={"Plaignants"}
                                isActiveMenu={route().current(
                                    "parametres.dossiers.plaignants.*"
                                )}
                            >
                                <SubMenuLink
                                    fixedNavigation={fixedNavigation}
                                    onHideSubMenuOnSubMenuLinkClick={
                                        onHideSubMenuOnSubMenuLinkClick
                                    }
                                    text={"Numérotation des plaignants"}
                                    link={
                                        "parametres.dossiers.plaignants.numerotation.index"
                                    }
                                />
                            </SubMenuItemContainer>
                        </SubMenuItemContainer>

                    </SubMenuContainer>
                </MenuItem> */}

                {/* Lien Aide */}
                {/* <MenuItem
                    active={route().current("aides.*") ? true : false}
                    label={"Aide & Contact"}
                    icon={"quote_icon"}
                    link={"aides.index"}
                    data-position={6}
                ></MenuItem> */}
            </Navigation>

            {/* Bouton utilisateur connected */}
            <section className="user__btn__ctn">
                <button onClick={onOpenUserMenu}>
                    <span className={"icon-avatar"}></span>
                </button>
            </section>
        </nav>
    );
};

export default SidebarLeft;
