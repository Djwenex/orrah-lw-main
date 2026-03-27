import React, {
} from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const ArticleDeleteConfirmModal = ({ isOpen, onSetIsOpen, itemType = "", itemNameToDelete, itemIdToDelete, onCloseModal, onHandleConfirmDeleteItem }) => {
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
                        <Dialog.Title
                            className="DialogTitle"
                            style={{ marginBottom: "20px" }}
                        >
                            {itemType === "produit"
                                ? t(
                                      'Are you sure you want to delete the ":itemText" article ?',
                                      {
                                          itemText: itemNameToDelete,
                                      }
                                  )
                                : t(
                                      'Are you sure you want to delete the ":itemText" service ?',
                                      {
                                          itemText: itemNameToDelete,
                                      }
                                )
                            }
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
                            onClick={(e) =>
                                onHandleConfirmDeleteItem(e, itemIdToDelete)
                            }
                            className="btn btn-danger-brand btn-brand-xs btn-br-xs"
                        >
                            {itemType === "produit" ? t("Delete article") : t("Delete service")}
                        </button>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default ArticleDeleteConfirmModal;
