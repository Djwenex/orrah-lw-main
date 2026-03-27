import React, {
    Suspense,
    lazy,
    useEffect,
    useState,
    useRef,
    useTransition,
} from "react";
import "react-loading-skeleton/dist/skeleton.css";
import { Head, Link, router, useForm, usePage } from "@inertiajs/react";
import NestedLayout from "@/Layouts/NestedLayout";
import AppLayout from "@/Layouts/AppLayout";

import Skeleton, { SkeletonTheme } from "react-loading-skeleton";
import {
    screenLoaderFadeOutAnimation,
    handleGoBack,
    capitalize,
    scrollToTop,
} from "@/Helpers/Helpers";
// import NoProductAlert from "./Partials/NoProductAlert";
import { useLaravelReactI18n } from "laravel-react-i18n";
import Container from "@/Components/Main/Container";

// const {data, setData}

const title = "Modifier role d'officier";
const subTitle = "Modifier role d'officier";
const page = "roles";

// const NoProductAlert = lazy(() => {
//     return new Promise((resolve) => {
//         setTimeout(() => {
//             resolve(import("./Partials/NoProductAlert"));
//         }, 500);
//     });
// });

const breadcrumdUtilisateursCreate = [
    {
        text: "Officiers",
        link: "collaborateurs.index",
    },

    {
        text: "Roles",
        link: "collaborateurs.roles.index",
    },
    // The latest will be the title page text
];

