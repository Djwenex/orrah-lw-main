import { showWidthMode } from "@/Helpers/Helpers";
import React, { createContext } from "react";
import { useContext } from "react";
import { ModeLargeurContext } from "./Main";
import { SubMenuContext } from "./Main";

const Container = ({ children, ...props }) => {
    // { children, modeLargeur, classNames = "", ...props }
    const largeurMode = useContext(ModeLargeurContext);
    // const openSubMenu = useContext(SubMenuContext);
    return (
        <div
            {...props}
            className={`${
                largeurMode ? showWidthMode(largeurMode) : "container-fluid"
            }`}
        >
            {children}
        </div>
    );
};

export default Container;
