import { useState, React, useEffect } from "react";
import { Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";

const UserCompanies = ({ userCompaniesModalShow, onHide, ...props }) => {
    let [isOpen, setIsOpen] = useState(userCompaniesModalShow);

    useEffect(() => {
        // setIsOpen(userCompaniesModalShow);
        console.log("isOpen: ", isOpen);
        console.log("Comp state from UserComp: ", userCompaniesModalShow);
    }, []);
    useEffect(() => {
        setIsOpen(userCompaniesModalShow);
        console.log("isOpen: ", isOpen);
        console.log("Comp state from UserComp: ", userCompaniesModalShow);
    }, [userCompaniesModalShow]);

    return (
        <Dialog
            {...props}
            as="div"
            open={isOpen}
            onClose={onHide}
            // className="dialog-modal relative z-50 d-flex"
            className="d-flex inset-0 overflow-y-auto px-4 py-6 sm:px-0 items-center z-50 transform transition-all"
            // onClose={onHide}
        >
            <Dialog.Panel>
                <Dialog.Title>Deactivate account</Dialog.Title>
                <Dialog.Description>
                    This will permanently deactivate your account
                </Dialog.Description>

                <p>
                    Are you sure you want to deactivate your account? All of
                    your data will be permanently removed. This action cannot be
                    undone.
                </p>

                <button onClick={() => setIsOpen(false)}>Deactivate</button>
                <button onClick={onHide}>Cancel</button>
            </Dialog.Panel>
        </Dialog>
    );
};

export default UserCompanies;
