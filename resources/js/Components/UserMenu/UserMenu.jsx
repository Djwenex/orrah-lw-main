import "../../../css/admin/user/user-menu.css";

import { Link, router } from "@inertiajs/react";
import React, { useState, useRef } from "react";

import { motion } from "framer-motion";

import Col from "react-bootstrap/Col";
import Nav from "react-bootstrap/Nav";
import Row from "react-bootstrap/Row";
import Tab from "react-bootstrap/Tab";
import Select from "react-select";
import { useLaravelReactI18n } from "laravel-react-i18n";
import * as RadioGroup from "@radix-ui/react-radio-group";

const UserMenu = ({
    auth,
    openUserMenu,
    onCloseUserMenu,
    onEditProfileLinkClick,
    fixedNavigation,
    modeLargeur,
    onHandleChangeModeLargeur,
    reversedNavigationTheme,
    onToggleFixedNavigation,
    onToggleReversedThemeNavigation,
    onUserCompaniesModalShow,
    onClickLogout,
    ...props
}) => {
    const userMenuRef = useRef(null);
    const { t } = useLaravelReactI18n();
    // const clickEventListener = () => {
    //     window.addEventListener("click", function (e) {
    //         console.log(e.target);
    //         e.target != userMenuRef && console.info("Not the user menu");
    //     });
    // };
    // clickEventListener();

    const [isEditMode, setIsEditMode] = useState(false);

    // const [themeInverse, setThemeInverse] = useState(false);
    // const [fixedNavigation, setFixedNavigation] = useState(false);

    const compagnies = [
        {
            id: 30,
            value: 30,
            label: "D&B Pharma",
        },
        {
            id: 31,
            value: 31,
            label: "Demo Business",
        },
    ];

    const handleClickBtnCompany = (e) => {
        e.preventDefault();
        setIsEditMode((isEditMode) => !isEditMode);
    };

    const handleCompanyChange = (e) => {
        e.preventDefault();
        let companyId = e.value;
        // setIsEditMode((isEditMode) => !isEditMode);
        // router.post(route("companies."));
    };

    // useEffect(() => {
    //     console.log(user.get_companies_relation_count);
    // }, []);

    return (
        <>
            <button
                onClick={onCloseUserMenu}
                className="user__menu__close"
            ></button>

            <motion.section
                {...props}
                ref={userMenuRef}
                animate={{ y: openUserMenu ? 0 : 50 }}
                className={
                    openUserMenu
                        ? "user__menu __user__menu_active"
                        : "user__menu"
                }
            >
                <Tab.Container id="user-tabs" defaultActiveKey="onglet-profil">
                    <Row>
                        <Col className="col-xs-5 " sm={5} xs={6} md={5}>
                            <Nav
                                variant="pills"
                                className="flex-column tab__list"
                            >
                                <section className="group__link__top">
                                    <Nav.Item disabled>
                                        <Nav.Link eventKey="onglet-notification">
                                            <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-bell me-7px"
                                                }
                                            ></span>{" "}
                                            Notifications{" "}
                                            {/* <span className="cust-badge ms-7px">10</span> */}
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item disabled>
                                        <Nav.Link eventKey="onglet-agenda">
                                        <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-calendar me-7px"
                                                }
                                            ></span>{" "}
                                            Mon agenda{" "}
                                            {/* <span className="cust-badge ms-7px">10</span> */}
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item disabled>
                                        <Nav.Link eventKey="onglet-rappel">
                                        <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-refresh-ccw me-7px"
                                                }
                                            ></span>{" "}
                                            Mes rappels{" "}
                                            {/* <span className="cust-badge ms-7px">10</span> */}
                                        </Nav.Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="onglet-personnalisation">
                                        <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-settings me-7px"
                                                }
                                            ></span>{" "}
                                            Personnalisation
                                        </Nav.Link>
                                    </Nav.Item>
                                </section>
                                <section className="group__link__bottom">
                                    <Nav.Item>
                                        <Link
                                            preserveScroll
                                            method="post"
                                            href={route("admin.logout")}
                                            as="button"
                                            onSuccess={(e) => onClickLogout(e)}
                                        >
                                            <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-log-out me-7px"
                                                }
                                            ></span>{" "}
                                            {t("Deconnection")}
                                        </Link>
                                    </Nav.Item>
                                    <Nav.Item>
                                        <Nav.Link eventKey="onglet-profil">
                                            <span
                                                style={{ fontWeight: "bold" }}
                                                className={
                                                    "icon-user me-7px"
                                                }
                                            ></span>{" "}
                                            Profil
                                        </Nav.Link>
                                    </Nav.Item>
                                </section>
                            </Nav>
                        </Col>
                        <Col className="col-xs-7 " sm={7} xs={6} md={7}>
                            <Tab.Content>
                                <Tab.Pane eventKey="onglet-profil">
                                    <div className="user__info__ctn">
                                        <button className="user__img__ctn">
                                            <span className="icon-avatar"></span>
                                        </button>
                                        {!isEditMode && (
                                            <div className="user__name__ctn">
                                                <button
                                                    // onClick={
                                                    //     onUserCompaniesModalShow
                                                    // }
                                                    className="company__name d-flex"
                                                >
                                                    <br />
                                                    ORRAH
                                                    {/* {
                                                        "Brigade de Protection des Mineurs"
                                                    } */}
                                                    {/* {
                                                        auth.currentCompany
                                                            .comp_nom
                                                    } */}
                                                </button>
                                                {/* <h4>{auth.user.name}</h4> */}
                                                <h4>{`${auth.user.name}`}</h4>
                                                {/* <span className="d-flex">Warehouse - DEMO</span> */}
                                                {/* <button type="button" variant="primary" onClick={onUserCompaniesModalShow}>
                                                    Launch modal
                                                </button> */}
                                            </div>
                                        )}

                                        <span className="user__niveau __adm">
                                            {/* {auth.userRole.role_designation} */}
                                            {"Admin"}
                                        </span>
                                        {/* <span className="user__niveau __adm">
                                            {
                                                auth.defaultCompanyRoleUser
                                                    .role_designation
                                            }
                                        </span> */}

                                        <section className="user__coor">
                                            <label htmlFor="">Mail</label>
                                            <span>{auth.user.email}</span>
                                        </section>

                                        <Link
                                            className="user__edit__profile__link"
                                            onClick={onEditProfileLinkClick}
                                            // preserveScroll
                                            href={route("admin.profil.index")}
                                            // as="button"
                                        >
                                            <span className="icon-edit-3 me-7px"></span>
                                            Modifier mon profil
                                        </Link>
                                    </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="onglet-notification">
                                    <section className="customize__section">
                                        <h5>Notification</h5>
                                        <div className="alert__ctn __alert__visible shadow-none">
                                            <div className="alert alert-warning d-flex flex-column justify-content-between align-items-start alrt__warning">
                                                <h5>Section en construction</h5>
                                                <p>
                                                    La section "Notification est
                                                    construction et sera
                                                    disponible dans les brefs
                                                    delais"
                                                </p>
                                            </div>
                                        </div>
                                        <div className="col-md-12 p-0"></div>
                                    </section>
                                </Tab.Pane>
                                <Tab.Pane eventKey="onglet-personnalisation">
                                    <section className="customize__section">
                                        <h5>Th&egrave;me</h5>
                                        <div className="col-md-12 p-0">
                                            <div className="form-group">
                                                <label htmlFor="">
                                                    Th&egrave;me de
                                                    l'application
                                                </label>
                                                <select
                                                    className="custom-select input-brand-sm form-control br-xs"
                                                    id="categorie_parente"
                                                    name="categorie_parente"
                                                >
                                                    <option value="1">
                                                        Clair
                                                    </option>
                                                    <option value="2">
                                                        Sombre
                                                    </option>
                                                    <option value="3">
                                                        Syst&egrave;me
                                                    </option>
                                                </select>
                                            </div>
                                        </div>
                                    </section>

                                    <section className="customize__section">
                                        <section className="c-w-100">
                                            <h5>Navigation</h5>
                                            <div className="col-md-12 p-0">
                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            id="navigation__fixed"
                                                            name="navigation__fixed"
                                                            type="checkbox"
                                                            checked={
                                                                fixedNavigation
                                                            }
                                                            onChange={
                                                                onToggleFixedNavigation
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="ms-10px d-flex align-items-center"
                                                        htmlFor="navigation__fixed"
                                                    >
                                                        Fixer la navigation
                                                    </label>
                                                </div>

                                                <div className="form-group d-flex">
                                                    <label className="switch">
                                                        <input
                                                            // disabled
                                                            id="reserved__theme__navigation"
                                                            name="reserved__theme__navigation"
                                                            type="checkbox"
                                                            checked={
                                                                reversedNavigationTheme
                                                            }
                                                            onChange={
                                                                onToggleReversedThemeNavigation
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                    <label
                                                        className="ms-10px d-flex align-items-center"
                                                        htmlFor="reserved__theme__navigation"
                                                    >
                                                        Inverser th&egrave;me
                                                    </label>
                                                </div>

                                                {/* <div className="form-group">
                                                    <label
                                                        className="c-w-100"
                                                        htmlFor="reserved__theme__navigation"
                                                    >
                                                        Inverser th&egrave;me
                                                    </label>
                                                    <label className="switch">
                                                        <input
                                                            // disabled
                                                            id="reserved__theme__navigation"
                                                            name="reserved__theme__navigation"
                                                            type="checkbox"
                                                            checked={
                                                                reversedNavigationTheme
                                                            }
                                                            onChange={
                                                                onToggleReversedThemeNavigation
                                                            }
                                                        />
                                                        <span className="slider round icon-check3"></span>
                                                    </label>
                                                </div> */}
                                            </div>
                                        </section>
                                    </section>

                                    <section className="customize__section">
                                        <section className="c-w-100">
                                            <h5>Largeur</h5>

                                            <div className="col-md-12 p-0">
                                                <div className="form-row d-flex">
                                                    <div className="col-sm-12 col-xs-12 p-0">
                                                        <div className="form-group">
                                                            {/* <label htmlFor="">
                                                                Options de Mode de largeur
                                                            </label> */}
                                                            {/* {modeLargeur} */}
                                                            <RadioGroup.Root
                                                                className="RadioGroupRoot"
                                                                defaultValue={
                                                                    modeLargeur
                                                                }
                                                                aria-label="Mode largeur"
                                                                onValueChange={(
                                                                    e
                                                                ) =>
                                                                    onHandleChangeModeLargeur(
                                                                        e
                                                                    )
                                                                }
                                                            >
                                                                <ul className="m-0 p-0 width__mode__ctn d-flex justiy-content-between">
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_1"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="defaut"
                                                                            id="defaut"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                modeLargeur ===
                                                                                    "defaut" &&
                                                                                "width__selected"
                                                                            }`}
                                                                            htmlFor="defaut"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Défaut
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_3"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="fixee"
                                                                            id="fixee"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                modeLargeur ===
                                                                                    "fixee" &&
                                                                                "width__selected"
                                                                            }`}
                                                                            htmlFor="fixee"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Fixée
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_2"
                                                                        }
                                                                        className={`rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced`}
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="fluide"
                                                                            id="fluide"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className={`Label d-flex align-items-center ${
                                                                                modeLargeur ===
                                                                                    "fluide" &&
                                                                                "width__selected"
                                                                            }`}
                                                                            htmlFor="fluide"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Fluide
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                </ul>
                                                            </RadioGroup.Root>

                                                            {/* <RadioGroup.Root
                                                                className="RadioGroupRoot"
                                                                defaultValue={
                                                                    modeLargeur
                                                                }
                                                                aria-label="Mode largeur"
                                                                // disabled={
                                                                //     !data.item_stocked
                                                                // }
                                                                onValueChange={
                                                                    (e) => onHandleChangeModeLargeur(e)
                                                                }
                                                            >
                                                                <ul className="m-0 p-0 suivi__stock__ctn">
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_1"
                                                                        }
                                                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="defaut"
                                                                            id="defaut"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className="Label d-flex align-items-center ms-10px"
                                                                            htmlFor="defaut"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Par défaut
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_3"
                                                                        }
                                                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="fixee"
                                                                            id="fixee"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className="Label d-flex align-items-center ms-10px"
                                                                            htmlFor="fixee"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Fixée
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                    <li
                                                                        key={
                                                                            "radio_group_item_2"
                                                                        }
                                                                        className="rgrp__item__ctn d-flex align-items-center p-0-forced no-bg-forced"
                                                                    >
                                                                        <RadioGroup.Item
                                                                            className="RadioGroupItem"
                                                                            value="fluide"
                                                                            id="fluide"
                                                                        >
                                                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                                                        </RadioGroup.Item>
                                                                        <label
                                                                            className="Label d-flex align-items-center ms-10px"
                                                                            htmlFor="fluide"
                                                                        >
                                                                            <span className="label__txt">
                                                                                Fluide
                                                                            </span>
                                                                        </label>
                                                                    </li>
                                                                </ul>
                                                            </RadioGroup.Root> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <p
                                                    style={{
                                                        fontWeight: "450",
                                                        fontSize: ".85em",
                                                        marginBottom: "15px",
                                                    }}
                                                >
                                                    Options de mode de largeur
                                                </p>
                                            </div>
                                        </section>
                                    </section>
                                </Tab.Pane>
                            </Tab.Content>
                        </Col>
                    </Row>
                </Tab.Container>
            </motion.section>
        </>
    );
};

export default UserMenu;
