import React, { useEffect, useState, useRef } from "react";
import { router, usePage } from "@inertiajs/react";
import AlertMessage from "./AlertMessage";
import AlertSuccess from "./AlertSuccess";
import AlertWarning from "./AlertWarning";
import AlertError from "./AlertError";
import parse from 'html-react-parser';
import AlertModal from "./AlertModal";

const Alert = () => {
    const flash = usePage().props.flash;
    const [successAlertVisible, setSuccessAlertVisible] = useState(false);
    const [messageAlertVisible, setMessageAlertVisible] = useState(false);
    const [warningAlertVisible, setWarningAlertVisible] = useState(false);
    const [errorAlertVisible, setErrorAlertVisible] = useState(false);

    const [noticeAlertVisible, setNoticeAlertVisible] = useState(false);

    const [isOpen, setIsOpen] = useState(false);


    useEffect(() => {
        flash.success !== null && setSuccessAlertVisible(true);
        flash.warning !== null && setWarningAlertVisible(true);
        flash.message !== null && setMessageAlertVisible(true);
        flash.error !== null && setErrorAlertVisible(true);

        flash.notice !== null && setNoticeAlertVisible(true);
    }, []);


    useEffect(() => {
        router.on("exception", (event) => {
            // console.log(`An unexpected error occurred during an Inertia visit.`);
            // console.log(event);
            console.log(event.detail.exception.code); //ERR_NETWORK
            if (event.detail.exception.code === "ERR_NETWORK") {
                flash.error =
                    "<h5>Connexion perdue!</h5><p>Merci de v&eacute;rifier votre connexion internet et r&eacute;essayer.</p>";
                setErrorAlertVisible(true);
            }
        });
    }, [event]);


    useEffect(() => {
        flash.success !== null
            ? setSuccessAlertVisible(true)
            : setSuccessAlertVisible(false);

        flash.message !== null
            ? setMessageAlertVisible(true)
            : setMessageAlertVisible(false);

        flash.warning !== null
            ? setWarningAlertVisible(true)
            : setWarningAlertVisible(false);

        flash.error !== null
            ? setErrorAlertVisible(true)
            : setErrorAlertVisible(false);

        flash.notice !== null
            ? setIsOpen(true)
            : setIsOpen(false);

        setTimeout(() => {
            successAlertVisible && setSuccessAlertVisible(false);
            messageAlertVisible && setMessageAlertVisible(false);
            warningAlertVisible && setWarningAlertVisible(false);
            errorAlertVisible && setErrorAlertVisible(false);
        }, 5000);

        // flash.error =
        // console.log(flash.error);

    }, [flash]);


    const handleHideSuccessAlertVisible = (e) => {
        e.preventDefault();
        setSuccessAlertVisible(false);
        setTimeout(() => {
            flash.success = null;
        }, 500);
    };

    const handleHideWarningAlertVisible = (e) => {
        e.preventDefault();
        setWarningAlertVisible(false);
        setTimeout(() => {
            flash.warning = null;
        }, 300);
    };

    const handleHideMessageAlertVisible = (e) => {
        e.preventDefault();
        setMessageAlertVisible(false);
        setTimeout(() => {
            flash.message = null;
        }, 300);
    };

    const handleHideErrorAlertVisible = (e) => {
        e.preventDefault();
        setErrorAlertVisible(false);
        setTimeout(() => {
            flash.error = null;
        }, 500);
    };

    const closeModal = () => {
        setIsOpen(false);
        setNoticeAlertVisible(false);
    };

    return (
        <>
            {/* {isOpen && (
            <CategoryDeleteConfirmModal
                isOpen={isOpen}
                onSetIsOpen={setIsOpen}
                categoryNameToDelete={categoryNameToDelete}
                categoryIdToDelete={categoryIdToDelete}
                onHandleConfirmDeleteCategorie={
                    handleConfirmDeleteCategorie
                }
                onCloseModal={closeModal}
            />
        )} */}
            {isOpen && (
                <AlertModal
                    isOpen={isOpen}
                    onCloseModal={closeModal}
                    message={parse(flash.notice)}
                />
            )}

            <section id="alert__section">
                {flash.success !== null ||
                    flash.message !== null ||
                    (flash.error !== null &&
                        errorAlertVisible &&
                        typeof flash.error === "object" &&
                        flash.error.length > 1 && (
                            <div className="clear__ctn">
                                <button
                                    className="clear__all__btn"
                                    onClick={handleHideErrorAlertVisible}
                                >
                                    Effacer tout ({flash.error.length})
                                </button>
                            </div>
                        ))}

                {flash.success !== null && (
                    <AlertSuccess
                        successAlertVisible={successAlertVisible}
                        message={parse(flash.success)}
                        onHandleSuccessAlertVisible={
                            handleHideSuccessAlertVisible
                        }
                    />
                )}

                {/* {flash.warning !== null && (
                <AlertWarning
                    warningAlertVisible={warningAlertVisible}
                    message={parse(flash.warning)}
                    onHandleWarningAlertVisible={handleHideWarningAlertVisible}
                />
            )} */}

                {flash.message !== null && (
                    <AlertMessage
                        messageAlertVisible={messageAlertVisible}
                        message={parse(flash.message)}
                        onHandleMessageAlertVisible={
                            handleHideMessageAlertVisible
                        }
                    />
                )}

                {/* <AlertError
                errorAlertVisible={true}
                message={"First error"}
                onHandleErrorAlertVisible={handleHideErrorAlertVisible}
            /> */}

                {typeof flash.error === "object" &&
                    flash.error !== null &&
                    flash.error.map((e, index) => (
                        <AlertError
                            key={index}
                            errorAlertVisible={errorAlertVisible}
                            message={parse(e)}
                            // count={flash.error.length}
                            onHandleErrorAlertVisible={
                                handleHideErrorAlertVisible
                            }
                        />
                    ))}

                {typeof flash.error === "string" && flash.error !== null && (
                    <AlertError
                        errorAlertVisible={errorAlertVisible}
                        message={parse(flash.error)}
                        onHandleErrorAlertVisible={handleHideErrorAlertVisible}
                    />
                )}

                {typeof flash.warning === "string" &&
                    flash.warning !== null && (
                        <AlertWarning
                            warningAlertVisible={warningAlertVisible}
                            message={parse(flash.warning)}
                            onHandleWarningAlertVisible={
                                handleHideWarningAlertVisible
                            }
                        />
                    )}
            </section>
        </>
    );
};

export default Alert;
