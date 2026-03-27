import React, { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import "../../../css/admin/modal/modal.css";
import { useLaravelReactI18n } from "laravel-react-i18n";

const SwitchingCompaniesAlert = ({userCompaniesSwitchingModalShow, companyNameToSwitch = "", onCloseModal }) => {
    const {
        t
    } = useLaravelReactI18n();

    let [isOpen, setIsOpen] = useState(userCompaniesSwitchingModalShow);

    useEffect(() => {
        setIsOpen(userCompaniesSwitchingModalShow);
    }, [userCompaniesSwitchingModalShow]);

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay">
                    <Dialog.Content
                        className="DialogContent __full__screen"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        onEscapeKeyDown={(e) => e.preventDefault()}
                        onInteractOutside={(e) => e.preventDefault()}
                    >
                        <div className="switch__ctn d-flex flex-column">
                            <div className="company__pct__ctn d-flex flex-column">
                                <span className="c-spinner"></span>
                                <span className={"icon-avatar"}></span>
                                {/* <img className="" src="" alt="" /> */}
                            </div>
                            <h5 className="txt__info">{`${t("Switching to :companyName", { companyName: companyNameToSwitch })}...`}</h5>
                            <h5 style={{ fontSize: ".85em", marginTop: "40%" }} className="text-center">Vitalis&bull;SYS</h5>
                        </div>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
}

export default SwitchingCompaniesAlert;
