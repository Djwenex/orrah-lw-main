import React, { useState } from "react";
import { Link } from "@inertiajs/react";
import { useEffect } from "react";
import parse from 'html-react-parser';

const SubMenuLink = ({
    text = "",
    link = "",
    fixedNavigation = false,
    onHideSubMenuOnSubMenuLinkClick = false,
    ...props
}) => {
    // Nouvelle fonctionnalite a implementer
    // Quand on clique sur les sous-liens,
    // le contenu de sous - liens devant etre cache apres un click.
    const [closeOnSubMenuLinkClick, setCloseOnSubMenuLinkClick] = useState(fixedNavigation);
    const menuItems = document.querySelectorAll(".navigation > li");
    let body = document.getElementsByTagName("body")[0];

    const handleCloseSubMenu = (e) => {
        menuItems.forEach((menuItem, index) => {
            menuItem.classList.contains("open") &&
                menuItem.classList.remove("open");
        });

    };

    // useEffect(() => {
    //     body

    // }, [])
    // console.log(body);


    return (
        <li
            // {...props}
            className={link && route().current(link) ? "active" : ""}
        >
            {!fixedNavigation && (
                <Link
                    preserveScroll
                    href={link ? route(link) : "#"}
                >{parse(text)}</Link>
            )}

            {fixedNavigation && (
                <Link
                    preserveScroll
                    // onSuccess={(e) => onHideSubMenuOnSubMenuLinkClick()}
                    onClick={onHideSubMenuOnSubMenuLinkClick}
                    // onClick={handleCloseSubMenu}
                    href={link ? route(link) : "#"}
                >
                    {parse(text)}
                </Link>
            )}
        </li>
    );
};

export default SubMenuLink;
