import React, {
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../../../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const CategoryDeleteConfirmModal = ({isOpen, onSetIsOpen, categoryNameToDelete, categoryIdToDelete, onCloseModal, onHandleConfirmDeleteCategorie}) => {
    const {
        t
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
                            style={{ marginBottom: "10px" }}

                        >
                            {t("Are you sure you want to delete the \":categoryText\" category ?", {categoryText: categoryNameToDelete})}
                            {/* <span className="companies__count">
                                ({userCompanies.length})
                            </span> */}
                        </Dialog.Title>
                        {/* <Dialog.Description className="DialogDescription">
                            Make changes to your profile here. Click save when
                            you're done.
                        </Dialog.Description> */}
                        <p className="mb-20px">Les ressources et les données de la catégorie seront supprimées définitivement.</p>

                        <button
                            onClick={onCloseModal}
                            className="btn btn-brand-xs btn-xs-cancel-bordered btn-br-xs ms-0-forced me-7px me-7px-forced"
                            type="button"
                        >
                            {t("Cancel")}
                        </button>
                        <button
                            // disabled={processing}
                            // type="submit"
                            onClick={(e) => onHandleConfirmDeleteCategorie(e, categoryIdToDelete)}
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            {t("Delete category")}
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

export default CategoryDeleteConfirmModal;
