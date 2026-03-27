import "../../../css/admin/modal/modal.css";
import { useState, React, useEffect } from "react";
import { Link, router } from '@inertiajs/react';
// import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
// import { Fragment } from "react";
// import { Dialog, Transition } from "@headlessui/react";

import * as Dialog from "@radix-ui/react-dialog";
import * as RadioGroup from '@radix-ui/react-radio-group';



const UserCompanies = ({ auth, userCompaniesModalShow, onSwitch, onCloseSwitchingModal, onSwitchToCompanyName, onHide, onCloseUserMenu = false, ...props }) => {
    let [isOpen, setIsOpen] = useState(userCompaniesModalShow);
    const [companyNameToSwitch, setCompanyNameToSwitch] = useState("");

    const [defaultUserCompany, setDefaultUserCompany] = useState(
        auth.user.get_default_company_relation[0]
    );

    const [userCompanies, setuserCompanies] = useState(
        auth.user.get_companies_relation
    );



    // const { data, setData, put, processing, errors, hasErrors, isDirty } = useForm(defaultUserCompany);

    useEffect(() => {
        // console.log("isOpen: ", isOpen);
        console.log("To switch: ", companyNameToSwitch);
        // console.log("Comp state from UserComp: ", userCompaniesModalShow);
        // console.log("UserCompanies: ", userCompanies);
        // console.log("defaultUserCompany: ", defaultUserCompany);
        // console.log("User: ", user);
        // console.log("Comp map: ", userCompanies.map(comp => comp.comp_nom));
        // console.log("Data: ", data);
    }, []);

    useEffect(() => {
        setIsOpen(userCompaniesModalShow);
        // console.log("isOpen: ", isOpen);
        // console.log("Comp state from UserComp: ", userCompaniesModalShow);
    }, [userCompaniesModalShow]);

    const handleUserCompaniesChange = (companyId) => {
        // e.preventDefault();
        // [

        // setCompanyNameToSwitch(userCompanies.filter((company) => company.id === companyId.toString())[0].comp_nom);
        onHide();
        onCloseUserMenu();
        // ];
        // console.log(companyNameToSwitch)
        // console.log(userCompanies)
        // console.log(companyId)
        // console.log(userCompanies.filter((company) => company.id === companyId.toString())[0].comp_nom)

        // e.preventDefault();
        router.visit(route("settings.user.company.switch.invokeable", {
            companyId,
        }), {
            method: 'put',
            // replace: true,
            preserveScroll: true,
            preserveState: true,
            onBefore: () => [onSwitchToCompanyName(userCompanies.filter((company) => company.id === companyId.toString())[0].comp_nom), onSwitch()],
            // onSuccess: () => window.location.reload(),
            onSuccess: () => [window.location.reload()],
            // onFinish: () => [window.location.reload(), onCloseSwitchingModal()],
            // onFinish: (e) => console.log(companyNameToSwitch)
            onError: errors => onCloseSwitchingModal(),
        })
        // window.location.reload()
    }

    return (
        <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
            <Dialog.Portal>
                <Dialog.Overlay className="DialogOverlay">
                    <Dialog.Content
                        className="DialogContent"
                        onPointerDownOutside={(e) => e.preventDefault()}
                        // onPointerDownOutside={onHide}
                        onEscapeKeyDown={onHide}
                        onInteractOutside={(e) => e.preventDefault()}
                    >
                        <Dialog.Title className="DialogTitle">
                            Entreprises{" "}
                            <span className="companies__count">
                                ({userCompanies.length})
                            </span>
                        </Dialog.Title>
                        {/* <Dialog.Description className="DialogDescription">
                            Make changes to your profile here. Click save when
                            you're done.
                        </Dialog.Description> */}
                        <form className={`users__companies mb-20px`}>
                            <RadioGroup.Root
                                className="RadioGroupRoot"
                                defaultValue={auth.currentCompany.id}
                                // defaultValue={defaultUserCompany.id}
                                aria-label="User companies"
                                onValueChange={handleUserCompaniesChange}
                            >
                                {userCompanies.map((company, idx) => (
                                    <div
                                        key={idx}
                                        className="rgrp__item__ctn d-flex align-items-center justify-content-between">
                                        <label className="Label d-flex align-items-center" htmlFor={company.id}>
                                            <span className="img__ctn">
                                                {/* <span className="icon-avatar"></span> */}
                                            </span>
                                            <span className={auth.currentCompany.id === company.id ? "label__txt label__selected" : "label__txt"}>{company.comp_nom}</span>
                                        </label>
                                        <RadioGroup.Item
                                            className="RadioGroupItem"
                                            value={company.id}
                                            id={company.id}
                                        >
                                            <RadioGroup.Indicator className="RadioGroupIndicator" />
                                        </RadioGroup.Item>
                                    </div>
                                ))}
                                {/* <div className="rgrp__item__ctn d-flex align-items-center justify-content-between">
                                    <label className="Label d-flex align-items-center" htmlFor="r1">
                                        <span className="img__ctn">
                                        </span>
                                        <span className="label__txt">Démo Pharma</span>
                                    </label>
                                    <RadioGroup.Item
                                        className="RadioGroupItem"
                                        value="default"
                                        id="r1"
                                    >
                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                    </RadioGroup.Item>

                                </div>
                                <div className="rgrp__item__ctn d-flex align-items-center justify-content-between">
                                    <label className="Label d-flex align-items-center" htmlFor="r2">
                                        <span className="img__ctn">
                                        </span>
                                        <span className="label__txt">Ghermatek</span>
                                    </label>
                                    <RadioGroup.Item
                                        className="RadioGroupItem"
                                        value="comfortable"
                                        id="r2"

                                    >
                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                    </RadioGroup.Item>
                                </div>
                                <div className="rgrp__item__ctn d-flex align-items-center justify-content-between">
                                    <label className="Label d-flex align-items-center" htmlFor="r3">
                                        <span className="img__ctn">
                                        </span>
                                        <span className="label__txt">Syntone Technology</span>
                                    </label>
                                    <RadioGroup.Item
                                        className="RadioGroupItem"
                                        value="compact"
                                        id="r3"
                                    >
                                        <RadioGroup.Indicator className="RadioGroupIndicator" />
                                    </RadioGroup.Item>
                                </div> */}
                            </RadioGroup.Root>
                        </form>
                        <Link
                            className="btn btn-brand-xs btn-br-xs c-w-100 btn__new__company"
                        >
                           Créer un nouvel entreprise
                        </Link>
                        <Dialog.Close asChild>
                            <button
                                onClick={onHide}
                                className="IconButton"
                                aria-label="Close"
                            >
                                {/* <Cross2Icon /> */}
                                x
                            </button>
                        </Dialog.Close>
                    </Dialog.Content>
                </Dialog.Overlay>
            </Dialog.Portal>
        </Dialog.Root>
    );
};

export default UserCompanies;
