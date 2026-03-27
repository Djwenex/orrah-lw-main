import "../../../css/admin/header/navigation.css";
import React from "react";
import { Link } from '@inertiajs/react';
import MenuItem from "../Menu/MenuItem";
import SubMenuContainer from "../Menu/SubMenuContainer";
import SubMenuItemContainer from "../Menu/SubMenuItemContainer";
import SubMenuLink from "../Menu/SubMenuLink";


const Navigation = ({ page, onShowSubMenu, onHideSubMenu, ...props }) => {
    return (
        <nav {...props} className="side__navigation">
            <a className="close__sidebar" href="#">
                x
            </a>
            {/* <Link
                className="sub__menu__close__btn"
                as="button"
                onClick={onHideSubMenu}
            >
                <span className="icon-newspaper"></span>
            </Link> */}

            <a className="logo__admin navbar-brand" href="#">
                {/* <img className="vl" id="the_logo" src="#" data-src="#" alt="Le Courrier de la Nation" /> */}
                <img id="the_logo_icon" src="#" alt="" />
            </a>

            <ul className="navigation">
                <MenuItem
                    page={page}
                    pageLink={"dashboard"}
                    icon={"home"}
                    label={"Tableau de bord"}
                    link={"tableau-de-bord"}
                    // onSubMenuShow={onShowSubMenu}
                    // dropdown={true}
                />
                {/* <MenuItem
                    page={page}
                    pageLink={"dashboard"}
                    icon={"home"}
                    label={"Tableau de bord cpn"}
                    link={"tableau-de-bord"}
                    onSubMenuShow={onShowSubMenu}
                    dropdown={true}
                /> */}
                {/* <li>
                    <Link
                        className={page && page === "dashboard" ? "active" : ""}
                        href={route("tableau-de-bord")}
                    >
                        <span className="icon-home"></span>
                        <span className="navigation__txt__link">
                            Tableau de bord
                        </span>
                    </Link>
                </li> */}
                <li>
                    <Link href={"/statistiques"}>
                        <span className="icon-stats"></span>
                        <span className="navigation__txt__link">
                            Statistiques
                        </span>
                    </Link>
                </li>

                <MenuItem
                    page={page}
                    pageLink={"clients"}
                    icon={"avatar"}
                    label={"Clients"}
                    link={""}
                    onSubMenuShow={onShowSubMenu}
                >
                    <SubMenuContainer>
                        <SubMenuItemContainer heading={"Clients"}>
                            <SubMenuLink
                                text={"Tous les clients"}
                                link={"articles.index"}
                            />
                        </SubMenuItemContainer>
                    </SubMenuContainer>
                </MenuItem>
                {/* <li>
                    <Link
                        className={
                            page && page === "clients"
                                ? "active __dropmenu"
                                : ""
                        }
                        href={"/clients"}
                        onClick={onShowSubMenu}
                    >
                        <span className="icon-avatar"></span>
                        <span className="navigation__txt__link">Clients</span>
                    </Link>
                    <div className="navigation__sub__menu__ctn">
                        <div className="sub__menu__item">
                            <ul className="navigation__sub__menu">
                                <li>
                                    <a href="{{ route('admin.articles.index') }}">
                                        Tous les clients
                                    </a>
                                </li>
                                <li>
                                    <a href="{{ route('admin.articles.create') }}">
                                        Ajouter un client
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </li> */}
                <li>
                    <Link
                        className={
                            page && page === "articles"
                                ? "active __dropmenu"
                                : "__dropmenu"
                        }
                        href={route("articles.index")}
                        onClick={onShowSubMenu}
                    >
                        <span className="icon-newspaper"></span>
                        <span className="navigation__txt__link">Articles</span>
                        {/* <span className="caret_c"></span> */}
                    </Link>
                    <div className="navigation__sub__menu__ctn">
                        <div className="sub__menu__item">
                            {/* <h4 className="sub__menu__heading">Catégorie</h4> */}
                            <ul className="navigation__sub__menu">
                                <li>
                                    <Link href={route("articles.index")}>
                                        Tous les articles (produits)
                                    </Link>
                                </li>
                                <li>
                                    <a href={"#"}>Ajouter un article</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </li>

                <li>
                    <a href="" className="__dropmenu">
                        <span className="icon-tree"></span>
                        <span className="navigation__txt__link">
                            Rubriques
                        </span>{" "}
                        {/* <span className="caret_c"></span> */}
                    </a>
                    <div className="navigation__sub__menu__ctn">
                        <ul className="navigation__sub__menu">
                            <li>
                                <a href="{{ route('admin.rubriques.index') }}">
                                    Toutes les rubriques
                                </a>
                            </li>
                            {/* {{-- @can('rub-create') --}} */}
                            <li>
                                <a href="{{ route('admin.rubriques.create') }}">
                                    Ajouter une rubrique
                                </a>
                            </li>
                            {/* {{-- @endcan --}} */}
                        </ul>
                    </div>
                </li>

                <li>
                    <Link
                        href={route("utilisateurs.index")}
                        className={
                            page && page === "utilisateurs"
                                ? "active __dropmenu"
                                : "__dropmenu"
                        }
                    >
                        <span className="icon-avatar"></span>
                        <span className="navigation__txt__link">
                            Utilisateurs
                        </span>{" "}
                        {/* <span className="caret_c"></span> */}
                    </Link>
                    <div className="navigation__sub__menu__ctn">
                        <ul className="navigation__sub__menu">
                            <li>
                                <a href="{{ route('admin.rubriques.index') }}">
                                    Toutes les rubriques
                                </a>
                            </li>
                            {/* {{-- @can('rub-create') --}} */}
                            <li>
                                <a href="{{ route('admin.rubriques.create') }}">
                                    Ajouter une rubrique
                                </a>
                            </li>
                            {/* {{-- @endcan --}} */}
                        </ul>
                    </div>
                </li>

                <li>
                    <Link
                        href=""
                        className="__dropmenu"
                        onClick={onShowSubMenu}
                    >
                        <span className="icon-setting"></span>
                        <span className="navigation__txt__link">
                            Param&egrave;tre
                        </span>{" "}
                        {/* <span className="caret_c"></span> */}
                    </Link>
                    <div className="navigation__sub__menu__ctn">
                        <div className="sub__menu__item">
                            <h4 className="sub__menu__heading">Catégorie</h4>
                            <ul className="navigation__sub__menu">
                                <li>
                                    <a href="{{ route('admin.articles.index') }}">
                                        Tous les cat&eacute;gories
                                    </a>
                                </li>
                                <li>
                                    <a href="{{ route('admin.articles.create') }}">
                                        Ajouter une cat&eacute;gorie
                                    </a>
                                </li>
                            </ul>
                        </div>
                        <div className="sub__menu__item">
                            <h4 className="sub__menu__heading">
                                Unit&eacute; de mesure
                            </h4>
                            <ul className="navigation__sub__menu">
                                <li>
                                    <a href="{{ route('admin.articles.index') }}">
                                        Tous les unit&eacute;s de mesure
                                    </a>
                                </li>
                                <li>
                                    <a href="{{ route('admin.articles.create') }}">
                                        Ajouter une unit&eacute; de mesure
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </li>
            </ul>
            {/* <span className="signature">
                &copy; <strong>2021</strong> &bull; D&eacute;velopp&eacute; par{" "}
                <a href="https://www.ghermatek.com" target="_blank">
                    Ghermatek
                </a>
            </span> */}
        </nav>
    );
};

export default Navigation;