const RolesEditPage = ({ auth }) => {
    const {
        t,
        tChoice,
        currentLocale,
        setLocale,
        getLocales,
        isLocale,
        loading,
    } = useLaravelReactI18n();

    const role = usePage().props.role;

    const [permissions, setPermissions] = useState(
        role.get_permissions_relation.map((p, index) => p.id)
    );

    // const { errors } = usePage().props;
    const nomRoleRef = useRef();

    const permissionsPlaignants = usePage().props.permissions_plaignants;
    const permissionsPlaignantsIE = usePage().props.permissions_plaignants_ie;

    const permissionsVictimes = usePage().props.permissions_victimes;
    const permissionsVictimesIE = usePage().props.permissions_victimes_ie;

    const permissionsDossiers = usePage().props.permissions_dossiers;
    const permissionsDossiersIE = usePage().props.permissions_dossiers_ie;

    const permissionsProces = usePage().props.permissions_proces;
    const permissionsProcesIE = usePage().props.permissions_proces_ie;
    const permissionsProcesPD = usePage().props.permissions_proces_pd;

    const permissionsReglagesEntreprise =
        usePage().props.permissions_reglages_entreprise;

    const permissionsReglagesNumerotationDossiers =
        usePage().props.permissions_reglages_numerotation_dossiers;

    const permissionsReglagesNumerotationPV =
        usePage().props.permissions_reglages_numerotation_proces;

    const permissionsNumerotationPlaignants =
        usePage().props.permissions_reglages_numerotation_plaignants;

    const permissionsReglagesNumerotationVictimes =
        usePage().props.permissions_reglages_numerotation_victimes;

    const permissionsComptes = usePage().props.permissions_comptes;
    const permissionsComptesIE = usePage().props.permissions_comptes_ie;
    const permissionsContacts = usePage().props.permissions_contacts;
    const permissionsContactsIE = usePage().props.permissions_contacts_ie;


    const permissionsArticles = usePage().props.permissions_articles;
    const permissionsArticlesIE = usePage().props.permissions_articles_ie;
    const permissionsPacks = usePage().props.permissions_packs;
    const permissionsPacksIE = usePage().props.permissions_packs_ie;


    // Module Officiers
    const permissionsCollaborateurs = usePage().props.permissions_collaborateurs;
    const permissionsCollaborateursIE = usePage().props.permissions_collaborateurs_ie;
    const permissionsRoles = usePage().props.permissions_roles;
    const permissionsRolesIE = usePage().props.permissions_roles_ie;
    const permissionsCollaborateursHistoriques = usePage().props.permissions_collaborateurs_historiques;
    // Fin module Officiers



    useEffect(() => {
        screenLoaderFadeOutAnimation();
        nomRoleRef.current.focus();
        // console.log(permissionsComptes);
        scrollToTop();
    }, []);

    useEffect(() => {
        setData("permissions", permissions);
        console.log(permissions);
    }, [permissions]);

    const initialData = {
        id: role.id,
        role_designation: role.role_designation,
        role_statut: Boolean(role.role_statut),
        permissions: permissions,
    };

    // const [isParentCategorieShown, setIsParentCategorieShown] = useState(false);
    const { data, setData, put, processing, errors, hasErrors, isDirty } =
        useForm(initialData);

    const handleUpdateRole = (e) => {
        e.preventDefault();
        put(route("collaborateurs.roles.update"), {
            preserveScroll: true,
        });
        console.log(data);
    };

    const handleChangePermissions = (e) => {
        if (e.target.checked) {
            const newArray = [...permissions];
            newArray.push(e.target.value);
            setPermissions(newArray);
        } else {
            // newArray.splice(index, 1);;
            const freshArray = [...permissions];
            // freshArray.filter(permission => permission !== e.target.value);
            setPermissions(
                freshArray.filter((permission) => permission !== e.target.value)
            );
            console.log(permissions);
        }
    };

    const handleRemovingPermissions = (permissionId) => {
        const freshArray = [...permissions];
            // freshArray.filter(permission => permission !== e.target.value);
            setPermissions(
                freshArray.filter((permission) => permission !== permissionId)
            );
            // console.log(permissions);
    }

    const handleAddingPermissions = (permissionId) => {
        // if (permissionId.checked) {
            const newArray = [...permissions];
            newArray.push(permissionId);
            setPermissions(newArray);
        // }
    };

    const handleAddToPermissions = (permissionId) => {
        let permissionsArray = [...permissions];
        if (!permissionsArray.includes(permissionId)) {
            permissionsArray.push(permissionId);
            setPermissions(permissionsArray);
        }
    };

    const handleRemoveToPermissions = (permissionId) => {
        let freshPermissionsArray = [...permissions];
        setPermissions(
            freshPermissionsArray.filter(
                (permission) => !permissions.includes(permission)
            )
        );
    };

    const handleChangeSelectAllComptesPermissions = (e) => {
        let checkboxesComptes = document.querySelectorAll(
            ".comptes__permissions"
        );
        let checkboxesComptesIE = document.querySelectorAll(
            ".comptes__ie__permissions"
        );
        if (e.target.checked) {
            let arrayId = [];

            let permissionsArray = [...permissions];

            checkboxesComptes.forEach((input, index) => {
                input.checked = true;
                // handleAddToPermissions(input.value);
                handleAddingPermissions(input.value);
                // if (!permissionsArray.includes(input.value)) {
                //     permissionsArray.push(input.value);
                //     setPermissions(permissionsArray);
                // }
            });

            checkboxesComptesIE.forEach((input, index) => {
                input.checked = true;
                // handleRemoveToPermissions(input.value);
                // let permissionsArray = [...permissions];
                // if (!permissionsArray.includes(input.value)) {
                //     permissionsArray.push(input.value);
                //     setPermissions(permissionsArray);
                // }
            });
        } else {
            let freshPermissionsArray = [...permissions];
            let permissionsArrayToDelete = [];
            // console.log("On delete ", freshPermissionsArray);

            checkboxesComptes.forEach((input, index) => {
                input.checked = false;
                handleRemovingPermissions(input.value);
                // if (permissions.includes(input.value)) {
                permissionsArrayToDelete.push(input.value);
                // }
            });

            // console.log("Abt to delete: ", permissionsArrayToDelete);

            checkboxesComptesIE.forEach((input, index) => {
                input.checked = false;
                // permissionsArrayToDelete.push(input.value);
                // setPermissions(freshPermissionsArray.filter(permission => !permissions.includes(permission)));
            });

            freshPermissionsArray = permissionsArrayToDelete.filter(
                (permission) => !permissions.includes(permission)
            );
            setPermissions(permissionsArrayToDelete);
        }
        // if (e.target.checked) {
        //     const newArray = [...permissions];
        //     newArray.push(e.target.value);
        //     setPermissions(newArray);
        // } else {
        //     const freshArray = [...permissions];
        //     setPermissions(
        //         freshArray.filter((permission) => permission !== e.target.value)
        //     );
        //     console.log(permissions);
        // }
    };

    return (
        <>
            <Head title={title} />
            <section className="">
                <Container>
                    <div className="row cust-m-height ctn-br-rad body-before">
                        <form onSubmit={handleUpdateRole}>
                            <div className="col-lg-12 p-0-forced">
                                <div className="cust-card shadow-none">
                                    <div className="cust-card-header">
                                        {/* <h5>Ajouter un client</h5> */}
                                        <p
                                            style={{
                                                marginBottom: "0",
                                                fontWeight: "450",
                                            }}
                                        >
                                            Les champs marqués d'un
                                            ast&eacute;risque (
                                            <span className="__ast">*</span>)
                                            sont obligatoires.
                                        </p>
                                        {/* <hr /> */}
                                    </div>
                                    <div className="cust-card-body cust-shadow d-flex flex-column">
                                        <div className="col-md-8 p-0-forced">
                                            <div className="form-row d-flex">
                                                <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px">
                                                    <div className="form-group">
                                                        <label htmlFor="role_designation">
                                                            Role{" "}
                                                            <span className="__ast">
                                                                *
                                                            </span>
                                                        </label>
                                                        <input
                                                            ref={nomRoleRef}
                                                            id="role_designation"
                                                            name="role_designation"
                                                            className={
                                                                errors.role_designation
                                                                    ? "input-brand-sm form-control br-xs input-error"
                                                                    : "input-brand-sm form-control br-xs"
                                                            }
                                                            // className="input-brand-sm form-control br-xs"
                                                            type="text"
                                                            placeholder="Nom de role"
                                                            value={
                                                                data.role_designation ||
                                                                ""
                                                            }
                                                            onChange={(e) =>
                                                                setData(
                                                                    "role_designation",
                                                                    e
                                                                        .currentTarget
                                                                        .value
                                                                )
                                                            }
                                                        />
                                                        {errors.role_designation && (
                                                            <span className="error-msg">
                                                                {
                                                                    errors.role_designation
                                                                }
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="form-group d-flex align-items-center">
                                                <label className="switch">
                                                    <input
                                                        id="role_statut"
                                                        name="role_statut"
                                                        type="checkbox"
                                                        checked={
                                                            data.role_statut
                                                        }
                                                        onChange={(e) => {
                                                            setData(
                                                                "role_statut",
                                                                !data.role_statut
                                                            );
                                                        }}
                                                    />
                                                    <span className="slider round icon-check3"></span>
                                                </label>
                                                <label
                                                    className="lbl-brand mb-0 ms-10px"
                                                    htmlFor="role_statut"
                                                >
                                                    Rendre actif
                                                </label>
                                            </div>
                                        </div>

                                        <div className="col-md-12 p-0">
                                            <hr />
                                        </div>

                                        <div className="col-md-12 p-0-forced">
                                            <h5
                                                style={{
                                                    color: "var(--color-txt)",
                                                    marginTop: "0",
                                                }}
                                            >
                                                Droits d'accès{" "}
                                                {/* <span className="__ast">*</span> */}
                                            </h5>
                                            <section className="permissions__bloc">
                                                <h4>Dossiers</h4>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                permissionsVictimes[0]
                                                                    .permission_module
                                                            )}
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__comptes__permissions"
                                                                    name="select__all__comptes__permissions"
                                                                    type="checkbox"
                                                                    defaultChecked={
                                                                        false
                                                                    }
                                                                    onChange={
                                                                        handleChangeSelectAllComptesPermissions
                                                                    }
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__comptes__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimes.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 d-flex flex-column">
                                                        <h5 className="title__module">
                                                            {capitalize(
                                                                permissionsPlaignants[0]
                                                                    .permission_module
                                                            )}
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__contacts__permissions"
                                                                    name="select__all__contacts__permissions"
                                                                    type="checkbox"
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__contacts__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsPlaignants.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    // checked={
                                                                                    //     false
                                                                                    // }
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsPlaignantsIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* <h5>Contacts</h5> */}
                                            </section>
                                            <div className="col-md-12 p-0">
                                                <hr />
                                            </div>


                                            <section className="permissions__bloc">
                                                {/* <h4>Catalogue</h4> */}

                                                <div className="c-w-100 form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {/* {capitalize(
                                                                permissionsDossiers[0]
                                                                    .permission_module
                                                            )} */}
                                                            Plaintes
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__comptes__permissions"
                                                                    name="select__all__comptes__permissions"
                                                                    type="checkbox"
                                                                    defaultChecked={
                                                                        false
                                                                    }
                                                                    onChange={
                                                                        handleChangeSelectAllComptesPermissions
                                                                    }
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__comptes__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsDossiers.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsDossiersIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {/* {capitalize(
                                                                permissionsDossiers[0]
                                                                    .permission_module
                                                            )} */}
                                                            Procès-verbaux
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__comptes__permissions"
                                                                    name="select__all__comptes__permissions"
                                                                    type="checkbox"
                                                                    defaultChecked={
                                                                        false
                                                                    }
                                                                    onChange={
                                                                        handleChangeSelectAllComptesPermissions
                                                                    }
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__comptes__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsProces.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsProcesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                                {permissionsProcesPD.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* <div className="col-md-6 col-sm-6 col-xs-12 p-0 d-flex flex-column">
                                                        <h5 className="title__module">
                                                            {capitalize(
                                                                permissionsPacks[0]
                                                                    .permission_module
                                                            )}
                                                        </h5>
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsPacks.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    // checked={
                                                                                    //     false
                                                                                    // }
                                                                                    defaultChecked={permissions.includes(
                                                                                        permission_slug
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsPacksIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        permission_slug
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div> */}
                                                </div>
                                                {/* <h5>Contacts</h5> */}
                                            </section>
                                            <div className="col-md-12 p-0">
                                                <hr />
                                            </div>


                                            <section className="permissions__bloc">
                                                <h4>Officiers</h4>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {/* {capitalize(
                                                                permissionsCollaborateurs[0]
                                                                    .permission_module
                                                            )} */}
                                                            Officiers
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__comptes__permissions"
                                                                    name="select__all__comptes__permissions"
                                                                    type="checkbox"
                                                                    defaultChecked={
                                                                        false
                                                                    }
                                                                    onChange={
                                                                        handleChangeSelectAllComptesPermissions
                                                                    }
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__comptes__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsCollaborateurs.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsCollaborateursIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 d-flex flex-column">
                                                        <h5 className="title__module">
                                                            {capitalize(
                                                                permissionsRoles[0]
                                                                    .permission_module
                                                            )}
                                                        </h5>
                                                        {/* <div className="col-md-12 p-0">
                                                            <label htmlFor="">
                                                                <input
                                                                    id="select__all__contacts__permissions"
                                                                    name="select__all__contacts__permissions"
                                                                    type="checkbox"
                                                                />
                                                            </label>
                                                            <label
                                                                className="ms-10px"
                                                                htmlFor="select__all__contacts__permissions"
                                                            >
                                                                Tout
                                                                sélectionner /
                                                                désélectionner
                                                            </label>
                                                        </div> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsRoles.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    // checked={
                                                                                    //     false
                                                                                    // }
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsRolesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                permissionsCollaborateursHistoriques[0]
                                                                    .permission_module
                                                            )}
                                                        </h5>

                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>

                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsCollaborateursHistoriques.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions historiques"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            {/* <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label> */}
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>

                                                        </div>
                                                    </div>
                                                </div>
                                                {/* <h5>Contacts</h5> */}
                                            </section>
                                            <div className="col-md-12 p-0">
                                                <hr />
                                            </div>

                                            <section className="permissions__bloc">
                                                <h4>Réglages</h4>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                t(
                                                                    permissionsReglagesEntreprise[0]
                                                                        .permission_module
                                                                )
                                                            )}
                                                        </h5>
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsReglagesEntreprise.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            {/* <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </div>

                                                <h4>
                                                    Dossiers
                                                </h4>

                                                <h5 className="d-flex flex-column title__module">
                                                    Victimes
                                                </h5>

                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        {/* <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                t(permissionsNumerotationPlaignants[0]
                                                                    .permission_module)
                                                            )}
                                                        </h5> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsReglagesNumerotationVictimes.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            {/* <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </div>

                                                <h5 className="d-flex flex-column title__module">
                                                    Plaignants
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        {/* <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                t(permissionsNumerotationPlaignants[0]
                                                                    .permission_module)
                                                            )}
                                                        </h5> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsNumerotationPlaignants.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            {/* <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* <h5 className="d-flex flex-column title__module">
                                                    Victimes
                                                </h5> */}

                                                <h5 className="d-flex flex-column title__module">
                                                    Plaintes
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        {/* <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                t(permissionsNumerotationVictimes[0]
                                                                    .permission_module)
                                                            )}
                                                        </h5> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsReglagesNumerotationDossiers.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            {/* <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                <h5 className="d-flex flex-column title__module">
                                                    Proces-verbaux
                                                </h5>
                                                <div className="form-row d-flex">
                                                    <div className="col-md-6 col-sm-6 col-xs-12 p-0 me-10px d-flex flex-column">
                                                        {/* <h5 className="d-flex flex-column title__module">
                                                            {capitalize(
                                                                t(permissionsNumerotationVictimes[0]
                                                                    .permission_module)
                                                            )}
                                                        </h5> */}
                                                        <div className="col-md-12 p-0">
                                                            <hr />
                                                        </div>
                                                        <div className="d-flex flex-row c-w-100">
                                                            <div className="d-flex flex-column c-w-100">
                                                                {permissionsReglagesNumerotationPV.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div>
                                                            {/* <div className="d-flex flex-column c-w-100">
                                                                {permissionsVictimesIE.map(
                                                                    (
                                                                        {
                                                                            id,
                                                                            permission_slug,
                                                                        },
                                                                        index
                                                                    ) => (
                                                                        <div
                                                                            key={`${id}_${index}`}
                                                                            className="form-group d-flex align-items-center col-md-6 p-0 c-w-100"
                                                                        >
                                                                            <label className="switch">
                                                                                <input
                                                                                    className="comptes__ie__permissions"
                                                                                    id={
                                                                                        id
                                                                                    }
                                                                                    name={
                                                                                        "permissions"
                                                                                    }
                                                                                    type="checkbox"
                                                                                    defaultChecked={permissions.includes(
                                                                                        id
                                                                                    )}
                                                                                    value={
                                                                                        id
                                                                                    }
                                                                                    onChange={
                                                                                        handleChangePermissions
                                                                                    }
                                                                                />
                                                                                <span className="slider round icon-check3"></span>
                                                                            </label>
                                                                            <label
                                                                                className="lbl-brand mb-0 ms-10px"
                                                                                htmlFor={
                                                                                    id
                                                                                }
                                                                            >
                                                                                {t(
                                                                                    permission_slug
                                                                                )}
                                                                            </label>
                                                                        </div>
                                                                    )
                                                                )}
                                                            </div> */}
                                                        </div>
                                                    </div>
                                                </div>
                                                {/* <h5>Contacts</h5> */}
                                            </section>
                                        </div>

                                        {/* <div className="col-md-12 p-0">
                                            <hr />
                                        </div> */}

                                        {/* <div className="col-md-12 p-0">
                                            <p>Page en construction</p>
                                        </div> */}
                                    </div>
                                    <div className="cust-card-footer p-sticky for-p-sticky inner">
                                        <span className="rounded__design__left"></span>
                                        <span className="rounded__design__right"></span>
                                        <div className="col-lg-12 p-0-forced">
                                            <button
                                                className="btn btn-brand-xs btn-br-xs"
                                                type="submit"
                                                disabled={processing || !isDirty}
                                            >
                                                {processing
                                                    ? "Modif en cours..."
                                                    : "Modifier role"}
                                            </button>
                                            <Link
                                                onClick={handleGoBack}
                                                className="btn btn-brand-xs btn-br-xs btn-xs-cancel-bordered ms-7px"
                                                as="button"
                                            >
                                                Annuler
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </form>
                    </div>
                </Container>
            </section>
        </>
    );
};

RolesEditPage.layout = (page) => (
    <AppLayout title={title}>
        <NestedLayout
            children={page}
            breadcrumbLinks={breadcrumdUtilisateursCreate}
        />
    </AppLayout>
);

export default RolesEditPage;
