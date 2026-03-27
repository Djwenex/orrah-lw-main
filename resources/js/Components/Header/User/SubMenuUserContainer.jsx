import React from "react";
import { useState, createContext, useContext, Fragment } from "react";
import { Link } from "@inertiajs/react";
import { Transition } from "@headlessui/react";

const SubMenuUserContainer = ({ openUserMenu, children }) => {
    return (
        <Transition
            as={Fragment}
            show={openUserMenu}
            enter="transition ease-out duration-200"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
        >
            <ul className="user__sub__menu">
                {/* <li>
                    <Link href={route("utilisateurs.show", 1)}>
                        Mon profil
                    </Link>
                </li>

                <li>
                    <Link
                        className=""
                        as="button"
                        href={route("logout")}
                        method="post"
                    >
                        Se d&eacute;connecter
                    </Link>
                </li> */}
                {children}
            </ul>
        </Transition>
    );
};

export default SubMenuUserContainer;
