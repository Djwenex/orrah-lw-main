import React from "react";
import { Link } from "@inertiajs/react";
import { useLaravelReactI18n } from 'laravel-react-i18n';


const MenuItem = ({
    active = false,
    icon,
    label,
    link,
    // dropdown = false,
    onSubMenuShow = false,
    children,
    ...props
}) => {

    const { t, tChoice, currentLocale, setLocale, getLocales, isLocale, loading } = useLaravelReactI18n();


    // console.log(onSubMenuShow);
    return (
        <li {...props}>
            {!onSubMenuShow && (
                <Link
                    preserveScroll
                    // className={route().current(link) ? "active" : ""}
                    className={active ? "active" : ""}
                    href={link ? route(link) : "#"}
                >
                    <span className={"icon-" + icon}></span>
                    <span className="navigation__txt__link">{label}</span>
                </Link>
            )}

            {onSubMenuShow && (
                <Link
                    preserveScroll
                    // className={route().current(link) ? "active __dropmenu" : ""}
                    className={active ? "active __dropmenu" : ""}
                    href={link ? route(link) : "#"}
                    onClick={onSubMenuShow}
                >
                    <span className={"icon-" + icon}></span>
                    <span className="navigation__txt__link">{label}</span>
                </Link>
            )}
            {children}
        </li>
    );
};

export default MenuItem;
