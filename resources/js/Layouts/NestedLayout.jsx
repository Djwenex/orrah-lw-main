import "../../css/style.min.css";
import "../../css/admin/main.css";
import "../../css/admin/queries.css";
import "../../css/admin/posts/add-post.css";
import "../../css/admin/dropdown-menu/dropdown-menu.css";
// import "../../../public/_css/admin/__icostyle_a.css";
import "../../css/__icostyle_a.css";
// import "../../../public/_css/admin/__icostyle.css";

import Header from "@/Components/Header/Header";
// import SidebarLeft from "@/Components/Sidebars/SidebarLeft";
import React, {
    Suspense,
    createContext,
    lazy,
    useContext,
    useEffect,
    useState,
    useTransition,
} from "react";
import { router, usePage } from "@inertiajs/react";
import { useLaravelReactI18n } from "laravel-react-i18n";
import Footer from "@/Components/Footer/Footer";

import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import Alert from "@/Components/Alerts/Alert";
import Modal from "@/Components/Modal";
import SwitchingCompaniesAlert from "../Components/Alerts/SwitchingCompaniesAlert";
// import UserCompanies from "@/Components/UserCompanies/UserCompanies";

// import { AnimatePresence, motion } from "framer-motion";
// import UserMenu from "@/Components/UserMenu/UserMenu";
// import Main from "@/Components/Main/Main";

// const SidebarLeft = lazy(
//     () => import("@/Components/Sidebars/SidebarLeft")
// );
// const Header = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("@/Components/Header/Header"));
//         }, 500);
//     });
// });

const SidebarLeft = lazy(() => {
    return new Promise((resolve) => {
        // setTimeout(() => {
            resolve(import("@/Components/Sidebars/SidebarLeft"));
        // }, 500);
    });
    // import("@/Components/Sidebars/SidebarLeft");
});

const Main = lazy(() => {
    return new Promise((resolve) => {
        // setTimeout(() => {
        resolve(import("@/Components/Main/Main"));
        // }, 500);
    });
});

const UserMenu = lazy(() => {
    return new Promise((resolve) => {
        // setTimeout(() => {
            resolve(import("@/Components/UserMenu/UserMenu"));
        // }, 500);
    });
});

const UserCompanies = lazy(() => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(import("@/Components/UserCompanies/UserCompanies"));
        }, 500);
    });
});

export const SubMenuContext = createContext(false);

