import React from "react";
import { Link, usePage } from "@inertiajs/react";

import ButtonGroup from "react-bootstrap/ButtonGroup";
import Dropdown from "react-bootstrap/Dropdown";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";

const SubHeaderDropdown = ({ icon = '', children }) => {
    // return (
    //     <Dropdown
    //         as={ButtonGroup}
    //         align={"end"}
    //         className="cust-dropdown cust-dropdown-sub-header"
    //         autoClose={true}
    //     >
    //         <Dropdown.Toggle
    //             id="dropdown-autoclose-true"
    //             className="cust-dropdown-toggle"
    //         >
    //             <span className="cust-icon-dot">...</span>
    //         </Dropdown.Toggle>
    //         <Dropdown.Menu className="super-colors cust-dropdown-menu">
    //             {children}
    //         </Dropdown.Menu>
    //     </Dropdown>
    // );
    return (
        <DropdownMenu.Root modal={false}>
            <DropdownMenu.Trigger asChild>
                <button
                    className="IconButton"
                    aria-label="Options pour les entités"
                >
                    {/* <span className="cust-icon-dot">...</span> */}
                    <span style={{ fontWeight: "bold" }} className={`icon-${icon ? icon : 'more-horizontal1'}`}></span>
                </button>
            </DropdownMenu.Trigger>

            <DropdownMenu.Content
                className="DropdownMenuContent"
                sideOffset={5}
                align={"end"}
                aria-modal={false}
            >
                {children}
            </DropdownMenu.Content>
        </DropdownMenu.Root>
    );
};

export default SubHeaderDropdown;
