import { router } from "@inertiajs/react";

export const handleConfirmDeleteGroupe = (e, groupeId, setIsOpen = false) => {
    e.preventDefault();
    router.delete(route('parametres.comptes.groupes.destroy', groupeId), {
        preserveScroll: true
    });
    setIsOpen(false);
}
