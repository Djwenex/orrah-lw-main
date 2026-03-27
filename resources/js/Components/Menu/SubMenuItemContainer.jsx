import React, { useState } from "react";
import "react-loading-skeleton/dist/skeleton.css";
import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import parse from "html-react-parser";
import { isDragActive } from "framer-motion";

const SubMenuItemContainer = ({ heading = "", isActiveMenu = false, children }) => {
    const [isActive, setIsActive] = useState(isActiveMenu);
    // const contentHeight = useRef();

    const handleToggleAccordion = (e) => {
        // e.preventDefault();
        const parent = e.currentTarget.parentNode;
        parent.classList.toggle("is__active");
        const accordionContent = parent.querySelector(".bloc-body");
        // console.log(accordionContent)

        if (parent.classList.contains("is__active")) {
            setIsActive(true);
            // accordionContent.scrollHeight;
            accordionContent.style.height = `${accordionContent.scrollHeight}px`;
        } else {
            setIsActive(false);
            // accordionContent.height = "0px";
            accordionContent.style.height = 0;
        }
    };

    return (
        <div className={`sub__menu__item accordion-item ${isActive ? "is__active":""}`}>
            {heading && (
                <h4
                    onClick={handleToggleAccordion}
                    className={`sub__menu__heading c-w-100 d-flex justify-content-between align-items-center cursor-pointer accordion-trigger`}
                >
                    <span className="me-auto d-flex">{parse(heading)}</span>
                    <button type="button" className="toggle__btn__acc ms-auto"
                     onClick={handleToggleAccordion}>

                    {isActive ? <span

                        className="icon-minus"
                    ></span> : <span
                    className="icon-plus"
                ></span>}
                    </button>
                </h4>
            )}
            <ul
                className="navigation__sub__menu bloc-body"
                style={{ height: !isActive && "0px" }}
            >
                {children}
            </ul>
        </div>
    );
};

export default SubMenuItemContainer;
