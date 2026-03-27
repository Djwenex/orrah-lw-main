import React, {
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const CompteDeleteConfirmModal = ({ isOpen, onSetIsOpen, compteNameToDelete, compteIdToDelete, onCloseModal, onHandleConfirmDeleteCompte }) => {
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
                        onEscapeKeyDown={onCloseModal}
                        onInteractOutside={onCloseModal}
                        // onInteractOutside={(e) => e.preventDefault()}
                    >
                        <Dialog.Title className="DialogTitle"
                            style={{ marginBottom: "20px" }}
                        >
                            {t("Are you sure you want to delete the \":compteText\" account ?", {compteText: compteNameToDelete})}
                        </Dialog.Title>
                        {/* <p className="mb-20px">Les ressources et les données de la catégorie seront supprimées définitivement.</p> */}

                        <button
                            onClick={onCloseModal}
                            className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-0-forced me-7px me-7px-forced"
                            type="button"
                        >
                            {t("Cancel")}
                        </button>
                        <button
                            // disabled={processing}
                            type="button"
                            onClick={(e) => onHandleConfirmDeleteCompte(e, compteIdToDelete)}
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            {t("Delete account")}
                        </button>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default CompteDeleteConfirmModal;
