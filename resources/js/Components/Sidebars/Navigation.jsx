import { Link } from "@inertiajs/react";
import React from "react";
import PNHLogo from "../../../../public/imgs/logos/PNH-logo.jpg";
import ORRAHLogo from "../../../../public/imgs/favicon/android-chrome-192x192.png";

const Navigation = ({ children, ...props }) => {
    return (
        <>
            <Link
                preserveScroll
                className="logo__admin navbar-brand"
                href={route("admin.home")}
            >
                {/* <img className="vl" id="the_logo_icon" src="#" data-src="#" alt="Le Courrier de la Nation" /> */}
                <img id="the_logo_icon" src={ORRAHLogo} alt="" />
            </Link>
            <ul {...props} className="navigation">
                {children}
            </ul>
        </>
    );
};

export default Navigation;
