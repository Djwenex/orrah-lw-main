import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const AlertModal = ({ isOpen, onSetIsOpen, message, onCloseModal }) => {
    const { t } = useLaravelReactI18n();
    return (
        <Dialog.Root open={isOpen} onOpenChange={onSetIsOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay">
                    <Dialog.Content
                        className="DialogContent warning"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                        onInteractOutside={(e) => e.preventDefault()}
                        // onInteractOutside={(e) => e.preventDefault()}
                    >
                        {/* <span className={"icon-warning"}></span> */}
                        {/* <div> */}
                        {message}
                        <button
                            type="button"
                            onClick={onCloseModal}
                            className="btn btn-warning-brand btn-brand-xs btn-br-xs"
                        >
                            <span style={{ fontWeight: "bold" }} className={"icon-check-circle"}></span>
                            {t("Understood!")}
                        </button>
                        {/* </div> */}

                        <Dialog.Close asChild>
                            <button
                                onClick={onCloseModal}
                                className="IconButton"
                                aria-label="Close"
                            >
                                <span style={{ fontWeight: "bold" }} className={"icon-x"}></span>
                            </button>
                        </Dialog.Close>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default AlertModal;
