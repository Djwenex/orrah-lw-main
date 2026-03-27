import React, {
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../../../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const GroupeDeleteConfirmModal = ({ isOpen, onSetIsOpen, groupeNameToDelete, groupeIdToDelete, onCloseModal, onHandleConfirmDeleteGroupe }) => {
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
                            {t("Are you sure you want to delete the \":groupText\" group ?", {groupText: groupeNameToDelete})}
                        </Dialog.Title>
                        {/* <p className="mb-20px">Les ressources et les données de la catégorie seront supprimées définitivement.</p> */}

                        <button
                            onClick={onCloseModal}
                            className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-0-forced me-7px me-7px-forced"
                            type="button"
                        >
                            Annuler
                        </button>
                        <button
                            // disabled={processing}
                            // type="submit"
                            onClick={(e) => onHandleConfirmDeleteGroupe(e, groupeIdToDelete)}
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            Supprimer groupe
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
}

export default GroupeDeleteConfirmModal;
