// import "../../../css/admin/header/header.css";
import React from "react";
// import BreadCumb from "./BreadCumb";
import { Link } from "@inertiajs/react";
import { useState, createContext, useContext, Fragment } from "react";
import { Transition } from "@headlessui/react";
import { showWidthMode } from "@/Helpers/Helpers";
import { useLaravelReactI18n } from "laravel-react-i18n";

const Footer = ({ fixed = true, modeLargeur, ...props }) => {
    const {
        t
    } = useLaravelReactI18n();

    return (
        <footer {...props}>
            <section className="d-flex justify-content-between">
                <div
                    className={`${
                        modeLargeur
                            ? showWidthMode(modeLargeur)
                            : "container-fluid"
                    }`}
                >
                    <div className="row d-flex">
                        {/* <div className="row ctn-br-rad footer-before"> */}
                        {/* <div className="cust-card"> */}
                        {/* <div className="col-lg-12"> */}
                        <span className="signature">
                            <strong>2024</strong> ©{" "}
                            {/* <a href="https://www.vitalissys.com" target="_blank">
                        Vitalis&bull;SYS
                        </a>{" "} */}
                            ORRAH•ADMINISTRATION - v0.1.0 - {t("Developed by D&S System")}
                        </span>
                        {/* </div> */}
                        {/* </div> */}

                        {/* <span className="ms-auto">v0.0.1</span> */}
                    </div>
                </div>
                {/* <span className="ms-auto">v1.0</span> */}
            </section>
        </footer>
    );
};

export default Footer;
