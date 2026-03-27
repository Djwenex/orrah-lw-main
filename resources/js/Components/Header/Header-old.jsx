import "../../../css/admin/header/header.css";
import React from "react";
import BreadCumb from "./BreadCrumb";
import { Link } from '@inertiajs/react';
import { useState, createContext, useContext, Fragment } from 'react';
import { Transition } from '@headlessui/react';

const Header = ({ title="", subTitle = "", user, onHideSubMenu, ...props}) => {

    const [openUserMenu, setOpenUserMenu] = useState(false);

    const handleShowUserMenu = () => {
        setOpenUserMenu((previousState) => !previousState);
    }

    return (
        <header {...props}>
            <div className="ctn__header">
                <div className="container-fluid">
                    <div className="row">
                        <div className="app_name__wrapper">
                            {/* <button className="shrink__aside"><span className="icon-menu"></span></button> */}
                            <button onClick={onHideSubMenu} className="the_menu">
                                <span
                                    id="side-toggle"
                                    className="icon-menu_fold_icon"
                                ></span>
                            </button>
                            <h1>
                                Pharma<strong>Soft</strong>
                            </h1>
                        </div>

                        <div className="user">
                            <h3 className="user__nom">{user.name}</h3>
                            <span className="user__niveau">Admin</span>
                        </div>
                        <div
                            // className="user__ctn__img __opened"
                            className={openUserMenu ? "user__ctn__img __opened" : "user__ctn__img"}
                            onClick={handleShowUserMenu}
                        >
                            {/* {{-- < span className="user__ctn__img-nb_notif">5</span> --}} */}
                            <img className="user__img" src="#" />
                            <ul className="user__sub__menu">
                                <li><Link href={route("utilisateurs.show", user.id)}>Mon profil</Link></li>
                                {/* <li><a href="/administration/compte">Mon compte</a></li> */}
                                {/* <li><a href="#" id="btn__s">Th&egrave;me clair / sombre</a></li> */}
                                {/* <li><a href="/administration/notifications">Notifications</a></li> */}
                                {/* <li><a href="/administration/notifications">Pr&eacute;f&eacute;rences</a></li> */}
                                {/* <!-- <li><a href="#">Param&egrave;tre</a></li> --> */}
                                {/* {{-- < li > <a href="#">Se d&eacute;connecter</a></li> --}} */}
                                <li>
                                    <Link
                                        className=""
                                        as="button"
                                        href={route('logout')}
                                        method="post"
                                    >
                                        Se d&eacute;connecter
                                    </Link>

                                    {/* <form
                                        id="logout-form"
                                        action="{{ route('admin.logout') }}"
                                        method="POST"
                                        className="d-none"
                                    >
                                        @csrf
                                    </form> */}
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            <div className="quick__action__ctn">
                <div className="container-fluid">
                    <div className="row ctn-br-rad header-before">
                        <BreadCumb title={title} subTitle={subTitle} />
                    </div>
                </div>
            </div>
            {/* </div> */}
        </header>
    );
};

export default Header;
