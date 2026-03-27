import "../../../css/admin/header/header.css";
import React, { Suspense, lazy } from "react";

import BreadCrumb from "./BreadCrumb";
import { Link, router, usePage } from "@inertiajs/react";
import {
    useState,
    useEffect,
    createContext,
    useContext,
    Fragment,
} from "react";
import { Transition } from "@headlessui/react";
// import SubMenuUserContainer from "./User/SubMenuUserContainer";
import { useLaravelReactI18n } from "laravel-react-i18n";

import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import { showWidthMode } from "@/Helpers/Helpers";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

// const SubMenuUserContainer = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./User/SubMenuUserContainer"));
//         }, 500);
//     });
// });

const Header = ({
    // auth,
    title = "",
    subTitle = "",
    breadcrumbLinks = [],
    onHideSubMenu,
    modeLargeur = "defaut",
    userCompaniesModalShow = false,
    ...props
}) => {
    const { t } = useLaravelReactI18n();
    const { auth } = usePage().props;
    // const [companyName, setCompanyName] = useState('');
    const [showUsernameInHeader, setShowUsernameInHeader] = useState(true);

    const showCompanyName_old = () => {
        if (auth.user.get_companies_relation.length === 1) {
            return auth.user.get_companies_relation[0].comp_nom;
        } else if (auth.user.get_companies_relation.length > 1) {
            if (auth.user.get_default_company_relation) {
                return auth.user.get_default_company_relation[0].comp_nom;
            } else {
                return auth.user.get_companies_relation[0].comp_nom;
            }
        }
    };

    const showCompanyName = () => {
        return auth.currentCompany.comp_nom;
    };

    // const [openUserMenu, setOpenUserMenu] = useState(false);

    // const handleShowUserMenu = () => {
    //     setOpenUserMenu((previousState) => !previousState);
    // }

    return (
        <header {...props}>
            <div className="ctn__header">
                <div
                    className={`${
                        modeLargeur
                            ? showWidthMode(modeLargeur)
                            : "container-fluid"
                    }`}
                >
                    <div className="row">
                        <div className="app_name__wrapper c-w-100">
                            {/* <button className="shrink__aside"><span className="icon-menu"></span></button> */}
                            <button
                                onClick={onHideSubMenu}
                                className="the_menu me-7px-forced"
                                type="button"
                            >
                                <span
                                    id="side-toggle"
                                    className="icon-sidebar1"
                                ></span>
                            </button>

                            <section className="d-flex flex-column align-items-start me-auto">
                                <h1 className="compagnie__nom">
                                    {/* {showCompanyName()} */}
                                    {/* {"BPM&bull;SYS"} */}
                                    ORRAH&bull;ADMINISTRATION
                                    {/* {"Brigade de Protection des Mineurs - SYS"} */}
                                </h1>
                                {showUsernameInHeader && (
                                    <h6 className="collaborateur__nom">
                                        <span className="icon-avatar"></span>{" "}
                                        {`${auth.user.name}`}{" "}
                                        {/* {`${auth.user.user_nom} ${auth.user.user_prenom}`}{" "} */}
                                        <span className="user__role">
                                            {"(Admin)"}
                                            {/* ({auth.userRole.role_designation}) */}
                                        </span>
                                        {/* <span className="user__role">
                                            (
                                            {
                                                auth.defaultCompanyRoleUser
                                                    .role_designation
                                            }
                                            )
                                        </span> */}
                                    </h6>
                                )}
                            </section>

                            {/* Fonctions recherches a implementer dans le futur.  */}
                            <section className="d-flex align-items-end __header__r">
                                <button className="search__btn me-5px">
                                    <span className="icon-search"></span>
                                </button>
                                <DropdownMenu.Root modal={false}>
                                    <DropdownMenu.Trigger asChild>
                                        <button
                                            className="IconButton "
                                            aria-label="Shortcuts"
                                            style={{ borderRadius: "8px" }}
                                        >
                                            {/* <span className="cust-icon-dot">...</span> */}
                                            <span
                                                style={{ fontWeight: "bold" }}
                                                className="icon-plus1 ms-5px me-7px"
                                            ></span>
                                            <span
                                                style={{ fontWeight: "bold" }}
                                                className="icon-chevron-down me-5px"
                                            ></span>
                                        </button>
                                    </DropdownMenu.Trigger>

                                    <DropdownMenu.Content
                                        className="DropdownMenuContent"
                                        sideOffset={5}
                                        align={"end"}
                                        aria-modal={false}
                                    >
                                        {/* <DropdownMenu.Label className="DropdownMenuLabel">
                                            Dossiers
                                        </DropdownMenu.Label> */}
                                        <DropdownMenu.Item
                                            className={`DropdownMenuItem`}
                                            onClick={(e) =>
                                                router.visit(
                                                    route(
                                                        "admin.articles.create"
                                                    ), {
                                                        preserveScroll: true
                                                    }
                                                )
                                            }
                                        >
                                            <span className="icon-plus1"></span>
                                            {t("New article")}
                                        </DropdownMenu.Item>

                                        <DropdownMenu.Item
                                            className={`DropdownMenuItem`}
                                            onClick={(e) =>
                                                router.visit(
                                                    route(
                                                        "admin.rubriques.create"
                                                    ), {
                                                        preserveScroll: true
                                                    }
                                                )
                                            }
                                        >
                                            <span className="icon-user-plus"></span>
                                            {t("New rubrique")}
                                        </DropdownMenu.Item>
                                        {/* <DropdownMenu.Separator className="DropdownMenuSeparator" />
                                        <DropdownMenu.Label className="DropdownMenuLabel">
                                            Rapports
                                        </DropdownMenu.Label>
                                        <DropdownMenu.Item
                                            className={`DropdownMenuItem`}
                                            onClick={(e) =>
                                                router.visit(
                                                    route(
                                                        "rapports.create"
                                                    ), {
                                                        preserveScroll: true
                                                    }
                                                )
                                            }
                                        >
                                            <span className="icon-plus1"></span>
                                            {t("New report")}
                                        </DropdownMenu.Item> */}
                                    </DropdownMenu.Content>
                                </DropdownMenu.Root>
                            </section>
                        </div>

                        {/* User section was inlcuded here */}

                        {/* End of user section */}
                    </div>
                </div>
            </div>
            <div
                className={
                    userCompaniesModalShow
                        ? "quick__action__ctn pe-25px"
                        : "quick__action__ctn"
                }
            >
                <div
                    className={`${
                        modeLargeur
                            ? showWidthMode(modeLargeur)
                            : "container-fluid"
                    }`}
                >
                    <div className="row ctn-br-rad header-before">
                        <BreadCrumb
                            breadcrumbLinks={breadcrumbLinks}
                            title={title}
                            subTitle={subTitle}
                        />
                    </div>
                </div>
            </div>
            {/* </div> */}
        </header>
    );
};

export default Header;
