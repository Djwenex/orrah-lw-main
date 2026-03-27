import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const UpdateAuthorQtyConfirmDialog = ({
    isOpen,
    onSetIsOpen,
    heading,
    paragraph = "",
    buttonText,
    itemIdToDelete = "",
    itemQty,
    authorNbre,
    onCloseModal,
    onHandleConfirmUpdate,
    onHandleKeepValue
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
                            style={{ marginBottom: "10px" }}
                        >
                            {t(heading)}
                        </Dialog.Title>
                        <p className="mb-20px">

                        {paragraph}
                        </p>

                        <button
                            onClick={(e) => [e.preventDefault(), onHandleKeepValue(authorNbre)]}
                            className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-0-forced me-7px me-7px-forced"
                            type="button"
                        >
                            Annuler
                        </button>
                        <button
                            // disabled={processing}
                            // type="submit"
                            onClick={(e) =>
                                onHandleConfirmUpdate(e, itemQty)
                            }
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            {buttonText}
                        </button>

                        {/* <Dialog.Close asChild>
                            <button
                                onClick={closeModal}
                                className="IconButton"
                                aria-label="Close"
                            >
                                x
                            </button>
                        </Dialog.Close> */}
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default UpdateAuthorQtyConfirmDialog;
