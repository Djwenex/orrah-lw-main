import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const DeleteConfirmDialog = ({
    isOpen,
    onSetIsOpen,
    heading,
    paragraph = "",
    buttonText,
    itemIdToDelete,
    onCloseModal,
    onHandleConfirmDelete,
}) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    return (
        <Dialog.Root open={isOpen} onOpenChange={onSetIsOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay">
                    <Dialog.Content
                        className="DialogContent"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                        // onInteractOutside={onCloseModal}
                        onInteractOutside={(e) => e.preventDefault()}
                    >
                        <Dialog.Title
                            className="DialogTitle"
                            style={{ marginBottom: "20px" }}
                        >
                            {t(heading)}
                        </Dialog.Title>
                        {/* <p className="mb-20px">Les ressources et les données de la catégorie seront supprimées définitivement.</p> */}
                        {paragraph}

                        <button
                            onClick={onCloseModal}
                            className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-0-forced me-7px me-7px-forced"
                            type="button"
                        >
                            {/* <span style={{ fontWeight: "bold" }} className={"icon-x me-7px"}></span>{" "} */}
                            Annuler
                        </button>
                        <button
                            // disabled={processing}
                            // type="submit"
                            onClick={(e) =>
                                onHandleConfirmDelete(e, itemIdToDelete)
                            }
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            <span style={{ fontWeight: "bold" }} className={"icon-trash-2 me-7px"}></span>{" "}
                            {buttonText}
                        </button>

                        {/* <Dialog.Close asChild>
                            <button
                                onClick={onCloseModal}
                                className="IconButton"
                                aria-label="Close"
                            >
                                <span style={{ fontWeight: "bold" }} className={"icon-x"}></span>{" "}
                            </button>
                        </Dialog.Close> */}
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default DeleteConfirmDialog;
