import "../../../../css/admin/posts/tables.css";
import "../../../../css/admin/tabs/tabs.css";
import "../../../../css/admin/tabs/cust-tabs.css";
import Layout from "@/Layouts/Layout";
import AuthenticatedLayoutUpd from "@/Layouts/AuthenticatedLayoutUpd";

import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import Container from "@/Components/Main/Container";
import * as Tabs from "@radix-ui/react-tabs";
import {
    delayForDev,
    handleGoBack,
    screenLoaderFadeOutAnimation,
    scrollToTop,
    showProfileTab,
} from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";
import Select from "react-select";
import { useContext } from "react";
// import { ProfilPreferencesTab } from "./Partials/ProfilPreferencesTab";
import { SubMenuContext } from "@/Components/Main/Main";
// import ProfilSignatureTab from "./Partials/ProfilSignatureTab";
// import { ProfilChangerMotPasseTab } from "./Partials/ProfilChangerMotPasseTab";
// import { SubMenuContext } from "./Main";

const title = "Mon profil";
// const subTitle = "";
// const page = "utilisateurs";

// const ProfilPreferencesTab = lazy(
//     () => {
//         return new Promise((resolve) => {
//             setTimeout(() => resolve(import("./Partials/ProfilPreferencesTab")), 300);
//         });
//     }
// );

const ProfilTab = lazy(() => import("./Partials/ProfilTab"));

const ProfilPhotoTab = lazy(() =>
    import("./Partials/ProfilPhotoTab")
);

const ProfilPreferencesTab = lazy(() =>
    import("./Partials/ProfilPreferencesTab")
);

const ProfilChangerMotPasseTab = lazy(() =>
    delayForDev(import("./Partials/ProfilChangerMotPasseTab"))
);

const ProfilSignatureTab = lazy(() =>
    delayForDev(import("./Partials/ProfilSignatureTab"))
);

const ProfilNotificationsTab = lazy(() =>
    delayForDev(import("./Partials/ProfilNotificationsTab"))
);

