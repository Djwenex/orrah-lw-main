import React, { createContext } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";
import { useContext } from "react";
import { useState } from "react";
// import { SubMenuContext } from "@/Layouts/NestedLayout";

export const ModeLargeurContext = createContext("");
export const SubMenuContext = createContext("");

const Main = ({
    children,
    isOpenSubMenu,
    fixedNavigation,
    modeLargeur = "",
    ...props
}) => {

    // useEffect(() => {
    //     setOpenSubMenu(isOpenSubMenu);
    // }, []);

    useEffect(() => {
        // console.log("SubMenuOpenState: ", isOpenSubMenu);
        setOpenSubMenu(isOpenSubMenu);
        // console.log("Open sub menu new: ", openSubMenu);
    }, [isOpenSubMenu]);
    const [openSubMenu, setOpenSubMenu] = useState(isOpenSubMenu);



    return (
        <motion.main
            // layout
            {...props}
            key="page"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <SubMenuContext.Provider value={!fixedNavigation ? isOpenSubMenu : false}>
                <ModeLargeurContext.Provider value={modeLargeur}>
                    {children}
                </ModeLargeurContext.Provider>
            </SubMenuContext.Provider>

            {/* {
                React.cloneElement(children, {
                    modeLargeur
                })
            } */}
        </motion.main>
    );
};

export default Main;
