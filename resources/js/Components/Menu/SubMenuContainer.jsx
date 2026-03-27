import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { useRef } from "react";

const SubMenuContainer = ({
    children,
    openSubMenu,
    onHideSubMenu,
    fixedNavigation = false,
}) => {
    const subMenuCtnRef = useRef();

    useEffect(() => {
        // const handleClickListener = (e) => {
        //     if (subMenuCtnRef.current && !subMenuCtnRef.current.contains(e.target)) {
        //         console.log("Outside");
        //     } else {
        //         console.log("Inside");
        //     }
        // }
        // document.addEventListener('click', handleClickListener);
        // return () => {
        //     document.removeEventListener('click', null);
        // }
    }, []);

    // console.log("openSubMenu ", openSubMenu);
    // console.log("fixedNavigation ", fixedNavigation);

    return (
        <>
            {fixedNavigation && openSubMenu && (
                <button onClick={onHideSubMenu} className="sub__menu__btn__close"></button>
            )}

            {/* <motion.div */}
            <div
                ref={subMenuCtnRef}
                // onClick={handleClickListener}
                // animate={{ opacity: openSubMenu ? 1 : 0 }}
                className="navigation__sub__menu__ctn"
            >   
                {/* <div className="hovering__top"></div> */}
                {/* <div className="hovering__bottom"></div> */}
                <div className="nav__ctn">
                    {children}
                </div>
            </div>
        </>
    );
};

export default SubMenuContainer;