const ProfilPage = ({ auth, subTitle }) => {
    useEffect(() => {
        screenLoaderFadeOutAnimation();
        scrollToTop();
    }, []);
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();
    // const dataTimezones = usePage().props.timezones;
    // const currentCompany = usePage().props.auth.currentCompany
    // const [] = useState({});

    const openSubMenu = useContext(SubMenuContext);

    // const body = document.getElementsByTagName("body")[0];
    // const menuItems = document.querySelectorAll(".navigation > li");

    // useEffect(() => {
    //     console.log("Contxt from Profile page: ", openSubMenu)

    // }, [openSubMenu]);

    // const [timezones, setTimezones] = useState(
    //     dataTimezones.map((t) => ({
    //         id: t.id,
    //         value: t.id,
    //         label: `${t.name} (${t.offset})`,
    //         tz_default: t.tz_default,
    //     }))
    // );

    const initialData = {
        pourcentage: "",
        statut: true,
        // groupe_description: "",
    };

    const [tab, setTab] = useState("profil");

    const { data, setData, post, processing, hasErrors, errors, isDirty } =
        useForm(initialData);

    const civilites = [
        {
            id: "m",
            value: "m",
            label: "M",
        },
        {
            id: "mme",
            value: "mme",
            label: "Mme",
        },
    ];

    // const isOpenSubMenu = useContext(SubMenuContext);
    // const largeurMode = useContext(ModeLargeurContext);

    // const handleLoadPreferencesTab = (e) => {
    //     console.log("Loading component");
    // }



    useEffect(() => {
        scrollToTop();
        // console.log(currentCompany, currentCompany.company);
    }, [tab]);

    return (
        // <AuthenticatedLayoutUpd
        //     user={auth.user}
        //     title={title}
        //     subTitle={subTitle}
        //     page={page}
        // >
        <>
            <Head title={title} />

            <section className="main__info">
                <Container>
                    <div className="row ctn-br-rad body-before cust-m-height d-flex">
                        <div className="left__side flex-column align-items-center justify-content-between">
                            <div className="pict__n__name__ctn d-flex flex-column">
                                <div className="profile__pct__ctn d-flex flex-column">
                                    <span className={"icon-avatar"}></span>
                                    {/* <img className="" src="" alt="" /> */}
                                </div>
                                <div className="profile__name__ctn">
                                    {/* <h4>{auth.user.name}</h4> */}
                                    <button
                                        // onClick={
                                        //     onUserCompaniesModalShow
                                        // }
                                        className="company__name c-fw-700 d-flex"
                                    >
                                        {/* {
                                            auth.currentCompany
                                                .comp_nom
                                        } */}
                                        {/* {"BPM"} */}
                                    </button>
                                    <h4>{`${auth.user.name}`}</h4>
                                    {/* <h4>{`${auth.user.user_nom} ${auth.user.user_prenom}`}</h4> */}
                                    <p>{auth.user.email}</p>
                                    {/* <p>{auth.currentCompany.comp_nom}</p> */}
                                    <span className="user__niveau __adm">
                                        {/* {
                                            auth.get_roles_relation[0]
                                                .role_designation
                                        } */}
                                        {/* {auth.userRole.role_designation} */}
                                        {"Admin"}
                                    </span>
                                </div>
                            </div>

                            <ul className="d-flex flex-column mt-auto profile__ul__tabs mb-0">
                                <li className={tab === "profil" && `active`}>
                                    <button
                                        // href="#profil"
                                        type="button"
                                        onClick={() => [
                                            setTab("profil"),
                                            scrollToTop(),
                                        ]}
                                    >
                                        {t("Profil")}
                                    </button>
                                </li>
                                <li className={tab === "avatar" && `active`}>
                                    <button
                                        type="button"
                                        onClick={() => [
                                            setTab("avatar"),
                                            scrollToTop(),
                                        ]}
                                    >
                                        {t("Photo")}
                                    </button>
                                </li>
                                <li
                                    className={
                                        tab === "change-password" && `active`
                                    }
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setTab("change-password")
                                        }
                                    >
                                        {t("Change password")}
                                    </button>
                                </li>
                                <li className={tab === "settings" && `active`}>
                                    <button
                                        type="button"
                                        onClick={() => setTab("settings")}
                                    >
                                        {t("Preferences")}
                                    </button>
                                </li>
                                <li className={tab === "signature" && `active`}>
                                    <button
                                        type="button"
                                        onClick={() => setTab("signature")}
                                    >
                                        {t("Signature")}
                                    </button>
                                </li>
                                <li
                                    className={
                                        tab === "notifications" && `active`
                                    }
                                >
                                    <button
                                        type="button"
                                        onClick={() => setTab("notifications")}
                                    >
                                        {t("Notifications")}
                                    </button>
                                </li>
                            </ul>
                        </div>
                        <Tabs.Root
                            className="cust-card shadow-none mb-0 right__side"
                            // defaultValue={showProfileTab(route().current())}
                            defaultValue={tab}
                            // value={showProfileTab(route().current())}
                            value={tab}
                            orientation="horizontal"
                        >
                            <div className="cust-card-header p-0-forced bg-none">
                                <Tabs.List aria-label="Mon profil">
                                    <Tabs.Trigger
                                        value="profil"
                                        // onClick={() =>
                                        //     router.visit(route("profil.index"))
                                        // }
                                        onClick={() => setTab("profil")}
                                    >
                                        {t("My profile")}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        value="photo"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route("profil.preferences")
                                        //     )
                                        // }
                                        onClick={() => setTab("photo")}
                                    >
                                        {t("Photo")}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        value="change-password"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route("profil.preferences")
                                        //     )
                                        // }
                                        onClick={() =>
                                            setTab("change-password")
                                        }
                                    >
                                        {t("Change password")}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        value="settings"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route("profil.preferences")
                                        //     )
                                        // }
                                        onClick={() => setTab("settings")}
                                    >
                                        {t("Preferences")}
                                    </Tabs.Trigger>

                                    <Tabs.Trigger
                                        value="signature"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route("profil.preferences")
                                        //     )
                                        // }
                                        onClick={() => setTab("signature")}
                                    >
                                        {t("Signature")}
                                    </Tabs.Trigger>
                                    <Tabs.Trigger
                                        value="notifications"
                                        // onClick={() =>
                                        //     router.visit(
                                        //         route("profil.preferences")
                                        //     )
                                        // }
                                        onClick={() => setTab("notifications")}
                                    >
                                        {t("Notifications")}
                                    </Tabs.Trigger>
                                </Tabs.List>
                            </div>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="profil"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilTab />
                                </Suspense>
                            </Tabs.Content>
                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="avatar"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilPhotoTab />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="change-password"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilChangerMotPasseTab />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="settings"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilPreferencesTab user={auth.user} />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="signature"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilSignatureTab />
                                </Suspense>
                            </Tabs.Content>

                            <Tabs.Content
                                className="cust-card shadow-none"
                                value="notifications"
                            >
                                <Suspense fallback={"Chargement"}>
                                    <ProfilNotificationsTab />
                                </Suspense>
                            </Tabs.Content>
                        </Tabs.Root>
                    </div>
                </Container>
            </section>
            {/* </AuthenticatedLayoutUpd> */}
        </>
    );
};

ProfilPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout children={page} />
    </AppLayout>
);

export default ProfilPage;