const NestedLayout = ({ children, breadcrumbLinks = [] }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    // const { breadcumb } = usePage().props;
    // const flash = usePage().props.flash;
    const { auth } = usePage().props;
    const { page } = usePage().props ? usePage().props : "";
    const { title } = usePage().props ? usePage().props : "";
    const { subTitle } = usePage().props;
    const flash = usePage().props.flash;

    const [openSubMenu, setOpenSubMenu] = useState(false);
    const [openUserMenu, setOpenUserMenu] = useState(false);
    const [userCompaniesModalShow, setUserCompaniesModalShow] = useState(false);
    const [
        userCompaniesSwitchingModalShow,
        setUserCompaniesSwitchingModalShow,
    ] = useState(false);
    const [companyNameToSwitch, setCompanyNameToSwitch] = useState("");
    const [, startTransition] = useTransition(false);

    const [fixedNavigation, setFixedNavigation] = useState(false);
    const [reversedNavigationTheme, setReversedNavigationTheme] =
        useState(false);

    const [modeLargeur, setModeLargeur] = useState(
        localStorage.getItem("mode__largeur")
            ? localStorage.getItem("mode__largeur").toString()
            : localStorage.setItem("mode__largeur", "defaut")
    );

    const body = document.getElementsByTagName("body")[0];
    const menuItems = document.querySelectorAll(".navigation > li");
    // const ngprogress = document.getElementById("nprogress");

    useEffect(() => {
        fixedNavigation && localStorage.setItem("navigation__fixed", true);

        if (fixedNavigation) {
            body.classList.remove("__navigation__active");
        } else {
            menuItems.forEach((menuItem) => {
                menuItem.classList.contains("open") &&
                    body.classList.add("__navigation__active");
            });
        }

        reversedNavigationTheme &&
            localStorage.setItem("reversed__navigation__theme", true);

        reversedNavigationTheme
            ? body.classList.add("__reversed__navigation__theme")
            : body.classList.remove("__reversed__navigation__theme");
    }, [fixedNavigation, reversedNavigationTheme]);

    useEffect(() => {
        console.log(companyNameToSwitch);
    }, [companyNameToSwitch]);

    useEffect(() => {
        modeLargeur !== "" &&
            localStorage.setItem("mode__largeur", modeLargeur.toString());
    }, [modeLargeur]);

    useEffect(() => {
        // flash.loggedIn !== null && window.location.reload();
        // setLocale("fr");
        localStorage.getItem("navigation__fixed")
            ? setFixedNavigation(true)
            : setFixedNavigation(false);

        localStorage.getItem("reversed__navigation__theme")
            ? setReversedNavigationTheme(true)
            : setReversedNavigationTheme(false);

        // modeLargeur !== "" &&
        localStorage.getItem("mode__largeur") &&
        localStorage.getItem("mode__largeur") !== ""
            ? setModeLargeur(localStorage.getItem("mode__largeur").toString())
            : localStorage.setItem("mode__largeur", "defaut");

        // localStorage.setItem("mode__largeur", modeLargeur);
        // setModeLargeur("defaut");

        // localStorage.getItem("mode__largeur") === "fluide" &&

        // localStorage.getItem("mode__largeur") === "fixee" &&
        //     setModeLargeur(localStorage.getItem("mode__largeur"));
        // : setModeLargeur(localStorage.getItem("mode__largeur"));
        // : setReversedNavigationTheme(false);

        reversedNavigationTheme &&
        !localStorage.getItem("reversed__navigation__theme")
            ? localStorage.setItem("reversed__navigation__theme", true)
            : "";

        // console.log(auth.user);

        // For accordions
        // accordionItems.forEach((accordion, index) => {
        //     const accordionTrigger = accordion.querySelector(".accordion-trigger");
        //     setBodyContentHeight(index);
        //     accordionTrigger.addEventListener("click", () => {
        //         toggleAccordion(index);
        //     });
        // });

        const handleClickOnNavLinks = () => {
            // Perform actions on window resize
            // console.log(body.offsetWidth);
            if (body.offsetWidth <= 1099) {
                handleHideSubMenuOnSubMenuLinkClick();
            }
        };

        // window.addEventListener('click', handleClickOnNavLinks);
        // return () => {
        //     window.removeEventListener('click', handleClickOnNavLinks);
        // };
    }, []);

    // useEffect(() => {
    // 	console.log("Comp modal: ", userCompaniesModalShow);
    // }, [userCompaniesModalShow]);

    // useEffect(() => {
    //     flash.message !== null && setMessageAlert(true);

    //     console.log("From msgAlert: ", messageAlert);
    // }, []);

    const handleChangeModeLargeur = (e) => {
        // e.preventDefault();
        if (e === "defaut" || e === "fixee" || e === "fluide") {
            setModeLargeur(e);
        }
    };

    const handleToggleFixedNavigation = (e) => {
        if (e.target.checked) {
            if (!localStorage.getItem("navigation__fixed"))
                localStorage.setItem("navigation__fixed", true);
            setFixedNavigation(true);
            // handleRemoveNavigationPosition();
        } else {
            setFixedNavigation(false);
            localStorage.removeItem("navigation__fixed");
        }
    };

    const handleToggleReversedThemeNavigation = (e) => {
        if (e.target.checked) {
            if (!localStorage.getItem("reversed__navigation__theme"))
                localStorage.setItem("reversed__navigation__theme", true);
            setReversedNavigationTheme(true);
        } else {
            setReversedNavigationTheme(false);
            localStorage.removeItem("reversed__navigation__theme");
        }
    };

    const handleShowSubMenuOld = (e) => {
        e.preventDefault();
        handleHideSubMenu(e);
        const parent = e.currentTarget.parentNode;
        parent.classList.add("open");
        body.classList.add("__navigation__active");

        startTransition(() => {
            setOpenSubMenu(true);
            // setLoad(true);
        });
    };

    const handleStoreNavigationPosition = (e) => {
        const parentEl = e.currentTarget.parentNode;
        localStorage.setItem(
            "navigation__position",
            parentEl.getAttribute("data-position")
        );
        localStorage.setItem("navigation__activated", true);
    };

    const handleRemoveNavigationPosition = () => {
        localStorage.removeItem("navigation__position");
        localStorage.removeItem("navigation__activated");
    };

    const handleShowSubMenu = (e) => {
        e.preventDefault();
        const parent = e.currentTarget.parentNode;
        if (!parent.classList.contains("open")) {
            handleHideSubMenu(e);

            parent.classList.add("open");
            // console.log(parent.getAttribute("data-position"));
            handleStoreNavigationPosition(e);

            !fixedNavigation && body.classList.add("__navigation__active");

            body.classList.add("__sub__navigation__active");

            startTransition(() => {
                setOpenSubMenu(true);
            });

            // accordionItems.forEach((accordion, index) => {
            //     const accordionTrigger = accordion.querySelector(".accordion-trigger");
            //     setBodyContentHeight(index);
            //     accordionTrigger.addEventListener("click", () => {
            //         toggleAccordion(index);
            //     });
            // });
        } else {
            handleHideSubMenu(e);
            handleRemoveNavigationPosition();
            !fixedNavigation &&
                body.classList.remove(
                    "__navigation__active",
                    "__sub__navigation__active"
                );

            body.classList.remove("__sub__navigation__active");

            startTransition(() => {
                setOpenSubMenu(false);
            });
        }
    };

    const handleHideSubMenu = (e) => {
        e.preventDefault();
        menuItems.forEach((menuItem, index) => {
            menuItem.classList.contains("open") &&
                menuItem.classList.remove("open");
        });

        body.classList.remove(
            "__navigation__active",
            "__sub__navigation__active"
        );
        // setOpenSubMenu(false);
        startTransition(() => {
            setOpenSubMenu(false);
            // setLoad(true);
        });

        handleRemoveNavigationPosition();
    };

    const handleHideSubMenuOnSubMenuLinkClick = (e) => {
        // e.preventDefault();
        menuItems.forEach((menuItem, index) => {
            menuItem.classList.contains("open") &&
                menuItem.classList.remove("open");
        });
        body.classList.remove(
            "__navigation__active",
            "__sub__navigation__active"
        );
        // setOpenSubMenu(false);
        startTransition(() => {
            setOpenSubMenu(false);
            // setLoad(true);
        });
    };

    const handleOpenUserMenu = (e) => {
        setOpenUserMenu(true);
    };

    const handleUserCompaniesModal = (e) => {
        setUserCompaniesModalShow(true);
        // setOpenUserMenu(false);
        // alert("Click on show modal");
    };

    const handleHideUserMenu = (e) => {
        // e.preventDefault();
        setOpenUserMenu(false);
        // fixedNavigation && setOpenSubMenu(false);
        // fixedNavigation && handleHideSubMenu();
    };

    const BoxSkeleton = ({ reversedNavigationTheme, children }) => {
        return (
            <div
                // baseColor={"#e4e4e4"}
                // hightlightColor={"#fff"}
                // duration={0.8}
                // wrapper={Box}
                style={{
                    position: "fixed",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    alignContent: "center",
                    justifyContent: "space-between",
                    padding: "0",
                    left: "0",
                    top: "0",
                    borderRadius: "0 15px 15px 0",
                    height: "100vh",
                    // marginBottom: "5px",
                    // borderRadius: "8px",
                    width: "90px",
                    background: "var(--color-bg)",
                }}
                className={reversedNavigationTheme ? "__reversed__theme" : ""}
            >
                {children}
            </div>
        );
    };

    const BoxMainSkeleton = ({ children }) => {
        return (
            <div
                // baseColor={"#e4e4e4"}
                // hightlightColor={"#fff"}
                // duration={0.8}
                // wrapper={Box}
                style={{
                    position: "fixed",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    alignContent: "center",
                    justifyContent: "space-between",
                    padding: "0",
                    right: "0",
                    top: "0",
                    borderRadius: "0 15px 15px 0",
                    height: "100vh",
                    // marginBottom: "5px",
                    // borderRadius: "8px",
                    width: "90px",
                    background: "var(--color-bg)",
                }}
                className=""
            >
                <section className="main__info">
                    <div className="container-fluid">
                        <div className="row cust-m-height ctn-br-rad body-before">
                            <div className="col-lg-6 col-md-8 col-sm-8">
                                <div className="alert alert-warning alrt__warning __alert__dev">
                                    <h4>Pas de produits</h4>
                                    <p>
                                        Pas encore d'articles ou produits ajouté
                                        à votre entrepot.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        );
    };

    const BoxSkeletonMenuItem = ({ children }) => {
        return (
            <div
                // baseColor={"#e4e4e4"}
                // hightlightColor={"#fff"}
                // duration={0.8}
                // wrapper={Box}
                style={{
                    // position: "fixed",
                    // display: "flex",
                    // flexDirection: "column",
                    // alignItems: "center",
                    // alignContent: "center",
                    // justifyContent: "space-between",
                    padding: "0",
                    // left: "0",
                    // top: "0",
                    // borderRadius: "0 15px 15px 0",
                    // height: "100vh",
                    // marginBottom: "5px",
                    // borderRadius: "8px",
                    // width: "90px",
                    // background: "#fff"
                    marginBottom: "auto",
                }}
                className=""
            >
                {children}
            </div>
        );
    };

    return (
        <>
            <Suspense
                fallback={
                    <BoxSkeleton
                        // baseColor={"#fff"}
                        // hightlightColor={"#e4e4e4"}
                        // duration={0.8}
                        reversedNavigationTheme={reversedNavigationTheme}
                    >
                        <Skeleton
                            // baseColor={"#e4e4e4"}
                            // hightlightColor={"#fff"}
                            // duration={0.8}
                            style={{
                                position: "relative",
                                display: "block",
                                // left: "0",
                                // top: "0",
                                // bottom: "0",
                                width: "54px",
                                height: "54px",
                                borderRadius: "100%",
                                // height: "100%",
                                marginTop: "10px",
                                marginBottom: "0",
                                // borderRadius: "8px",
                                // width: "90px",
                            }}
                            className=""
                        />
                        <BoxSkeletonMenuItem>
                            <Skeleton
                                count={5}
                                // baseColor={"#e4e4e4"}
                                // hightlightColor={"#fff"}
                                // duration={0.8}
                                style={{
                                    position: "relative",
                                    display: "block",
                                    width: "70px",
                                    height: "68px",
                                    borderRadius: "15px",
                                    margin: "-5px 0 !important",
                                    marginBottom: "auto !important",
                                }}
                                className=""
                            />
                        </BoxSkeletonMenuItem>
                        <Skeleton
                            // baseColor={"#e4e4e4"}
                            // hightlightColor={"#fff"}
                            // duration={0.8}
                            style={{
                                position: "relative",
                                display: "block",
                                // left: "0",
                                // top: "0",
                                // bottom: "0",
                                width: "45px",
                                height: "45px",
                                borderRadius: "100%",
                                // height: "100%",
                                marginTop: "auto",
                                marginBottom: "-8px",
                                // borderRadius: "8px",
                                // width: "90px",
                            }}
                            className=""
                        />
                    </BoxSkeleton>
                }
            >
                <SidebarLeft
                    page={page}
                    onShowSubMenu={handleShowSubMenu}
                    onHideSubMenu={handleHideSubMenu}
                    onHideSubMenuOnSubMenuLinkClick={
                        handleHideSubMenuOnSubMenuLinkClick
                    }
                    openSubMenu={openSubMenu}
                    onOpenUserMenu={handleOpenUserMenu}
                    onSetOpenSubMenu={() => setOpenSubMenu(true)}
                    reversedNavigationTheme={reversedNavigationTheme}
                    fixedNavigation={fixedNavigation}
                />
            </Suspense>

            <Suspense fallback={"Chargement"}>
                <Header
                    title={title}
                    subTitle={subTitle}
                    breadcrumbLinks={breadcrumbLinks}
                    onHideSubMenu={handleHideSubMenu}
                    modeLargeur={modeLargeur}
                />
            </Suspense>

            {/* <SubMenuContext.Provider value={openSubMenu}> */}

            <Main
                // className={userCompaniesModalShow && 'pe-15px'}
                isOpenSubMenu={openSubMenu}
                fixedNavigation={fixedNavigation}
                modeLargeur={modeLargeur}
            >
                {children}
            </Main>

            {/* </SubMenuContext.Provider> */}

            <Footer fixed={true} modeLargeur={modeLargeur} />
            {/* <UserMenu /> */}
            {openUserMenu && (
                <Suspense fallback={"Loading"}>
                    <UserMenu
                        auth={auth}
                        openUserMenu={openUserMenu}
                        onCloseUserMenu={handleHideUserMenu}
                        onEditProfileLinkClick={handleHideUserMenu}
                        fixedNavigation={fixedNavigation}
                        onToggleFixedNavigation={handleToggleFixedNavigation}
                        reversedNavigationTheme={reversedNavigationTheme}
                        modeLargeur={modeLargeur}
                        onHandleChangeModeLargeur={handleChangeModeLargeur}
                        onToggleReversedThemeNavigation={
                            handleToggleReversedThemeNavigation
                        }
                        onUserCompaniesModalShow={handleUserCompaniesModal}
                        onClickLogout={handleHideSubMenuOnSubMenuLinkClick}
                    />
                </Suspense>
            )}

            {userCompaniesModalShow && (
                <Suspense fallback={"Loading"}>
                    <UserCompanies
                        auth={auth}
                        userCompaniesModalShow={userCompaniesModalShow}
                        onHide={() => setUserCompaniesModalShow(false)}
                        onCloseUserMenu={() => setOpenUserMenu(false)}
                        onSwitch={() => [
                            setUserCompaniesSwitchingModalShow(true),
                            body.classList.add("__switching__companies"),
                        ]}
                        onCloseSwitchingModal={() => [
                            setUserCompaniesSwitchingModalShow(false),
                            body.classList.remove("__switching__companies"),
                        ]}
                        onSwitchToCompanyName={(name) =>
                            setCompanyNameToSwitch(name)
                        }
                    />
                </Suspense>
            )}

            {userCompaniesSwitchingModalShow && (
                <Suspense fallback={"Loading"}>
                    <SwitchingCompaniesAlert
                        // userCompaniesSwitchingModalShow={true}
                        userCompaniesSwitchingModalShow={
                            userCompaniesSwitchingModalShow
                        }
                        companyNameToSwitch={companyNameToSwitch}
                    />
                </Suspense>
            )}

            <Alert />
        </>
    );
};

export default NestedLayout;
